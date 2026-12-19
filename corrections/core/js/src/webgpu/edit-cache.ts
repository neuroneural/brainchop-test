// Compact the final classifier inputs before the V4 inference workspace is released.
// The WebGPU X axis is the conformed NIfTI Z axis. Keep one span per XY column.
export interface EditCache {
  features: Uint16Array // raw IEEE half bits, channel fastest
  spans: Int32Array // [first Z, exclusive end Z, voxel offset] per X*256+Y
  classifier: Float32Array // [bias, ...weights] per class
  channels: number
  captureMs: number
  inferenceBytes: number
}

export function featureSpans(labels: Uint8Array, strips?: Uint32Array) {
  const spans = new Int32Array(65536 * 3)
  const valid = new Uint8Array(65536)
  if (strips) {
    for (const s of strips) {
      const row = (s & 0xff00) + 4 * (s & 255)
      valid.fill(1, row, row + 4)
    }
  } else valid.fill(1)
  let lo = new Int32Array(65536).fill(256)
  let hi = new Int32Array(65536)
  for (let i = 0; i < labels.length; i++) {
    if (!labels[i]) continue
    const row = ((i & 255) << 8) | ((i >> 8) & 255)
    const z = i >> 16
    lo[row] = Math.min(lo[row], z)
    hi[row] = z + 1
  }
  // Include background five mm beyond the predicted brain, without a 3D bitmap.
  for (const stride of [1, 256]) {
    const l = lo.slice(),
      h = hi.slice()
    for (let i = 0; i < 65536; i++) {
      const a = (i / stride) & 255
      for (let j = -Math.min(a, 5); j <= Math.min(255 - a, 5); j++) {
        l[i] = Math.min(l[i], lo[i + j * stride])
        h[i] = Math.max(h[i], hi[i + j * stride])
      }
    }
    lo = l
    hi = h
  }
  let count = 0
  for (let i = 0; i < valid.length; i++) {
    if (!valid[i] || !hi[i]) continue
    const start = Math.max(0, lo[i] - 5),
      end = Math.min(256, hi[i] + 5)
    spans[i * 3] = start
    spans[i * 3 + 1] = end
    spans[i * 3 + 2] = count
    count += end - start
  }
  return { spans, count }
}

export interface Source {
  device: GPUDevice
  channels: number
  weights: Float32Array
  bias: Float32Array | null
  activation: string
  strips?: Uint32Array
  // Standard: two Y planes, row moments, stats. LowMem128: four planes, stage, moments.
  inputs: GPUBuffer[]
  scratch: [GPUBuffer, GPUBuffer, GPUBuffer]
  inferenceBytes: number
}

function shader(c: number, act: string, low: boolean) {
  const q = c / 4
  return `
${act}
@group(0) @binding(0) var<storage, read> rows: array<vec4<u32>>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<storage, read> a: array<u32>;
@group(0) @binding(3) var<storage, read> b: array<u32>;
@group(0) @binding(4) var<storage, read> moments: array<vec4<f32>>;
${
  low
    ? `
@group(0) @binding(5) var<storage, read> d: array<u32>;
@group(0) @binding(6) var<storage, read> e: array<u32>;
@group(0) @binding(7) var<storage, read> stage: array<u32>;`
    : `
@group(0) @binding(5) var<storage, read> stats: array<vec4<f32>>;`
}
fn feature(row:u32, x:u32, ch:u32) -> f32 {
  let halfRow = row*2 + (x >> 7);
  ${
    low
      ? `
  let st = moments[ch*2+1];
  let rm = moments[${2 * c + 4}u + halfRow*${c}u+ch];
  var word:u32;
  if (row >= 49152u) {
    word = stage[((row&16383u)*${c}u + ch)*64 + x/4];
  } else {
    let i = (row*${q}u + ch%${q}u)*80 + 8 + x/4;
    switch ch/${q}u {
      case 0u: { word=a[i]; }
      case 1u: { word=b[i]; }
      case 2u: { word=d[i]; }
      default: { word=e[i]; }
    }
  }`
      : `
  let st = stats[ch*2+1];
  let rm = moments[halfRow*${c}u+ch];
  let i = (row*${c / 2}u + ch%${c / 2}u)*64 + x/4;
  let word = select(a[i],b[i],ch>=${c / 2}u);`
  }
  let v = unpack4x8unorm(word)[x%4] * rm.w + rm.z;
  return act(v*st.x + st.y);
}
@compute @workgroup_size(128)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let r=rows[group.x];
  for(var i=thread; i<r.z*${c / 2}u; i+=128u) {
    let x = r.y + i/${c / 2}u;
    let ch = (i%${c / 2}u)*2;
    dst[r.w*${c / 2}u+i]=pack2x16float(vec2f(feature(r.x,x,ch),feature(r.x,x,ch+1)));
  }
}`
}

export async function captureFeatures(labels: Uint8Array, source: Source): Promise<EditCache | undefined> {
  const start = performance.now()
  const {
    device,
    channels,
    inputs,
    weights,
    bias,
    scratch: [rows, out, read],
  } = source
  const { spans, count } = featureSpans(labels, source.strips)
  if (!count || count * channels * 2 > 192 * 2 ** 20) return
  const module = device.createShaderModule({ code: shader(channels, source.activation, inputs.length === 6) })
  const pipe = await device.createComputePipelineAsync({
    layout: 'auto',
    compute: { module, entryPoint: 'main' },
  })
  const bg = device.createBindGroup({
    layout: pipe.getBindGroupLayout(0),
    entries: [rows, out, ...inputs].map((buffer, binding) => ({ binding, resource: { buffer } })),
  })
  const features = new Uint16Array(count * channels)
  const descriptors = new Uint32Array(65536 * 4)
  // Reuse the input, output and readback buffers after native label transpose.
  let offset = 0,
    n = 0,
    len = 0
  async function flush() {
    if (!n) return
    device.queue.writeBuffer(rows, 0, descriptors, 0, 4 * n)
    const cmd = device.createCommandEncoder()
    const pass = cmd.beginComputePass()
    pass.setPipeline(pipe)
    pass.setBindGroup(0, bg)
    pass.dispatchWorkgroups(n)
    pass.end()
    const bytes = len * channels * 2
    cmd.copyBufferToBuffer(out, 0, read, 0, bytes)
    device.queue.submit([cmd.finish()])
    await read.mapAsync(GPUMapMode.READ, 0, bytes)
    try {
      features.set(new Uint16Array(read.getMappedRange(0, bytes)), offset * channels)
    } finally {
      read.unmap()
    }
    offset += len
    n = len = 0
  }
  for (let row = 0; row < 65536; row++) {
    const first = spans[row * 3],
      size = spans[row * 3 + 1] - first
    if (!size) continue
    if ((size + len) * channels * 2 > read.size || n >= 65535) await flush()
    descriptors.set([row, first, size, len], 4 * n++)
    len += size
  }
  await flush()
  const classifier = new Float32Array(weights.length + weights.length / channels)
  for (let k = 0; k < weights.length / channels; k++) {
    classifier[k * (channels + 1)] = bias?.[k] ?? 0
    classifier.set(weights.subarray(k * channels, (k + 1) * channels), k * (channels + 1) + 1)
  }
  return {
    features,
    spans,
    channels,
    classifier,
    captureMs: performance.now() - start,
    inferenceBytes: source.inferenceBytes,
  }
}
