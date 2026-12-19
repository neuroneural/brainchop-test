import test from 'node:test'
import assert from 'node:assert/strict'
import {
  compareSpread,
  applyStroke,
  restoreStroke,
  nearbyLabels,
  beforeStroke,
  strokeExtent,
} from '../../src/corrections.js'
import { getLabelHistogramU8 } from '../../src/stats.js'

test('the pen locks explicit marks, supports deliberate repaint, and undoes labels and pins', () => {
  const labels = new Uint8Array([1, 2, 3, 4, 5])
  const original = labels.slice()
  const seg = { labels, hist: getLabelHistogramU8(labels) }
  const pins = new Set()
  const first = applyStroke(seg, pins, [1], [1, 2], 2)
  const second = applyStroke(seg, pins, [3], [3, 1, 2], 0)
  assert.deepEqual([...labels], [1, 2, 0, 0, 5])
  const third = applyStroke(seg, pins, [1], [1, 3], 5)
  assert.deepEqual([...labels], [1, 5, 0, 0, 5])
  assert.deepEqual(seg.hist, getLabelHistogramU8(labels))
  restoreStroke(seg, pins, third)
  assert.deepEqual([...pins], [1, 3])
  restoreStroke(seg, pins, second)
  assert.deepEqual([...pins], [1])
  restoreStroke(seg, pins, first)
  assert.deepEqual(labels, original)
  assert.equal(pins.size, 0)
  assert.deepEqual(seg.hist, getLabelHistogramU8(labels))
})

test('nearby choices include neighboring slices and background but exclude distant labels', () => {
  const labels = new Uint8Array(8 ** 3).fill(1)
  labels[64] = 3
  labels[7] = 8
  assert.deepEqual(nearbyLabels({ labels }, [8, 8, 8], [0]), [1, 3, 0])
})

test('tuning reads pre-stroke labels and pin state without reverting the displayed edit', () => {
  const labels = new Uint8Array([1, 0, 3, 4])
  const seg = { labels, hist: getLabelHistogramU8(labels) }
  const pins = new Set([0, 3])
  const changes = applyStroke(seg, pins, [0, 1], [0, 1, 2], 2)
  const { labelAt, pinned } = beforeStroke(seg, pins, { changes })
  assert.deepEqual([0, 1, 2, 3].map(labelAt), [1, 0, 3, 4])
  assert.deepEqual([0, 1, 2, 3].map(pinned), [true, false, false, true])
  assert.deepEqual([...labels], [2, 2, 2, 4])
  assert.deepEqual([...pins], [0, 3, 1])
})

test('off-slice counts use the native dimension normal to the stroke', () => {
  const changes = [0, 1, 8, 9, 16, 64].map((i) => ({ i }))
  assert.deepEqual(strokeExtent(changes, [0, 1], [8, 8, 8], 1), { offSlice: 3, otherSlices: 2 })
  assert.deepEqual(strokeExtent(changes, [0, 1], [8, 8, 8], 2), { offSlice: 1, otherSlices: 1 })
})

test('comparison omits marks and compares changed voxels regardless of replay order', () => {
  const pair = {}
  const voxels = (...a) => a.map((i) => ({ i }))
  assert.equal(compareSpread(pair, 'learned', voxels(2, 3, 5, 7), [2, 3]), null)
  assert.deepEqual(compareSpread(pair, 'balanced', voxels(2, 3, 4, 5, 6), [2, 3]), {
    shared: 1,
    balancedOnly: 2,
    learnedOnly: 1,
  })
  assert.deepEqual(compareSpread(pair, 'learned', voxels(2, 3), [2, 3]), {
    shared: 0,
    balancedOnly: 3,
    learnedOnly: 0,
  })
})

test('Universal compares with the last distinct method and omits prior strokes', () => {
  const pair = {}
  const compare = (name, ...indices) =>
    compareSpread(
      pair,
      name,
      indices.map((i) => ({ i })),
      [1],
    )
  assert.equal(compare('balanced', 1, 2), null)
  assert.deepEqual(compare('universal', 1, 2, 3), { shared: 1, balancedOnly: 0, universalOnly: 1 })
  assert.deepEqual(compare('learned', 1, 3, 4), { shared: 1, learnedOnly: 1, universalOnly: 1 })
  assert.deepEqual(compare('learned', 1, 3, 4), { shared: 1, learnedOnly: 1, universalOnly: 1 })
  assert.deepEqual(compare('balanced', 1, 2), { shared: 0, learnedOnly: 2, balancedOnly: 1 })
  assert.equal(compare('custom', 1, 2), null)
})
