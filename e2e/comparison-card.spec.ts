import { readFile } from 'node:fs/promises'
import { expect, test, type Locator, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { demoA } from '../src/format.ts'
import { writeJournal } from '../src/journal.ts'

const button = (scope: Page | Locator, name: string) =>
  scope.getByRole('button', { name, exact: true })
const preview = (page: Page) => page.locator('.duel-card canvas')
const file = (id: number, times: number[]) => ({
  name: 'PRIVATE_' + id + '.json',
  mimeType: 'application/json',
  buffer: Buffer.from(
    writeJournal(
      times.map((ms) => ({ ...demoA, ms })),
      false,
    ),
  ),
})
const pair = [file(1, [30000, 20000, 10000]), file(2, [60000, 40000])]

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (r) =>
    r.fulfill({
      path: new URL(r.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
  await page.addInitScript(() => {
    // Record actual labels stamped into each new frame, independent of surrounding HTML.
    const proto = CanvasRenderingContext2D.prototype
    const draw = proto.fillText
    const frames = new WeakMap<HTMLCanvasElement, string[]>()
    proto.fillText = function (
      this: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      w?: number,
    ) {
      const canvas = this.canvas
      if (canvas.closest('.duel-card')) {
        const lines = text === 'RenderSlip' ? [] : frames.get(canvas) || []
        lines.push(text)
        frames.set(canvas, lines)
        canvas.dataset.painted = lines.join('\n')
      }
      if (w === undefined) draw.call(this, text, x, y)
      else draw.call(this, text, x, y, w)
    }
  })
})

async function audit(page: Page) {
  const card = page.getByRole('region', { name: 'Comparison card', exact: true })
  await expect(
    card.getByRole('img', {
      name: 'Selected groups on the same time scale. Values shown in the comparison.',
      exact: true,
    }),
  ).toBeVisible()
  const size = await card.evaluate((el) => {
    const canvas = el.querySelector('canvas')!
    const rect = canvas.getBoundingClientRect()
    return {
      overflow: Math.max(
        ...[el, el.closest('.rs')!, document.documentElement].map(
          (x) => x.scrollWidth - x.clientWidth,
        ),
      ),
      width: rect.width,
      height: rect.height,
      inside: rect.left >= -1 && rect.right <= window.innerWidth + 1,
    }
  })
  expect(size.overflow).toBeLessThanOrEqual(1)
  expect(size.inside).toBe(true)
  expect(size.width).toBeGreaterThan(150)
  expect(Math.abs(size.height - (size.width * 900) / 1440)).toBeLessThanOrEqual(1)
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(
    results.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
  ).toEqual([])
}

async function save(page: Page, sample = false) {
  const card = page.locator('.duel-card')
  const painted = await preview(page).getAttribute('data-painted')
  expect(painted).toContain(sample ? 'SAMPLE DATA' : 'SELF-REPORTED')
  expect(painted).not.toMatch(sample ? /SELF-REPORTED/ : /SAMPLE DATA/)
  expect(painted).not.toMatch(/PRIVATE_|https?:\/\//)
  const data = await preview(page).evaluate(
    (el: HTMLCanvasElement) => el.toDataURL('image/png').split(',')[1],
  )
  const pending = page.waitForEvent('download')
  await button(card, sample ? 'Save sample card' : 'Save comparison PNG').click()
  const download = await pending
  expect(download.suggestedFilename()).toBe(
    sample ? 'renderslip-comparison-sample.png' : 'renderslip-comparison.png',
  )
  const bytes = await readFile(await download.path())
  expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a')
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1440, 900])
  expect(bytes.equals(Buffer.from(data, 'base64'))).toBe(true)
  return bytes
}

test('sample comparison PNG mirrors the desktop and 320px viewer preview with its sample disclosure', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/?lang=en#groups')
  await expect(page.locator('.viewer')).toHaveClass(/light/)
  await expect(preview(page)).toHaveAttribute('data-painted', /SAMPLE DATA/)
  await expect(button(page.locator('.duel-card'), 'Save comparison PNG')).toHaveCount(0)
  await audit(page)
  await save(page, true)
  await page.setViewportSize({ width: 320, height: 780 })
  await button(page, 'Dark theme').click()
  await expect(page.locator('.viewer')).toHaveClass(/dark/)
  await audit(page)
  await save(page, true)
})

test('a late PNG callback cannot publish old hardware or replace the current comparison', async ({
  page,
}) => {
  await page.goto('/?lang=en#groups')
  await button(page, 'Compare two session files').click()
  await page.locator('.file-panel .import input[type=file]').setInputFiles(pair)
  const card = page.locator('.file-history .duel-card')
  const canvas = preview(page)
  const mask = page
    .locator('.duel-actions')
    .getByRole('checkbox', { name: 'Hide device and memory', exact: true })
  await expect(card.getByRole('status')).toHaveText('Device details included. No links or QR codes.')
  await expect(canvas).toHaveAttribute('data-painted', /RTX 4060.*RAM 32 GB/)
  await expect(canvas).toHaveAttribute('data-painted', /\nA\n20 s\n3 runs +\/ +10–30 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /\nB\n50 s\n2 runs +\/ +40–60 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /\+30 s \(\+150%\)/)
  const baseline = await save(page)
  await button(page.locator('.duel'), 'Swap groups').click()
  await expect(canvas).toHaveAttribute('data-painted', /\nA\n50 s\n2 runs +\/ +40–60 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /\nB\n20 s\n3 runs +\/ +10–30 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /−30 s \(−60%\)/)
  const swapped = await save(page)
  expect(swapped.equals(baseline)).toBe(false)

  // Snapshot synchronously before the one-second stalled-encoder fallback.
  // Deliver these original PNG bytes only once the UI has changed.
  const downloads: string[] = []
  page.on('download', (d) => downloads.push(d.suggestedFilename()))
  async function hold() {
    await canvas.evaluate((el: HTMLCanvasElement) => {
      const encode = el.toBlob.bind(el)
      delete el.dataset.pending
      el.toBlob = (done) => {
        el.toBlob = encode
        const data = atob(el.toDataURL('image/png').split(',')[1])
        const bytes = Uint8Array.from(data, (c) => c.charCodeAt(0))
        const blob = new Blob([bytes], { type: 'image/png' })
        window.addEventListener('release-encode', () => done(blob), { once: true })
        el.dataset.pending = 'yes'
      }
    })
    await button(card, 'Save comparison PNG').click()
    await expect(canvas).toHaveAttribute('data-pending', 'yes')
  }
  async function release() {
    await page.evaluate(() => {
      window.dispatchEvent(new Event('release-encode'))
      return new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    })
    await expect(card.getByRole('status')).toHaveText(
      'Hardware hidden in both the card and Markdown.',
    )
    const labels = await canvas.getAttribute('data-painted')
    expect(labels?.match(/Device hidden/g)).toHaveLength(2)
    expect(labels).not.toMatch(/RTX|4060|RAM|GB/)
  }
  await hold()
  await mask.check()
  await release()
  const hidden = await save(page)
  expect(hidden.equals(swapped)).toBe(false)
  expect(downloads).toEqual(['renderslip-comparison.png'])

  await button(page.locator('.group-sources'), 'Replace file 2').click()
  await hold()
  await page
    .locator('.group-sources .import input[type=file]')
    .setInputFiles(file(3, [100000, 80000]))
  await expect(canvas).toHaveAttribute('data-painted', /\nA\n20 s\n3 runs +\/ +10–30 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /\nB\n90 s\n2 runs +\/ +80–100 s\n/)
  await expect(canvas).toHaveAttribute('data-painted', /\+70 s \(\+350%\)/)
  await expect(mask).toBeChecked()
  await release()
  const replaced = await save(page)
  expect(replaced.equals(hidden)).toBe(false)
  expect(downloads).toEqual(['renderslip-comparison.png', 'renderslip-comparison.png'])
})

test('260px sidebar keeps the full comparison card accessible in both host themes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 260, height: 850 })
  await page.goto('/host?lang=en')
  await button(page, 'Open receipt or session').click()
  await page.locator('.import input[type=file]').setInputFiles(pair)
  await expect(page.locator('.panel')).toHaveClass(/dark/)
  await expect(preview(page)).toHaveAttribute('data-painted', /SELF-REPORTED/)
  await audit(page)
  await save(page)
  await page.evaluate(() => {
    document.body.style.backgroundColor = 'white'
  })
  await expect(page.locator('.panel')).toHaveClass(/light/)
  await page
    .locator('.duel-actions')
    .getByRole('checkbox', { name: 'Hide device and memory', exact: true })
    .check()
  await expect(preview(page)).toHaveAttribute('data-painted', /Device hidden/)
  await audit(page)
  await save(page)
})
