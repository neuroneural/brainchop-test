// Run after npm run build. Exercises the actual worker and the bundled T1.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { gunzipSync } from 'node:zlib'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 5199, strictPort: true } })
const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--enable-gpu', '--enable-blink-features=ForceEagerMeasureMemory'],
})
const url = 'http://127.0.0.1:5199/'
const samples = Number(process.env.SAMPLES || 10)
const median = (sorted) =>
  (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.floor(sorted.length / 2)]) / 2
const errors = []
async function run(params, edit = true, repeats = 1) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 860 }, serviceWorkers: 'block' })
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text().slice(0, 300))
  })
  page.setDefaultTimeout(15000)
  try {
    await page.goto(url + '?backend=webgpu&' + params + (edit ? '' : '&edit=0'))
    await page.waitForFunction(() => window.__brainchop?.lastRun && !window.__brainchop.busy, null, {
      timeout: 90000,
    })
    assert.equal(await page.evaluate(() => window.__brainchop.lastRun.backend), 'webgpu')
    if (edit) {
      await page.waitForFunction(
        () => window.__brainchop.corrections?.setupMs || !window.__brainchop.corrections,
      )
      assert.ok(
        await page.evaluate(() => window.__brainchop.corrections),
        JSON.stringify(await page.evaluate(() => window.__brainchop.lastRun.log)),
      )
    }
    const base = await page.evaluate(async () => {
      const { seg, lastRun, corrections } = window.__brainchop
      const sha = async (a) =>
        Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', a)), (v) =>
          v.toString(16).padStart(2, '0'),
        ).join('')
      window.digest = () => sha(seg.labels)
      const hash = await window.digest()
      const bytes = performance.measureUserAgentSpecificMemory
        ? await Promise.race([
            performance.measureUserAgentSpecificMemory().then((r) => r.bytes),
            new Promise((resolve) => setTimeout(() => resolve(null), 4000)),
          ])
        : null
      return {
        hash,
        backend: lastRun.backend,
        layout: lastRun.v4Plan?.layout,
        elapsedMs: lastRun.elapsedMs,
        pageBytes: bytes,
        ...corrections,
      }
    })
    console.log(JSON.stringify({ params, edit, ...base }))
    const pen = page.locator('header #penBtn')
    const tools = page.locator('#editTools')
    assert.ok(await tools.isHidden())
    assert.equal(await pen.isVisible(), edit)
    if (!edit) {
      return base.hash
    }
    const trace = async (a, b) => {
      await page.mouse.move(...a)
      await page.mouse.down()
      await page.mouse.move(...b, { steps: 6 })
      await page.mouse.up()
      await page.waitForSelector('#labelPicker[open]')
      assert.ok(await page.locator('#nearbyLabels [data-label="0"]').isVisible())
    }
    const choose = async (label) => {
      const k = await page.evaluate(() => window.__brainchop.corrections.edits.length)
      await page.click('#nearbyLabels [data-label="' + label + '"]')
      await page.waitForFunction((k) => window.__brainchop.corrections.edits.length === k + 1, k)
    }
    const preset = async (name) => {
      await page.click('[data-preset="' + name + '"]')
      await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
      const row = await page.evaluate(() => window.__brainchop.corrections.edits.at(-1))
      assert.ok(row.replay)
      console.log(name, JSON.stringify(row))
      return row
    }

    assert.equal(await pen.getAttribute('aria-pressed'), 'false')
    const hint = page.locator('#penHint')
    await pen.hover()
    assert.ok(await hint.isVisible())
    assert.match(await hint.textContent(), /Press E to toggle drawing/)
    await page.mouse.move(12, 145)
    assert.ok(await hint.isHidden())
    await page.locator('#modelSelect').focus()
    await page.keyboard.press('Tab')
    assert.ok(await hint.isVisible())
    await page.keyboard.press('Escape')
    assert.ok(await hint.isHidden())
    await page.keyboard.press('Shift+E')
    assert.ok(await tools.isHidden())
    await page.keyboard.press('e')
    assert.ok(await tools.isVisible())
    assert.equal(await pen.getAttribute('aria-pressed'), 'true')
    await pen.click()
    assert.ok(await tools.isHidden())
    await pen.click()
    await trace([420, 579], [430, 589])
    await page.keyboard.press('e')
    assert.ok(await page.locator('#labelPicker').isVisible())
    await page.keyboard.press('Escape')
    assert.equal(await page.evaluate(() => window.digest()), base.hash)
    await page.evaluate(() => {
      window.before = window.__brainchop.seg.labels.slice()
    })
    for (let j = 0; j < repeats; j++) {
      await trace([420, 579], [430, 589])
      if (!j && process.env.PICKER_SHOT) await page.screenshot({ path: process.env.PICKER_SHOT })
      const label = await page.evaluate(() =>
        Number(
          (
            document.querySelector('#nearbyLabels [data-label="1"]') ||
            document.querySelector('#nearbyLabels button:not([data-label="0"])')
          ).dataset.label,
        ),
      )
      await choose(label)
      const update = await page.evaluate(() => {
        const { seg, nv, corrections } = window.__brainchop
        const diffs = []
        const hist = new Uint32Array(256)
        for (let i = 0; i < seg.labels.length; i++) {
          const v = seg.labels[i]
          hist[v]++
          if (v !== window.before[i]) diffs.push(i)
        }
        // In the bundled T1 native axis 1 is superior/inferior.
        return {
          changed: diffs.length,
          planes: new Set(diffs.map((i) => (i >> 8) & 255)).size,
          same: seg.labels === nv.volumes[1].img,
          stats: hist.every((n, i) => n === seg.hist[i]),
          ...corrections.edits.at(-1),
        }
      })
      if (!j) console.log('stroke', JSON.stringify(update))
      assert.equal(update.covered, update.marks)
      assert.ok(update.changed && update.same && update.stats)
      if (!j && params.includes('mindmap-fast')) {
        assert.ok(update.planes > 1, 'expected 3D propagation')
        await page.click('#saveBtn')
        await page.waitForSelector('.save-sheet')
        await page.uncheck('#saveFreeSurfer')
        await page.uncheck('#saveBinaryMask')
        const dl = page.waitForEvent('download')
        await page.click('.save-opt:has-text("Native space")')
        const raw = gunzipSync(readFileSync(await (await dl).path()))
        assert.equal(
          createHash('sha256')
            .update(raw.subarray(raw.readFloatLE(108)))
            .digest('hex'),
          await page.evaluate(() => window.digest()),
        )
      }
      if (j === 0 && params === 'model=mindmap-fast') {
        const balanced = await page.evaluate(() => window.digest())
        await page.click('#tuneBtn')
        await page.click('#centerStroke')
        await page.waitForSelector('#footprint:visible')
        const learned = await preset('learned')
        assert.equal(learned.preset, 'learned')
        assert.equal(learned.marks, update.marks)
        assert.equal(learned.label, update.label)
        assert.equal(learned.extra, 16)
        assert.equal(learned.comparison.balancedOnly + learned.comparison.shared, update.extra)
        assert.equal(learned.comparison.learnedOnly + learned.comparison.shared, learned.extra)
        assert.ok(await page.locator('#compareSummary').isVisible())
        assert.ok(await page.locator('#growthSettings').isHidden())
        const previews = () =>
          page.evaluate(() =>
            ['footprint', 'learnedFootprint'].map((id) => document.getElementById(id).toDataURL()),
          )
        const pair = await previews()
        assert.notEqual(pair[0], pair[1])
        const learnedHash = await page.evaluate(() => window.digest())
        assert.notEqual(learnedHash, balanced)
        if (process.env.LEARNED_SHOT) await page.screenshot({ path: process.env.LEARNED_SHOT })
        await preset('balanced')
        assert.equal(await page.evaluate(() => window.digest()), balanced)
        assert.ok(await page.locator('#growthSettings').isVisible())
        assert.deepEqual(await previews(), pair)
        if (process.env.BALANCED_SHOT) await page.screenshot({ path: process.env.BALANCED_SHOT })
        await preset('learned')
        assert.equal(await page.evaluate(() => window.digest()), learnedHash)
        const original = await preset('original')
        const strong = await preset('strong')
        assert.ok(original.extra < update.extra && update.extra < strong.extra)
        assert.ok(original.offSlice < update.offSlice && update.offSlice < strong.offSlice)
        assert.ok(update.otherSlices === update.planes - 1)
        await page.evaluate(() => {
          const el = document.querySelector('#strength')
          for (const value of [3.2, 3.8, 2.1]) {
            el.value = value
            el.dispatchEvent(new Event('input'))
          }
        })
        await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
        assert.equal(
          await page.evaluate(() => window.__brainchop.corrections.edits.at(-1).options.strength),
          2.1,
        )
        await preset('balanced')
        assert.equal(await page.evaluate(() => window.digest()), balanced)
        await page.click('#closeTune')
      }
      if (!j) {
        const balanced = await page.evaluate(() => window.digest())
        await page.click('#tuneBtn')
        if (!params.includes('mindmap-fast'))
          assert.ok(await page.locator('[data-preset="learned"]').isDisabled())
        const universal = await preset('universal')
        assert.equal(universal.preset, 'universal')
        assert.equal(universal.label, label)
        assert.equal(universal.marks, update.marks)
        assert.equal(universal.comparison.balancedOnly + universal.comparison.shared, update.extra)
        assert.equal(universal.comparison.universalOnly + universal.comparison.shared, universal.extra)
        assert.match(await page.locator('#learnedCaption').textContent(), /Universal/)
        assert.ok(await page.locator('#growthSettings').isHidden())
        const replay = await page.evaluate(() => window.digest())
        const slider = page.locator('#aggression')
        assert.ok(await slider.isVisible())
        assert.equal(await slider.inputValue(), '50')
        const adjust = async (...levels) => {
          await slider.evaluate((input, values) => {
            for (const value of values) {
              input.valueAsNumber = value
              input.dispatchEvent(new Event('input', { bubbles: true }))
            }
          }, levels)
          await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
          const last = await page.evaluate(() => window.__brainchop.corrections.edits.at(-1))
          assert.equal(last.options.aggression, levels.at(-1))
          assert.equal(last.cached, true)
          assert.equal(last.gpuMs, 0)
          assert.equal(last.label, label)
          assert.equal(last.marks, update.marks)
          return last.extra
        }
        assert.equal(await adjust(0), 0)
        const mild = await adjust(25)
        assert.ok(mild <= universal.extra)
        const wide = await adjust(65, 75, 90, 100)
        assert.ok(wide > universal.extra)
        console.log('aggression 0/25/50/100', 0, mild, universal.extra, wide)
        const wideHash = await page.evaluate(() => window.digest())
        await preset('balanced')
        assert.ok(await slider.isHidden())
        assert.equal(await page.evaluate(() => window.digest()), balanced)
        await preset('universal')
        assert.equal(await page.evaluate(() => window.digest()), wideHash)
        await page.click('#resetAggression')
        await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
        assert.equal(await page.evaluate(() => window.digest()), replay)
        if (params === 'model=mindmap-fast') {
          assert.equal(universal.extra, 338)
          if (process.env.UNIVERSAL_SHOT) await page.screenshot({ path: process.env.UNIVERSAL_SHOT })
          await preset('learned')
          assert.match(
            await page.locator('#compareSummary').textContent(),
            /only in Learned.*only in Universal/,
          )
          await preset('universal')
          assert.equal(await page.evaluate(() => window.digest()), replay)
        }
        await preset('balanced')
        assert.equal(await page.evaluate(() => window.digest()), balanced)
        await preset('universal')
        assert.equal(await page.evaluate(() => window.digest()), replay)
        await page.keyboard.press('e')
        assert.ok(await tools.isHidden())
        assert.ok(await page.locator('#editPanel').isHidden())
        assert.ok((await page.locator('#canvas-container.drawing').count()) === 0)
        await page.keyboard.press('Control+z')
        assert.equal(await page.evaluate(() => window.digest()), replay)
        await page.keyboard.press('e')
        assert.ok(await tools.isVisible())
        await page.click('#tuneBtn')
        await preset('balanced')
        await page.click('#closeTune')
      }
      await page.click('#undoEdit')
      await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
      assert.equal(await page.evaluate(() => window.digest()), base.hash)
    }
    if (params === 'model=mindmap-fast') {
      await page.click('#tuneBtn')
      await page.click('[data-preset="learned"]')
      await page.click('#closeTune')
      await trace([420, 579], [430, 589])
      await choose(1)
      const last = () => page.evaluate(() => window.__brainchop.corrections.edits.at(-1))
      assert.equal((await last()).preset, 'learned')
      assert.equal((await last()).comparison, null)
      const first = await page.evaluate(() => window.digest())
      await trace([420, 579], [430, 589])
      assert.equal(await page.locator('[data-label="0"] small').textContent(), 'Balanced')
      await choose(0)
      assert.ok(await page.locator('[data-preset="universal"]').isDisabled())
      assert.equal((await last()).preset, 'balanced')
      await page.click('#tuneBtn')
      assert.ok(await page.locator('[data-preset="learned"]').isDisabled())
      await page.click('#undoEdit')
      await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
      assert.equal(await page.evaluate(() => window.digest()), first)
      assert.equal(await page.locator('[data-preset="learned"]').getAttribute('aria-pressed'), 'true')
      await page.click('#undoEdit')
      await page.waitForFunction(() => !document.querySelector('#penBtn').disabled)
      assert.equal(await page.evaluate(() => window.digest()), base.hash)
    }
    const edits = await page.evaluate(() => window.__brainchop.corrections.edits.filter((row) => !row.replay))
    const stats = {}
    for (const key of ['pickerMs', 'gpuMs', 'gatherMs', 'refreshMs', 'totalMs']) {
      const a = edits.map((row) => row[key]).sort((x, y) => x - y)
      stats[key] = [median(a), a[Math.ceil(0.95 * a.length) - 1]]
    }
    console.log(JSON.stringify({ repeats, median_p95: stats }))
    // A render-tile drag must not start a stroke.
    await page.mouse.click(824, 630)
    assert.equal(await page.locator('#labelPicker').isVisible(), false)
    return base.hash
  } finally {
    await page.close()
  }
}
try {
  console.log(browser.version())
  const fast = 'model=mindmap-fast'
  const hash = await run(fast, false)
  assert.equal(await run(fast, true, samples), hash)
  await run(fast + '&webgpuMode=low-memory')
  await run('model=mindmap')
  await run('model=mindsnap')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  server.httpServer.close()
}
