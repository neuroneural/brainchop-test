import {
  learnedLabels,
  learnedModel,
  universalModel,
  universalCutoff,
  learnedShader,
  connected as connectedVoxels,
} from './learned.js'
import type { CanonicalModelName } from '../types.js'
import type { EditCache } from './edit-cache.js'
import { invertAffine4x4 } from './reslice-volume.js'

/** Native image coordinates are integer indices, X fastest, as in the output NIfTI. */
export interface LocalEditCache extends EditCache {
  model?: CanonicalModelName
  dims: number[]
  transform: number[] // native voxel -> conformed 1 mm voxel, row major
}

export function editCacheBytes(cache: LocalEditCache) {
  return cache.features.byteLength + cache.spans.byteLength + cache.classifier.byteLength
}

function coordinates(index: number, [nx, ny]: number[]) {
  return [index % nx, Math.floor(index / nx) % ny, Math.floor(index / (nx * ny))]
}

export function featureOffset(cache: LocalEditCache, index: number) {
  const [x, y, z] = coordinates(index, cache.dims)
  const t = cache.transform
  const axis = (i: number) => Math.round(t[i] * x + t[i + 1] * y + t[i + 2] * z + t[i + 3])
  const a = axis(0),
    b = axis(4),
    c = axis(8)
  if (a < 0 || b < 0 || a > 255 || b > 255) return -1
  const r = (256 * a + b) * 3
  if (c < cache.spans[r] || c >= cache.spans[r + 1]) return -1
  return (cache.spans[r + 2] + c - cache.spans[r]) * cache.channels
}

export interface LocalEditOptions {
  /** Learned and Universal use a fixed 6 mm classifier. See the editor’s supported label lists. */
  method?: 'learned' | 'universal' | 'heuristic'
  /** Universal only. 0 = pen only, 50 = original cutoff, 100 = most permissive. */
  aggression?: number
  radiusMm?: number
  strength?: number
  sigma?: number
  shape?: number
  connected?: boolean
  /** Read the segmentation and protected pen marks as they were before the stroke. */
  labelAt?: (index: number) => number
  pinned?: (index: number) => boolean
}

// Physical distances account for oblique and anisotropic native grids.
function offsets(cache: LocalEditCache, radius: number) {
  const t = cache.transform
  const inv = invertAffine4x4(t)
  if (!inv) throw new Error('Invalid edit transform')
  const [nx, ny] = cache.dims
  const [dx, dy, dz] = [0, 4, 8].map((i, k) =>
    Math.min(cache.dims[k] - 1, Math.ceil(radius * Math.hypot(inv[i], inv[i + 1], inv[i + 2]))),
  )
  if ((2 * dx + 1) * (2 * dy + 1) * (2 * dz + 1) > 1e6) throw new Error('Voxel grid too fine for local edits')
  const out: number[][] = []
  for (let z = -dz; z <= dz; z++)
    for (let y = -dy; y <= dy; y++)
      for (let x = -dx; x <= dx; x++) {
        const dist = (i: number) => (t[i] * x + t[i + 1] * y + t[i + 2] * z) ** 2
        const d2 = dist(0) + dist(4) + dist(8)
        if (d2 <= radius * radius + 0.00001) out.push([x, y, z, x + nx * (y + ny * z), d2])
      }
  return out
}

export function neighborhood(cache: LocalEditCache, stroke: number[], radius = 5) {
  return Array.from(distances(cache, stroke, radius).keys())
}

function distances(cache: LocalEditCache, stroke: number[], radius: number) {
  if (!(radius >= 1 && radius <= 12)) throw new Error('Radius must be between 1 and 12 mm')
  const [nx, ny, nz] = cache.dims
  const sphere = offsets(cache, radius)
  const marks = new Set(stroke)
  if (!marks.size || marks.size > 2048 || sphere.length * marks.size > 8e6)
    throw new Error('Use a shorter stroke')
  const d2 = new Map<number, number>()
  for (const i of marks) d2.set(i, 0)
  for (const i of marks) {
    if (!Number.isInteger(i) || i < 0 || i >= nx * ny * nz) throw new Error('Mark outside volume')
    const [a, b, c] = coordinates(i, cache.dims)
    for (const [x, y, z, j, d] of sphere) {
      if (a + x < 0 || a + x >= nx || b + y < 0 || b + y >= ny || c + z < 0 || c + z >= nz) continue
      if (d < (d2.get(i + j) ?? Infinity)) d2.set(i + j, d)
    }
    if (d2.size > 262144) throw new Error('Use a shorter stroke')
  }
  return d2
}

// Six face neighbors, current label / pin flags, and squared distance to the pen.
// Local indices prevent jumps across volume edges or disconnected regions.
export function buildGraph(cache: LocalEditCache, marks: number[], label: number, options: LocalEditOptions) {
  const d2 = distances(cache, marks, options.radiusMm ?? 7)
  const indices = Array.from(d2.keys())
  const lookup = new Map<number, number>()
  indices.forEach((v, i) => lookup.set(v, i))
  const graph = new Uint32Array(indices.length * 8)
  const floats = new Float32Array(graph.buffer)
  const dims = cache.dims,
    stride = [1, dims[0], dims[0] * dims[1]]
  for (let i = 0; i < indices.length; i++) {
    const v = indices[i],
      p = coordinates(v, dims)
    let flags = (options.labelAt?.(v) === label ? 1 : 0) | (options.pinned?.(v) ? 2 : 0)
    for (let j = 0; j < 6; j++) {
      const axis = j >> 1,
        delta = j & 1 ? 1 : -1
      const valid = p[axis] + delta >= 0 && p[axis] + delta < dims[axis]
      const neighbor = v + delta * stride[axis]
      const index = valid ? lookup.get(neighbor) : undefined
      graph[8 * i + j] = index ?? indices.length
      if (valid && index === undefined && options.labelAt?.(neighbor) === label) flags += 8
    }
    graph[8 * i + 6] = flags
    floats[8 * i + 7] = d2.get(v)!
  }
  return { indices, graph }
}

// The first two passes evaluate classifier evidence. In connected mode each
// subsequent pass advances one face from the stroke, with support from the
// current segmentation and the previous front. Existing target voxels can
// support growth but cannot start disconnected islands.
function shader(channels: number, classes: number) {
  return `
const C = ${channels}u;
const K = ${classes}u;
@group(0) @binding(0) var<storage,read> f: array<u32>;
@group(0) @binding(1) var<storage,read> head: array<f32>;
@group(0) @binding(2) var<storage,read_write> scores: array<vec2f>;
@group(0) @binding(3) var<storage,read_write> accept: array<u32>;
struct Options { counts: vec4u, sliders: vec4f }
@group(0) @binding(4) var<uniform> opt: Options;
@group(0) @binding(5) var<storage,read_write> graph: array<u32>;
@group(0) @binding(6) var<storage,read_write> nextMask: array<u32>;
fn pair(i:u32,ch:u32) -> vec2f {return unpack2x16float(f[i*(C/2)+ch]);}
@compute @workgroup_size(64)
fn score(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x;
  if(i>=opt.counts.x){return;}
  var best=-1e30;
  var chosen=0.0;
  var norm=0.0;
  for(var j=0u;j<C/2;j++){let v=pair(i,j);norm+=dot(v,v);}
  for(var k=0u;k<K;k++){
    let base=k*(C+1);
    var logit=head[base];
    for(var j=0u;j<C/2;j++){
      let w=base+1+j*2;
      logit+=dot(pair(i,j),vec2f(head[w],head[w+1]));
    }
    best=max(best,logit);
    if(k==opt.counts.z){chosen=logit;}
  }
  scores[i]=vec2f(best-chosen,select(0.0,inverseSqrt(max(norm,1e-12)),norm>1e-12));
}
@compute @workgroup_size(64)
fn correct(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x;
  if(i>=opt.counts.x){return;}
  if(i<opt.counts.y){accept[i]=1u;return;}
  let s=scores[i];
  var boost=0.0;
  if(s.y>0.0 && (s.x>0.0 || opt.counts.w!=0u)){
    for(var k=0u;k<opt.counts.y;k++){
      let center=scores[k];
      if(center.y==0.0){continue;}
      var sim=0.0;
      for(var j=0u;j<C/2;j++){sim+=dot(pair(i,j),pair(k,j));}
      boost=max(boost,(center.x+0.25)*exp(opt.sliders.y*min(0.0,sim*s.y*center.y-1.0)));
    }
  }
  if(opt.counts.w==0u){
    accept[i]=select(0u,1u,boost*opt.sliders.x>s.x && (graph[i*8+6]&2u)==0u);
    return;
  }
  accept[i]=0u;
  // A soft distance penalty keeps the radius a ceiling, not a stamp. Give
  // near-pen evidence a floor so varying features can still form a surface.
  let r2=bitcast<f32>(graph[i*8+7])/opt.sliders.w;
  let evidence=log(max(0.000001,boost*opt.sliders.x/(s.x+0.25)))-2.5*r2;
  let near=log(opt.sliders.x)-0.45-12.0*r2;
  graph[i*8+7]=bitcast<u32>(max(evidence,near));
}
@compute @workgroup_size(64)
fn grow(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x;
  if(i>=opt.counts.x){return;}
  let base=i*8;
  let flags=graph[base+6];
  let isTarget=(flags&1u)!=0u;
  nextMask[i]=accept[i];
  if(accept[i]!=0u || (flags&4u)==0u || ((flags&2u)!=0u && !isTarget)){return;}
  var touches=false;
  var support=flags>>3;
  for(var j=0u;j<6u;j++){
    let v=graph[base+j];
    if(v>=opt.counts.x){continue;}
    let reached=accept[v]!=0u && (graph[8*v+6]&4u)!=0u;
    touches=touches || reached;
    if(reached || (graph[8*v+6]&1u)!=0u){support++;}
  }
  let evidence=bitcast<f32>(graph[base+7]);
  let geometry=opt.sliders.z*(f32(support)-2.0)*0.40;
  if(touches && (isTarget || evidence+geometry>0.0)){nextMask[i]=1u;}
}`
}

// Compile each scorer on first use, on the editor's existing device.
async function prepareLearned(device: GPUDevice, cache: LocalEditCache, agnostic: boolean) {
  const model = agnostic ? universalModel : learnedModel
  const classes = cache.classifier.length / (cache.channels + 1)
  const module = device.createShaderModule({ code: learnedShader(model, cache.channels, classes, agnostic) })
  const types: GPUBufferBindingType[] = [
    'read-only-storage',
    'read-only-storage',
    'read-only-storage',
    'read-only-storage',
    'storage',
    'storage',
    'uniform',
  ]
  const layout = device.createBindGroupLayout({
    entries: types.map((type, binding) => ({
      binding,
      visibility: GPUShaderStage.COMPUTE,
      buffer: { type },
    })),
  })
  const pipelineLayout = device.createPipelineLayout({ bindGroupLayouts: [layout] })
  const pipes = await Promise.all(
    ['score', 'evaluate'].map((entryPoint) =>
      device.createComputePipelineAsync({ layout: pipelineLayout, compute: { module, entryPoint } }),
    ),
  )
  const weights = new Float32Array([...cache.classifier, ...model.weights])
  return { layout, pipes, weights }
}

function gatherImage(
  cache: LocalEditCache,
  image: ArrayLike<number>,
  indices: number[],
  graph: Uint32Array,
  labelAt: (i: number) => number,
) {
  const xyz = new Float32Array(indices.length * 4)
  const t = cache.transform,
    [nx, ny] = cache.dims
  let sum = 0,
    sq = 0
  for (let i = 0; i < indices.length; i++) {
    const v = indices[i],
      x = v % nx,
      y = Math.floor(v / nx) % ny,
      z = Math.floor(v / (nx * ny))
    for (let j = 0; j < 3; j++) xyz[4 * i + j] = x * t[4 * j] + y * t[4 * j + 1] + z * t[4 * j + 2]
    const value = image[v]
    if (!Number.isFinite(value)) throw new Error('Invalid T1 intensity in stroke neighborhood')
    sum += value
    sq += value * value
    xyz[4 * i + 3] = value
    graph[i * 8 + 6] |= labelAt(v) << 8
  }
  const avg = sum / indices.length,
    sd = Math.sqrt(Math.max(1e-12, sq / indices.length - avg * avg))
  for (let i = 3; i < xyz.length; i += 4) xyz[i] = (xyz[i] - avg) / sd
  return xyz
}

// Capture only sparse stroke data. No GPU mapping, editor, or input volume is
// needed when the UI replays the same Universal stroke at a different cutoff.
function makeRetuner(
  indices: number[],
  graph: Uint32Array,
  marks: number[],
  scores: Float32Array,
  covered: number,
) {
  return (aggression: number) => {
    const start = performance.now()
    const accepted = connectedVoxels(indices, graph, marks, scores, universalCutoff(aggression))
    return {
      accepted,
      covered,
      candidates: indices.length,
      gatherMs: 0,
      gpuMs: 0,
      gpuBytes: 0,
      filterMs: performance.now() - start,
      cached: true,
    }
  }
}

/** The editor owns a small WebGPU device. Release it when replacing the scan. */
export async function createLocalEditor(cache: LocalEditCache, image?: ArrayLike<number>) {
  const adapter = await navigator.gpu?.requestAdapter()
  if (!adapter) throw new Error('WebGPU unavailable for corrections')
  const device = await adapter.requestDevice()
  const { channels, classifier } = cache
  const classes = classifier.length / (channels + 1)
  const hasImage = image?.length === cache.dims.reduce((a, b) => a * b, 1)
  const fast = cache.model === 'mindmap-fast' && channels === 16 && classes === 18
  const supported: readonly number[] = hasImage && fast ? learnedLabels : []
  const universalLabels =
    hasImage &&
    (fast ||
      (cache.model === 'mindmap' && channels === 24 && classes === 18) ||
      (cache.model === 'mindsnap' && channels === 24 && classes === 104))
      ? Object.freeze(Array.from({ length: classes - 1 }, (_, i) => i + 1))
      : []
  const pipelines: Partial<Record<'learned' | 'universal', ReturnType<typeof prepareLearned>>> = {}
  try {
    const module = device.createShaderModule({ code: shader(channels, classes) })
    const layout = device.createBindGroupLayout({
      entries: (
        [
          'read-only-storage',
          'read-only-storage',
          'storage',
          'storage',
          'uniform',
          'storage',
          'storage',
        ] as GPUBufferBindingType[]
      ).map((type, binding) => ({ binding, visibility: GPUShaderStage.COMPUTE, buffer: { type } })),
    })
    const pipelineLayout = device.createPipelineLayout({ bindGroupLayouts: [layout] })
    const pipes = await Promise.all(
      ['score', 'correct', 'grow'].map((entryPoint) =>
        device.createComputePipelineAsync({ layout: pipelineLayout, compute: { module, entryPoint } }),
      ),
    )
    async function apply(stroke: number[], label: number, options: LocalEditOptions = {}) {
      const t0 = performance.now()
      if (!Number.isInteger(label) || label < 0 || label >= classes) throw new Error('Invalid label')
      const marks = Array.from(new Set(stroke))
      const universal = options.method === 'universal'
      const cutoff = universal ? universalCutoff(options.aggression) : learnedModel.cutoff
      const learned = universal || options.method === 'learned'
      const labels = universal ? universalLabels : supported
      if (learned && (!labels.includes(label) || !options.labelAt))
        throw new Error('This scorer requires a supported foreground label, a matching T1 and labelAt')
      const { radiusMm = 7, sigma = 0.24, strength = 2.5, shape = 1, connected = true } = options
      if (
        !learned &&
        !(strength >= 0 && strength <= 10 && sigma >= 0.05 && sigma <= 1 && shape >= 0 && shape <= 3)
      )
        throw new Error('Invalid propagation settings')
      const { indices, graph } = buildGraph(
        cache,
        marks,
        label,
        learned ? { ...options, radiusMm: 6 } : options,
      )
      const t = cache.transform
      const spacing = Math.min(...[0, 1, 2].map((k) => Math.hypot(t[k], t[k + 4], t[k + 8])))
      const passes = connected ? Math.min(64, Math.ceil((2 * radiusMm) / spacing) + 2) : 0
      const n = indices.length
      const features = new Uint16Array(n * channels)
      let covered = 0
      for (let i = 0; i < n; i++) {
        const offset = featureOffset(cache, indices[i])
        if (offset < 0) continue
        graph[8 * i + 6] |= 4
        if (i < marks.length) covered++
        features.set(cache.features.subarray(offset, offset + channels), i * channels)
      }
      const xyz = learned ? gatherImage(cache, image!, indices, graph, options.labelAt!) : null
      const buffers: GPUBuffer[] = []
      const B = GPUBufferUsage
      function buffer(size: number, usage: number) {
        const b = device.createBuffer({ size, usage })
        buffers.push(b)
        return b
      }
      const t1 = performance.now()
      try {
        if (xyz) {
          const key = universal ? 'universal' : 'learned'
          const scorer = await (pipelines[key] ??= prepareLearned(device, cache, universal))
          const upload = (
            a: Uint32Array<ArrayBuffer> | Float32Array<ArrayBuffer> | Uint16Array<ArrayBuffer>,
            usage: number = B.STORAGE,
          ) => {
            const buf = buffer(a.byteLength, usage | B.COPY_DST)
            device.queue.writeBuffer(buf, 0, a)
            return buf
          }
          const out = buffer(n * 4, B.STORAGE | B.COPY_SRC)
          const read = buffer(n * 4, B.MAP_READ | B.COPY_DST)
          const resources = [
            upload(features),
            upload(scorer.weights),
            upload(graph),
            upload(xyz),
            buffer(n * 16, B.STORAGE),
            out,
            upload(new Uint32Array([n, marks.length, label, 0]), B.UNIFORM),
          ]
          const group = device.createBindGroup({
            layout: scorer.layout,
            entries: resources.map((buffer, binding) => ({ binding, resource: { buffer } })),
          })
          const enc = device.createCommandEncoder()
          const pass = enc.beginComputePass()
          for (const pipe of scorer.pipes) {
            pass.setPipeline(pipe)
            pass.setBindGroup(0, group)
            pass.dispatchWorkgroups(Math.ceil(n / 64))
          }
          pass.end()
          enc.copyBufferToBuffer(out, 0, read, 0, n * 4)
          device.queue.submit([enc.finish()])
          await read.mapAsync(GPUMapMode.READ)
          const values = new Float32Array(read.getMappedRange())
          const t2 = performance.now()
          const accepted = connectedVoxels(indices, graph, marks, values, cutoff)
          const retune = universal ? makeRetuner(indices, graph, marks, values.slice(), covered) : undefined
          read.unmap()
          return {
            accepted,
            retune,
            covered,
            candidates: n,
            gatherMs: t1 - t0,
            gpuMs: t2 - t1,
            filterMs: performance.now() - t2,
            gpuBytes: buffers.reduce((sum, b) => sum + b.size, 0),
          }
        }
        const f = buffer(features.byteLength, B.STORAGE | B.COPY_DST)
        const head = buffer(classifier.byteLength, B.STORAGE | B.COPY_DST)
        const scores = buffer(n * 8, B.STORAGE),
          mask = buffer(n * 4, B.STORAGE | B.COPY_SRC)
        const other = buffer(n * 4, B.STORAGE | B.COPY_SRC)
        const links = buffer(graph.byteLength, B.STORAGE | B.COPY_DST)
        const args = buffer(32, B.UNIFORM | B.COPY_DST),
          read = buffer(n * 4, B.MAP_READ | B.COPY_DST)
        device.queue.writeBuffer(f, 0, features)
        device.queue.writeBuffer(head, 0, classifier as Float32Array<ArrayBuffer>)
        device.queue.writeBuffer(links, 0, graph)
        const config = new Uint32Array([n, marks.length, label, +connected, 0, 0, 0, 0])
        new Float32Array(config.buffer).set([strength, 1 / (sigma * sigma), shape, radiusMm * radiusMm], 4)
        device.queue.writeBuffer(args, 0, config)
        const groups = [mask, other].map((front, k) =>
          device.createBindGroup({
            layout,
            entries: [f, head, scores, front, args, links, k === 0 ? other : mask].map((buffer, binding) => ({
              binding,
              resource: { buffer },
            })),
          }),
        )
        const encoder = device.createCommandEncoder()
        const pass = encoder.beginComputePass()
        for (let k = 0; k < 2 + passes; k++) {
          pass.setPipeline(pipes[Math.min(k, 2)])
          pass.setBindGroup(0, groups[k < 2 ? 0 : k % 2])
          pass.dispatchWorkgroups(Math.ceil(n / 64))
        }
        pass.end()
        encoder.copyBufferToBuffer(passes % 2 ? other : mask, 0, read, 0, n * 4)
        device.queue.submit([encoder.finish()])
        await read.mapAsync(GPUMapMode.READ)
        const selected = new Uint32Array(read.getMappedRange())
        const accepted = indices.filter((_, i) => selected[i] === 1)
        read.unmap()
        if (accepted.length < marks.length || !marks.every((v, i) => v === accepted[i]))
          throw new Error('Correction failed')
        return {
          accepted,
          covered,
          candidates: n,
          gatherMs: t1 - t0,
          gpuMs: performance.now() - t1,
          gpuBytes: buffers.reduce((sum, b) => sum + b.size, 0),
        }
      } finally {
        for (const b of buffers) b.destroy()
      }
    }
    return { apply, learnedLabels: supported, universalLabels, dispose: () => device.destroy() }
  } catch (err) {
    device.destroy()
    throw err
  }
}
