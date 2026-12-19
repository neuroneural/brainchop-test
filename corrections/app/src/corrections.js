import { mat4, vec3 } from 'gl-matrix'

const el = (id) => document.getElementById(id)
const frame = () => new Promise((resolve) => requestAnimationFrame(resolve))

// A stroke explicitly overwrites previous pen marks. Automatic propagation never does.
export function applyStroke(seg, pins, marks, accepted, label) {
  const changes = []
  const direct = new Set(marks)
  for (const i of accepted) {
    const marked = direct.has(i)
    const pinned = pins.has(i)
    const old = seg.labels[i]
    if (!marked && (pinned || old === label)) continue
    changes.push({ i, old, pinned })
    if (marked) pins.add(i)
    seg.hist[old]--
    seg.hist[label]++
    seg.labels[i] = label
  }
  return changes
}

export function restoreStroke(seg, pins, changes) {
  for (const { i, old, pinned } of changes) {
    if (!pinned) pins.delete(i)
    seg.hist[seg.labels[i]]--
    seg.hist[old]++
    seg.labels[i] = old
  }
}

export function nearbyLabels(seg, dims, marks) {
  const [nx, ny, nz] = dims
  const counts = new Map([[0, 0]])
  for (const index of marks) {
    const x = index % nx,
      y = Math.floor(index / nx) % ny,
      z = Math.floor(index / (nx * ny))
    for (let k = Math.max(0, z - 2); k <= Math.min(nz - 1, z + 2); k++)
      for (let j = Math.max(0, y - 2); j <= Math.min(ny - 1, y + 2); j++)
        for (let i = Math.max(0, x - 2); i <= Math.min(nx - 1, x + 2); i++) {
          const label = seg.labels[i + nx * (j + ny * k)]
          counts.set(label, (counts.get(label) ?? 0) + 1)
        }
  }
  return [...counts.keys()].sort((a, b) => counts.get(b) - counts.get(a))
}

const presets = {
  original: { radiusMm: 5, strength: 1, sigma: 0.1, shape: 0, connected: false },
  balanced: { radiusMm: 6, strength: 1.7, sigma: 0.16, shape: 0.8, connected: true },
  strong: { radiusMm: 8, strength: 2.7, sigma: 0.25, shape: 1, connected: true },
}

const scorers = { learned: { method: 'learned' }, universal: { method: 'universal' } }
const comparable = ['balanced', 'learned', 'universal']
const title = (name) => name[0].toUpperCase() + name.slice(1)

function presetName(values) {
  if (values.method) return values.method
  return (
    Object.keys(presets).find((name) =>
      Object.keys(presets[name]).every((k) => presets[name][k] === values[k]),
    ) ?? 'custom'
  )
}

// Both methods assign the same label to the same marks. Only automatic changes
// can differ. Keep sparse sets for the latest stroke, never a second label map.
export function compareSpread(pair, name, changes, marks) {
  if (!comparable.includes(name)) return null
  // Show the last two distinct scorers in a stable order when toggling.
  const direct = new Set(marks)
  const previous = pair.recent?.find((key) => key !== name)
  const spread = new Set(changes.filter(({ i }) => !direct.has(i)).map(({ i }) => i))
  pair.recent = previous ? [name, previous] : [name]
  pair.spreads = previous ? { [previous]: pair.spreads[previous], [name]: spread } : { [name]: spread }
  if (!previous) return null
  const other = pair.spreads[previous]
  let shared = 0
  for (const i of spread) if (other.has(i)) shared++
  return { shared, [name + 'Only']: spread.size - shared, [previous + 'Only']: other.size - shared }
}

// Resolve the viewed plane in native storage even on reoriented NIfTI scans.
export function strokeExtent(changes, marks, dims, axis) {
  const stride = [1, dims[0], dims[0] * dims[1]][axis]
  const plane = (i) => Math.floor(i / stride) % dims[axis]
  const drawn = new Set(marks.map(plane))
  const others = new Set()
  let offSlice = 0
  for (const { i } of changes) {
    const z = plane(i)
    if (drawn.has(z)) continue
    others.add(z)
    offSlice++
  }
  return { offSlice, otherSlices: others.size }
}

export function beforeStroke(seg, pins, previous) {
  // A sparse snapshot keeps export and rendering consistent during a replay.
  const prior = new Map(previous?.changes.map((change) => [change.i, change]))
  return {
    labelAt: (i) => prior.get(i)?.old ?? seg.labels[i],
    pinned: (i) => prior.get(i)?.pinned ?? pins.has(i),
  }
}

// Orthographic projections of the change set, using native voxel lengths
// and the same axis permutation as the viewer. Keep the scale stable on replay.
function showFootprint(canvas, state, volume, record, spread) {
  canvas.hidden = !record
  if (!record) return
  const { dims, affine } = state
  const ras = volume.permRAS ?? [1, 2, 3]
  const spacing = [0, 1, 2].map((i) => Math.hypot(affine[4 * i], affine[4 * i + 1], affine[4 * i + 2]))
  const size = Array.from(ras, (a) => spacing[Math.abs(a) - 1])
  const xyz = (i) => {
    const v = [i % dims[0], Math.floor(i / dims[0]) % dims[1], Math.floor(i / (dims[0] * dims[1]))]
    return Array.from(ras, (a, k) => Math.sign(a) * v[Math.abs(a) - 1] * size[k])
  }
  const marks = record.marks.map(xyz)
  const lo = size.map((_, k) => Math.min(...marks.map((p) => p[k])))
  const hi = size.map((_, k) => Math.max(...marks.map((p) => p[k])))
  const middle = lo.map((v, k) => (v + hi[k]) / 2)
  const span = Math.max(...hi.map((v, k) => v - lo[k] + size[k])) + 26
  const ctx = canvas.getContext('2d')
  const width = canvas.width / 3,
    side = width - 12
  const scale = side / span
  const views = [
    [0, 1, 'Axial'],
    [0, 2, 'Coronal'],
    [1, 2, 'Sagittal'],
  ]
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = '21px system-ui'
  ctx.textAlign = 'center'
  for (const [n, [, , name]] of views.entries()) {
    ctx.fillStyle = '#10141b'
    ctx.fillRect(n * width + 6, 0, side, side)
    ctx.fillStyle = '#c9d8ee'
    ctx.fillText(name, (n + 0.5) * width, side + 25)
  }
  function project(p) {
    for (const [n, [x, y]] of views.entries()) {
      const left = (n + 0.5) * width + (p[x] - middle[x] - size[x] / 2) * scale
      const top = side / 2 - (p[y] - middle[y] + size[y] / 2) * scale
      ctx.fillRect(
        Math.floor(left),
        Math.floor(top),
        Math.ceil(size[x] * scale) + 1,
        Math.ceil(size[y] * scale) + 1,
      )
    }
  }
  ctx.fillStyle = '#69b8ff'
  if (spread) {
    for (const i of spread) project(xyz(i))
  } else {
    for (const change of record.changes) project(xyz(change.i))
  }
  ctx.fillStyle = '#ffbd63'
  for (const p of marks) project(p)
}

export function installCorrections(nv, core, ui) {
  const pane = el('canvas-container'),
    tools = el('editTools')
  const pen = el('penBtn'),
    undo = el('undoEdit'),
    info = el('editInfo')
  const picker = el('labelPicker'),
    list = el('nearbyLabels'),
    trace = el('penTrace').firstElementChild
  let state = null,
    drawing = null,
    on = false

  const panel = el('editPanel'),
    tune = el('tuneBtn'),
    center = el('centerStroke')
  const fields = Object.keys(presets.balanced)
  const presetButtons = panel.querySelectorAll('[data-preset]')
  const aggression = el('aggression')
  const penHint = el('penHint')
  function hideHint() {
    penHint.hidden = true
  }
  function showHint() {
    if (pen.disabled || pen.hidden) return
    const box = pen.getBoundingClientRect()
    penHint.hidden = false
    const w = penHint.offsetWidth
    penHint.style.left = Math.max(6, Math.min(innerWidth - w - 6, box.left + (box.width - w) / 2)) + 'px'
    penHint.style.top = box.bottom + 8 + 'px'
  }
  pen.onpointerenter = (e) => {
    if (e.pointerType !== 'touch') showHint()
  }
  pen.onfocus = () => {
    if (pen.matches(':focus-visible')) showHint()
  }
  pen.onpointerleave = pen.onblur = pen.onpointerdown = hideHint
  pen.closest('header').addEventListener('scroll', hideHint)
  window.addEventListener('resize', hideHint)
  let method
  const supports = (name, label) => state?.editor?.[name + 'Labels']?.includes(label)
  function settings() {
    if (method === 'universal') return { method, aggression: aggression.valueAsNumber }
    if (method) return scorers[method]
    return Object.fromEntries(
      fields.map((key) => [key, key === 'connected' ? el(key).checked : Number(el(key).value)]),
    )
  }

  function displaySettings(values) {
    const name = presetName(values)
    method = values.method
    el('growthSettings').hidden = !!method
    el('universalSettings').hidden = method !== 'universal'
    if (method === 'universal') {
      aggression.valueAsNumber = values.aggression ?? aggression.valueAsNumber
      el('aggressionValue').value = aggression.value
    }
    for (const btn of presetButtons) btn.setAttribute('aria-pressed', String(btn.dataset.preset === name))
    if (method) {
      el('pickHint').textContent =
        title(method) +
        ' within 6 mm · Balanced for ' +
        (method === 'universal' ? 'background' : 'other labels')
      return
    }
    for (const k of fields) {
      if (k === 'connected') el(k).checked = values[k]
      else {
        el(k).value = values[k]
        el(k + 'Value').value =
          k === 'radiusMm'
            ? values[k] + ' mm'
            : values[k].toFixed(k === 'sigma' ? 2 : 1) + (k === 'strength' ? '×' : '')
      }
    }
    el('shape').disabled = !values.connected
    el('pickHint').textContent =
      (values.connected ? 'Connected growth' : 'Feature matching') + ' within ' + values.radiusMm + ' mm'
  }
  displaySettings(presets.balanced)

  function showPreviews() {
    const record = state.history.at(-1)
    const diff = record?.result.comparison
    el('compareSummary').hidden = !diff
    el('balancedCaption').hidden = !diff
    el('learnedPreview').hidden = !diff
    if (!diff) {
      const canvas = el('footprint')
      canvas.setAttribute('aria-label', 'Last edit. Gold marks the pen, blue shows additional changes.')
      showFootprint(canvas, state, nv.volumes[0], record, null)
      return
    }
    const names = comparable.filter((key) => state.pair.recent.includes(key))
    el('compareSummary').textContent =
      names.map((key) => diff[key + 'Only'] + ' only in ' + title(key)).join(' · ') +
      ' · ' +
      diff.shared +
      ' shared'
    for (const [i, name] of names.entries()) {
      const caption = el(i ? 'learnedCaption' : 'balancedCaption')
      caption.textContent = title(name) + '  +' + state.pair.spreads[name].size
      caption.classList.toggle('activePreview', record.result.preset === name)
      const canvas = el(i ? 'learnedFootprint' : 'footprint')
      showFootprint(canvas, state, nv.volumes[0], record, state.pair.spreads[name])
      canvas.setAttribute(
        'aria-label',
        title(name) + ' projections. Gold marks the pen, blue shows additional changes.',
      )
    }
  }

  function showPanel(open) {
    panel.hidden = !open
    if (open) showPreviews()
    tune.setAttribute('aria-expanded', String(open))
    tune.setAttribute('aria-pressed', String(open))
  }
  tune.onclick = () => showPanel(panel.hidden)
  el('closeTune').onclick = () => showPanel(false)
  center.onclick = () => {
    const record = state?.history.at(-1)
    if (!record) return
    const [nx, ny] = state.dims
    const v = record.marks[Math.floor(record.marks.length / 2)]
    const p = [v % nx, Math.floor(v / nx) % ny, Math.floor(v / (nx * ny))]
    nv.setCrosshairPos(Array.from(vec3.transformMat4(vec3.create(), p, state.affine)))
  }

  function tuneLast(values) {
    displaySettings(values)
    if (!state || ui.busy() || drawing) return
    if (state.pending) {
      if (state.applying) state.again = true
      return
    }
    const last = state.history.at(-1)
    if (last) runStroke(last, true)
    else sync()
  }
  aggression.oninput = () => tuneLast(settings())
  el('resetAggression').onclick = () => tuneLast({ method: 'universal', aggression: 50 })
  for (const key of fields) el(key).oninput = () => tuneLast(settings())
  for (const btn of presetButtons)
    btn.onclick = () => tuneLast(scorers[btn.dataset.preset] ?? presets[btn.dataset.preset])

  function sync() {
    pen.hidden = !state?.editor
    tools.hidden = pen.hidden || !on || ui.busy()
    if (tools.hidden) showPanel(false)
    tune.disabled = !state?.editor || ui.busy()

    const result = state?.history.at(-1)?.result
    center.hidden = !result
    el('footLegend').hidden = !result
    if (!panel.hidden && !state.pending) showPreviews()
    for (const btn of presetButtons) {
      const name = btn.dataset.preset
      if (!scorers[name]) continue
      btn.hidden = !state?.editor?.[name + 'Labels']?.length
      btn.disabled = btn.hidden || (!!result && !supports(name, result.label))
    }
    const hint = el('learnedHint')
    hint.textContent = ''
    if (result?.label === 0) hint.textContent = 'Background uses the adjustable presets.'
    else if (method === 'universal')
      hint.textContent = 'Experimental · 6 mm range. Check the spread on nearby slices.'
    else if (method === 'learned')
      hint.textContent = 'Experimental · Fixed 6 mm range. Check hippocampal edits carefully.'
    else if (result && state.editor.learnedLabels.length && !supports('learned', result.label))
      hint.textContent = 'Learned is unavailable for this label. Try Universal.'
    hint.hidden = !hint.textContent
    const diff = result?.comparison
    el('tuneSummary').textContent = result
      ? `${result.marks} marked · ${result.extra} extra voxels\n${result.offSlice} on ${
          result.otherSlices
        } other slice${result.otherSlices === 1 ? '' : 's'}` +
        (!diff ? '\nSwitch presets to replay this stroke.' : '')
      : 'Draw a stroke, then switch presets to compare.'
    pen.disabled = pen.hidden || ui.busy() || state.pending
    if (pen.disabled) hideHint()
    undo.disabled = !on || pen.disabled || !state?.history.length
    pen.setAttribute('aria-pressed', String(on))
    pane.classList.toggle('drawing', !tools.hidden)
  }

  function cancel() {
    drawing = null
    if (picker.open) picker.close()
    list.replaceChildren()
    trace.removeAttribute('points')
  }

  function reset() {
    cancel()
    state?.editor?.dispose()
    state = null
    on = false
    sync()
  }

  function toggle() {
    if (pen.disabled) return
    cancel()
    hideHint()
    on = !on
    if (on) ui.start()
    if (on && !state.history.length) info.textContent = 'Draw on a slice'
    sync()
  }

  function attach(seg, cache) {
    reset()
    aggression.valueAsNumber = 50
    displaySettings(presets.balanced)
    const affine = mat4.transpose(mat4.create(), nv.volumes[0].hdr.affine.flat())
    const inverse = mat4.invert(mat4.create(), affine)
    if (!inverse) return
    const metrics = {
      cacheBytes: core.editCacheBytes(cache),
      captureMs: cache.captureMs,
      inferenceBytes: cache.inferenceBytes,
      edits: [],
    }
    const current = {
      seg,
      metrics,
      pins: new Set(),
      history: [],
      pending: true,
      inverse,
      affine,
      dims: cache.dims,
      editor: null,
    }
    state = current
    info.textContent = 'Preparing pen…'
    sync()
    const t0 = performance.now()
    core
      .createLocalEditor(cache, nv.volumes[0].img)
      .then((editor) => {
        if (state !== current) return editor.dispose()
        current.editor = editor
        current.pending = false
        metrics.setupMs = performance.now() - t0
        info.textContent = ''
        tools.title = 'Local corrections · ' + (metrics.cacheBytes / 2 ** 20).toFixed(1) + ' MiB cached'
        sync()
      })
      .catch((err) => {
        if (state !== current) return
        info.textContent = 'Pen unavailable'
        console.warn(err)
      })
  }

  function commit(label) {
    if (!state || state.pending || !drawing) return
    const { marks, pickerMs, axis } = drawing
    cancel()
    if (method && !supports(method, label)) displaySettings(presets.balanced)
    runStroke({ marks: [...marks], pickerMs, axis, label }, false)
  }

  async function runStroke(record, replay) {
    const current = state
    const { seg, pins, history, editor, metrics } = current
    const { marks, label, pickerMs, axis } = record
    const options = settings()
    const t0 = performance.now()
    current.pending = true
    sync()
    try {
      current.applying = true
      // Only the latest stroke has a reusable pre-edit graph and Universal scores.
      const reuse = replay && options.method === 'universal' && current.retune
      const { accepted, retune, ...timing } = reuse
        ? current.retune(options.aggression)
        : await editor.apply(marks, label, { ...options, ...beforeStroke(seg, pins, replay ? record : null) })
      if (current !== state) return
      if (!replay || retune) current.retune = retune
      if (replay) {
        restoreStroke(seg, pins, record.changes)
        history.pop()
      }
      const changes = applyStroke(seg, pins, marks, accepted, label)
      if (!replay) current.pair = {}
      const preset = presetName(options)
      const comparison = compareSpread(current.pair, preset, changes, marks)
      const result = {
        preset,
        comparison,
        ...timing,
        pickerMs,
        label,
        marks: marks.length,
        extra: changes.length - marks.length,
        ...strokeExtent(changes, marks, current.dims, axis),
        options,
        replay,
      }
      history.push({ changes, marks, label, pickerMs, axis, result })
      const update = performance.now()
      await ui.refresh()
      result.refreshMs = performance.now() - update
      await frame()
      await frame()
      if (current !== state) return
      result.totalMs = performance.now() - t0
      metrics.edits.push(result)
      info.textContent =
        title(preset) +
        ' · ' +
        (timing.covered ? '+' + result.extra + ' nearby' : 'Pen only') +
        ' · ' +
        Math.round(result.totalMs) +
        ' ms'
      console.debug('[Local correction]', result)
    } catch (error) {
      if (state === current) {
        current.again = false
        if (replay) displaySettings(history.at(-1).result.options)
        else if (options.method) displaySettings(presets.balanced)
        ui.error(error)
      }
    } finally {
      current.pending = false
      current.applying = false
      if (current === state && current.again && !ui.busy()) {
        current.again = false
        tuneLast(settings())
      } else sync()
    }
  }

  function pick(e) {
    const start = performance.now()
    const { seg, dims } = state
    const cm = seg.colormap
    for (const id of nearbyLabels(seg, dims, drawing.marks)) {
      const button = document.createElement('button')
      button.type = 'button'
      button.dataset.label = id
      const swatch = document.createElement('span')
      swatch.style.backgroundColor = 'rgb(' + [cm.R[id], cm.G[id], cm.B[id]].join(',') + ')'
      button.append(swatch, id === 0 ? 'Background' : cm.labels[id].replaceAll('-', ' '))
      if (method && !supports(method, id)) {
        const note = document.createElement('small')
        note.textContent = 'Balanced'
        button.append(note)
      }
      button.onclick = () => commit(id)
      list.append(button)
    }
    picker.showModal()
    const { width, height } = picker.getBoundingClientRect()
    let left = e.clientX + 22
    if (left + width > innerWidth - 10) left = e.clientX - width - 22
    picker.style.left = Math.max(10, left) + 'px'
    picker.style.top = Math.max(10, Math.min(innerHeight - height - 10, e.clientY - height / 2)) + 'px'
    drawing.pickerMs = performance.now() - start
  }

  function sample(e) {
    const point = nv.clientToCanvas(e.clientX, e.clientY)
    if (!point) return null
    const hit = nv.hitTest(...point)
    if (!hit || hit.isRender || (drawing && drawing.tile !== hit.tileIndex)) return null
    const mm = nv.canvasToMM(...point)
    if (!mm) return null
    const pos = vec3.transformMat4(vec3.create(), mm, state.inverse)
    if (!pos.every((v, i) => v >= -0.5 && v < state.dims[i] - 0.5)) return null
    const rect = pane.getBoundingClientRect()
    const rasAxis = 2 - hit.sliceType
    const axis = Math.abs(nv.volumes[0].permRAS?.[rasAxis] ?? rasAxis + 1) - 1
    return { tile: hit.tileIndex, axis, pos, screen: [e.clientX - rect.left, e.clientY - rect.top] }
  }

  function extend(p) {
    const { marks, points, last } = drawing
    const [nx, ny] = state.dims
    const steps = Math.max(1, Math.ceil(vec3.distance(last, p.pos) * 2))
    for (let k = 0; k <= steps; k++) {
      const v = vec3.lerp(vec3.create(), last, p.pos, k / steps)
      marks.add(Math.round(v[0]) + nx * (Math.round(v[1]) + ny * Math.round(v[2])))
    }
    drawing.last = p.pos
    points.push(p.screen.join(','))
    trace.setAttribute('points', points.join(' '))
  }

  function handlePointer(e) {
    if (!on || !state || ui.busy() || state.pending || picker.open || e.target !== el('gl1')) return
    if (e.type === 'pointerdown') {
      if (e.button !== 0 || e.altKey || drawing) return
      const p = sample(e)
      if (!p) return
      drawing = {
        id: e.pointerId,
        tile: p.tile,
        axis: p.axis,
        marks: new Set(),
        last: p.pos,
        points: [p.screen.join(',')],
      }
      e.target.setPointerCapture(e.pointerId)
      extend(p)
    } else {
      if (drawing?.id !== e.pointerId) return
      if (e.type === 'pointercancel') cancel()
      else {
        const p = sample(e)
        if (p) extend(p)
        if (e.type === 'pointerup') pick(e)
      }
    }
    e.preventDefault()
    e.stopImmediatePropagation()
  }

  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'])
    pane.addEventListener(type, handlePointer, true)
  pane.addEventListener(
    'wheel',
    (e) => {
      if (drawing) {
        e.stopImmediatePropagation()
        e.preventDefault()
      }
    },
    { capture: true, passive: false },
  )
  window.addEventListener('resize', () => {
    if (drawing) cancel()
  })
  pen.onclick = toggle
  undo.onclick = async () => {
    const current = state
    if (!current || undo.disabled) return
    cancel()
    current.pending = true
    sync()
    restoreStroke(current.seg, current.pins, current.history.pop().changes)
    current.pair = {}
    current.retune = null
    const previous = current.history.at(-1)
    if (previous) {
      displaySettings(previous.result.options)
      previous.result.comparison = compareSpread(
        current.pair,
        previous.result.preset,
        previous.changes,
        previous.marks,
      )
    }
    try {
      await ui.refresh()
      if (state === current) info.textContent = 'Correction undone'
    } catch (error) {
      ui.error(error)
    } finally {
      current.pending = false
      sync()
    }
  }
  el('cancelPen').onclick = cancel
  picker.oncancel = cancel
  picker.addEventListener('click', (e) => {
    if (e.target === picker && !picker.matches(':hover')) cancel()
  })
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        !state ||
        e.isComposing ||
        e.altKey ||
        e.shiftKey ||
        ui.busy() ||
        document.querySelector('dialog[open]') ||
        e.target.closest?.('input:not([type=range]):not([type=checkbox]),select,textarea,[contenteditable]')
      )
        return
      if (e.key === 'Escape' && !penHint.hidden) {
        hideHint()
        return
      }
      if (e.key === 'Escape' && !panel.hidden) showPanel(false)
      else if (e.key === 'Escape' && on) toggle()
      if (!pen.disabled && !e.metaKey && !e.ctrlKey && ['e', 'p'].includes(e.key.toLowerCase())) {
        e.preventDefault()
        e.stopImmediatePropagation()
        if (!e.repeat) toggle()
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !undo.disabled) {
        e.preventDefault()
        undo.click()
      }
    },
    true,
  )
  return {
    attach,
    reset,
    setBusy(busy) {
      if (busy) {
        cancel()
        if (state) state.again = false
      }
      sync()
    },
    get metrics() {
      return state?.metrics ?? null
    },
  }
}
