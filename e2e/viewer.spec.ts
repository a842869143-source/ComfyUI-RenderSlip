import { readFile } from 'node:fs/promises'
import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { demoA, demoB } from '../src/format.ts'
import { decodeURL, shareURL } from '../src/records.ts'
import { writeJournal } from '../src/journal.ts'

const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
const file = writeJournal(
  [17451, 20100, 13928, 11005].map((ms) => ({ ...demoA, ms })),
  false,
)
const read = (p: Page, raw = file) =>
  p.locator('.import input[type=file]').setInputFiles({
    name: 'PRIVATE_name.json',
    mimeType: 'application/json',
    buffer: Buffer.from(raw),
  })
async function fits(p: Page) {
  const diff = await p.evaluate(() =>
    [document.documentElement, document.querySelector('[data-renderslip]')]
      .filter(Boolean)
      .map((n) => n!.scrollWidth - n!.clientWidth),
  )
  expect(Math.max(...diff)).toBeLessThanOrEqual(1)
}
async function audit(p: Page) {
  const result = await new AxeBuilder({ page: p })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(
    result.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
  ).toEqual([])
}
test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (r) =>
    r.fulfill({
      path: new URL(r.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          window.lastCopied = text
        },
      },
    }),
  )
})

test('inspect sample runs by keyboard and touch, switch themes and keep sample measurements separate', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 800 })
  await page.goto('/?lang=en#repeats')
  const slider = page.getByRole('slider', { name: 'Inspect run time' })
  await expect(slider).toHaveAttribute('aria-valuetext', 'Run 5 of 5 · 261.92 s')
  await slider.press('Home')
  await expect(page.locator('.trend figcaption strong')).toHaveText('Run 1 of 5 · 268.4 s')
  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('2')
  await slider.click()
  await expect(slider).toHaveValue('3')
  const median = page.locator('.trend svg path').nth(1)
  expect(await median.evaluate((el) => getComputedStyle(el).strokeDasharray)).not.toEqual('none')
  await expect(page.locator('.group-copy')).toHaveCount(0)
  await button(page, 'Dark theme').click()
  await expect(page.locator('.viewer')).toHaveClass(/dark/)
  await fits(page)
  await audit(page)
  await button(page, 'First vs last').click()
  await expect(page.locator('.example-result')).toBeInViewport()
  await expect(page.locator('.comp .judgement')).toHaveClass(/match/)
  await button(page, 'Close').click()
  await button(page, '中文').click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(page).toHaveURL(/\?lang=zh#repeats$/)
  await expect(page.getByRole('slider')).toHaveAttribute('aria-valuetext', /次/)
  await button(page, '单次').click()
  await expect(page.locator('.print')).toBeVisible()
  await fits(page)
  await button(page, '浅色外观').click()
  await expect(page.locator('.viewer')).toHaveClass(/light/)
  await expect(page.locator('.install-tools')).toBeVisible()
  await button(page, '复制 Comfy CLI 命令').click()
  expect(await page.evaluate(() => window.lastCopied)).toBe('comfy node install renderslip')
  await button(page, '复制 git clone 命令').click()
  expect(await page.evaluate(() => window.lastCopied)).toMatch(
    /^git clone https:\/\/github\.com\/a842869143-source\/ComfyUI-RenderSlip\.git$/,
  )
})

test('a read-only session opens from a drop, supports pinning, redacts all sharing surfaces and never writes to the URL, network or storage', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/?lang=en#compare')
  await button(page, 'Open receipt').click()
  const initial = requests.length
  await read(page, 'x'.repeat(16400))
  await expect(page.getByRole('alert')).toContainText('too large')
  const transfer = await page.evaluateHandle((raw) => {
    const dt = new DataTransfer()
    dt.items.add(new File([raw], 'PRIVATE_name.json', { type: 'application/json' }))
    return dt
  }, file)
  await page.locator('.import').dispatchEvent('drop', { dataTransfer: transfer })
  await expect(page.locator('.file-history .runlist li')).toHaveCount(4)
  expect(new URL(page.url()).hash).toBe('')
  await fits(page)
  const search = page.getByRole('searchbox')
  await search.fill('Wan')
  await page.locator('.runlist button').first().click()
  await button(page, 'Use as A').click()
  await expect(search).toHaveValue('Wan')
  await expect(page.locator('.pin-tag')).toHaveCount(1)
  await page.locator('.runlist button').last().click()
  await button(page, 'Compare with A').click()
  await expect(page.locator('.comp .judgement')).toHaveClass(/match/)
  await button(page, 'Swap').click()
  await button(page, 'Share').click()
  await page.getByLabel('Hide device and memory').check()
  await expect(page.locator('.session-view')).not.toContainText(/RTX|PRIVATE_name|4060/)
  await button(page, 'Copy link').click()
  const value = await page.evaluate(() => window.lastCopied!)
  const disclosed = decodeURL(new URL(value).hash)!
  expect(disclosed.map((r) => [r.ms, r.device, r.vram, r.ram])).toEqual([
    [11005, 'hidden', 0, 0],
    [17451, 'hidden', 0, 0],
  ])
  await fits(page)
  await button(page, 'Back to details').click()
  await button(page, 'All file records').click()
  await expect(search).toHaveValue('Wan')
  await button(page, 'Repeats').click()
  await expect(page.locator('.group-stats dd').first()).toHaveText('15.6895 s')
  await page.locator('.group-copy summary').click()
  await expect(page.getByLabel('Hide device and memory')).toBeChecked()
  await button(page, 'Copy group report').click()
  const report = await page.evaluate(() => window.lastCopied!)
  expect(report).toContain('11.005 · 13.928 · 20.1 · 17.451')
  expect(report).not.toMatch(/4060|RTX|PRIVATE_name|https:|32 GB/)
  await fits(page)
  expect(new URL(page.url()).hash).toBe('')
  expect(requests.slice(initial)).toEqual([])
  expect(await page.evaluate(() => [sessionStorage.length, localStorage.length])).toEqual([0, 0])
  await button(page, 'Close file').click()
  await expect(page.locator('.file-history')).toHaveCount(0)
  await expect(page.locator('.switcher')).toBeVisible()
})
test('compare an incoming receipt against just one row in a session without publishing the file', async ({
  page,
}) => {
  const hash = new URL(shareURL([demoB], 'en')).hash
  await page.goto('/?lang=en' + hash)
  await button(page, 'Compare yours').click()
  await read(page)
  await expect(page.locator('.pick-run li')).toHaveCount(4)
  await page.locator('.pick-run button').nth(2).click()
  await expect(page.locator('.bars strong')).toHaveCount(2)
  expect(new URL(page.url()).hash).toBe('')
  await button(page, 'Copy link').click()
  const link = await page.evaluate(() => window.lastCopied!)
  const imported = decodeURL(new URL(link).hash)!
  expect(imported.map((r) => r.ms)).toEqual([demoB.ms, 13928])
  await page.reload()
  await expect(page.locator('.switcher')).toBeVisible()
})

test('full session stays readable at 260px and in both viewer themes, including charts and hidden fields', async ({
  page,
}) => {
  await page.setViewportSize({ width: 260, height: 880 })
  await page.goto('/host?lang=en')
  await button(page, 'Open receipt or session').click()
  await read(page)
  await expect(page.locator('.file-history')).toBeVisible()
  await fits(page)
  await audit(page)
  await button(page, 'Repeats').click()
  await page.locator('.group-copy summary').click()
  await fits(page)
  await audit(page)
  await page.setViewportSize({ width: 1150, height: 870 })
  await page.goto('/?lang=en#demo')
  await button(page, 'Open receipt').click()
  await read(page)
  await audit(page)
  await button(page, 'Dark theme').click()
  await button(page, 'Repeats').click()
  await page.locator('.group-copy summary').click()
  await audit(page)
})

test('repeat PNG matches the preview, honors redaction and cancels an obsolete encode', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const c = CanvasRenderingContext2D.prototype
    const original = c.fillText
    const map = new WeakMap<HTMLCanvasElement, string[]>()
    c.fillText = function (
      this: CanvasRenderingContext2D,
      text: string,
      x: number,
      y: number,
      w?: number,
    ) {
      const canvas = this.canvas
      if (canvas.classList.contains('print')) {
        const lines = text === 'RenderSlip' ? [] : map.get(canvas) || []
        lines.push(text)
        map.set(canvas, lines)
        canvas.dataset.painted = JSON.stringify(lines)
      }
      original.call(this, text, x, y, w)
    }
    const blob = HTMLCanvasElement.prototype.toBlob
    HTMLCanvasElement.prototype.toBlob = function (cb, ...args) {
      if (!this.hasAttribute('data-delay-test')) return blob.call(this, cb, ...args)
      const el = this
      el.setAttribute('data-pending-test', '1')
      el.addEventListener(
        'release-test',
        () => {
          cb(new Blob(['outdated']))
          el.removeAttribute('data-pending-test')
        },
        { once: true },
      )
    }
  })
  await page.goto('/?lang=en#repeats')
  const example = page.locator('.guide .print')
  await expect(example).toHaveAttribute('data-painted', /SAMPLE DATA/)
  const png = page.waitForEvent('download')
  await button(page, 'Save sample PNG').click()
  expect((await png).suggestedFilename()).toBe('renderslip-repeats-sample.png')
  await button(page, 'Open receipt').click()
  await read(page)
  await button(page, 'Repeats').click()
  await page.locator('.group-copy summary').click()
  const canvas = page.locator('.group-preview canvas')
  await expect(canvas).toHaveAttribute('data-painted', /RTX 4060/)
  const downloads: string[] = []
  page.on('download', (d) => {
    downloads.push(d.suggestedFilename())
  })
  await canvas.evaluate((el) => el.setAttribute('data-delay-test', '1'))
  await button(page, 'Save PNG').click()
  await expect(canvas).toHaveAttribute('data-pending-test', '1')
  await page.getByLabel('Hide device and memory').check()
  await expect(canvas).toHaveAttribute('data-painted', /Device hidden/)
  expect(await canvas.getAttribute('data-painted')).not.toMatch(/RTX|4060|GB|PRIVATE/)
  expect(await canvas.getAttribute('data-painted')).toContain('15.6895 s')
  await canvas.evaluate((el) => {
    el.removeAttribute('data-delay-test')
    el.dispatchEvent(new Event('release-test'))
  })
  const preview = await canvas.evaluate((el) => (el as HTMLCanvasElement).toDataURL().split(',')[1])
  const pending = page.waitForEvent('download')
  await button(page, 'Save PNG').click()
  const d = await pending
  expect((await readFile(await d.path())).toString('base64') === preview).toBe(true)
  expect(downloads).toEqual(['renderslip-repeats.png'])
})
test('ungrouped receipts identify the missing evidence and open the exact record', async ({
  page,
}) => {
  await page.goto('/?lang=en#repeats')
  await button(page, 'Open receipt').click()
  await read(
    page,
    writeJournal(
      [
        { ...demoA, ms: 32000, device: 'hidden' },
        { ...demoA, ms: 22000, steps: 0, duration: 0 },
        { ...demoA, ms: 19000 },
      ],
      false,
    ),
  )
  await button(page, 'Repeats').click()
  await expect(page.locator('.unmatched button')).toHaveCount(3)
  await expect(page.locator('.unmatched')).toContainText('device hidden')
  await expect(page.locator('.unmatched')).toContainText('No second run')
  await page.locator('.unmatched button').filter({ hasText: 'steps, video length' }).click()
  await expect(page.locator('.digits')).toHaveText('22.00s')
  await expect(page.locator('.file-history')).toHaveCount(0)
  await button(page, 'All file records').click()
  await expect(page.locator('.unmatched button')).toHaveCount(3)
})
