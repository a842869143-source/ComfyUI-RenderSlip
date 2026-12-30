import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { readFile } from 'node:fs/promises'
import jsQR from 'jsqr'
import { demoA, demoB } from '../src/format.ts'
import { decodeURL, shareURL, receiptJSON, project } from '../src/records.ts'

declare global {
  interface Window {
    fixture: { run: (options?: Record<string, unknown>) => void; api: { paths: string[] } }
    reopen: () => void
    lastCopied?: string
  }
}
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const run = async (page: Page, options: Record<string, unknown> = {}) => {
  await page.evaluate((opts) => window.fixture.run(opts), options)
}
async function host(page: Page, lang = 'en') {
  await page.goto('/host?lang=' + lang)
  await expect(page.locator('[data-renderslip]')).toBeVisible()
}
async function fits(page: Page) {
  const sizes = await page.evaluate(() =>
    [document.documentElement, document.querySelector<HTMLElement>('[data-renderslip]')]
      .filter((x): x is HTMLElement => !!x)
      .map((n) => n.scrollWidth - n.clientWidth),
  )
  expect(Math.max(...sizes)).toBeLessThanOrEqual(1)
}
const noLeaks = /PRIVATE|secret-|sensitive-|77336778|\.mp4|\.safetensors|\.png|example-\d+/i
async function qr(page: Page, download?: Buffer) {
  const payload = await page
    .locator('canvas.print')
    .evaluate(async (el: HTMLCanvasElement, source) => {
      const ctx = el.getContext('2d')!
      if (source) {
        const im = new Image()
        im.src = 'data:image/png;base64,' + source
        await im.decode()
        const copy = document.createElement('canvas')
        copy.width = im.naturalWidth
        copy.height = im.naturalHeight
        copy.getContext('2d')!.drawImage(im, 0, 0)
        if (copy.width !== 1440 || copy.height !== 810 || copy.toDataURL() !== el.toDataURL())
          throw Error('Download differs from preview')
      }
      const r = ctx.getImageData(1106, 435, 330, 310).data
      let raw = ''
      for (let i = 0; i < r.length; i += 8192) raw += String.fromCharCode(...r.subarray(i, i + 8192))
      return btoa(raw)
    }, download?.toString('base64'))
  const decoded = jsQR(new Uint8ClampedArray(Buffer.from(payload, 'base64')), 330, 310)
  expect(decoded).not.toBeNull()
  return decoded!.data
}
test.beforeEach(async ({ page }) => {
  // Serve the exact built HTML to the test browser. OS-provided HTTP filters may
  // otherwise inject unrelated scripts into localhost documents.
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (route) => {
    const isPanel = new URL(route.request().url()).pathname === '/host'
    return route.fulfill({
      path: isPanel ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    })
  })
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (t: string) => {
          window.lastCopied = t
        },
      },
    }),
  )
})
test('ships one auto-loaded web extension, no background uploads, pause, cache and local delete', async ({
  page,
}) => {
  const network: string[] = []
  page.on('request', (r) => network.push(r.url()))
  await host(page)
  await expect(page.getByText('Ready to record')).toBeVisible()
  const initial = network.length
  await button(page, 'Pause capture').click()
  await run(page)
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([])
  await button(page, 'Resume capture').first().click()
  await run(page, { cached: ['4'] })
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'cached')
  await expect(button(page, 'Share')).toHaveCount(0)
  await run(page)
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
  await expect(page.locator('.factor strong')).toContainText('53s')
  expect(network.slice(initial)).toEqual([])
  expect(await page.evaluate(() => window.fixture.api.paths)).toEqual([
    '/system_stats',
    '/history/example-2',
    '/system_stats',
    '/history/example-3',
  ])
  const raw = await page.evaluate(() => JSON.stringify(sessionStorage))
  expect(raw).not.toMatch(noLeaks)
  await page.evaluate(() => window.reopen())
  await expect(page.locator('.runlist li')).toHaveCount(2)
  await button(page, 'Remove selected').click()
  await button(page, 'Confirm removal').click()
  await expect(page.locator('.runlist li')).toHaveCount(1)
  await page.reload()
  await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'cached')
  await button(page, 'Settings').click()
  await button(page, 'Clear receipts').click()
  await button(page, 'Clear all').click()
  await button(page, 'Back').click()
  await expect(page.getByText('Ready to record')).toBeVisible()
})
test('demo is isolated and bilingual, with separate sample URLs', async ({ page }) => {
  await host(page, 'zh')
  await button(page, '体验示例与对比').click()
  await expect(page.getByText('演示数据')).toBeVisible()
  await button(page, '对比').click()
  await expect(page.locator('.delta')).toHaveText('B 少用 1 分 27 秒')
  await button(page, '分享对比').click()
  await expect(button(page, 'JSON')).toHaveCount(0)
  await expect.poll(() => qr(page)).toMatch(/\?lang=zh#compare$/)
  await button(page, 'Switch to English').click()
  await button(page, 'Exit sample').click()
  await expect(page.getByText('Ready to record')).toBeVisible()
  expect(
    await page.evaluate(() => JSON.parse(sessionStorage.getItem('renderslip.session.v1')!).rows),
  ).toEqual([])
})
test('review a video, check handoff, hide hardware in every format and decode the saved PNG', async ({
  page,
}) => {
  await host(page)
  await run(page)
  await button(page, 'Check output').click()
  await page.getByLabel('Length (s)').fill('4.5')
  await page.getByRole('checkbox').check()
  await button(page, 'Save to this tab').click()
  await button(page, 'Share').click()
  await expect(page.getByRole('link', { name: 'Open in RenderSlip' })).toHaveAttribute(
    'href',
    /renderslip\/\?lang=en#s1=4060l~/,
  )
  const direct = await qr(page)
  expect(decodeURL(new URL(direct).hash)?.[0]).toMatchObject({
    confirmed: true,
    duration: 4.5,
    origin: 'edited',
    fps: 0,
    frames: 0,
  })
  await page.getByLabel('Hide device and memory').check()
  await expect(page.getByRole('link', { name: 'Open in RenderSlip' })).toHaveCount(0)
  await button(page, 'Copy link').click()
  const link = await page.evaluate(() => window.lastCopied!)
  expect(link).not.toMatch(/4060l|RTX/)
  const data = decodeURL(new URL(link).hash)
  expect(data?.[0]).toMatchObject({ device: 'hidden', ram: 0, vram: 0, confirmed: true })
  const save = page.waitForEvent('download')
  await button(page, 'Save PNG').click()
  const file = await save
  const png = await readFile(await file.path())
  expect(await qr(page, png)).toEqual(link)
  await page.locator('.share-more summary').click()
  await button(page, 'Copy text').click()
  expect(await page.evaluate(() => window.lastCopied)).not.toMatch(/4060|32 GB|8 GB/)
  const json = page.waitForEvent('download')
  await button(page, 'JSON').click()
  const jsonText = await readFile(await (await json).path(), 'utf8')
  expect(jsonText).not.toMatch(noLeaks)
  expect(JSON.parse(jsonText).runs).toEqual(data)
})
test('pair selection, reversal and a new arrival do not replace the open pair', async ({ page }) => {
  await host(page)
  await run(page)
  await run(page, { ms: 181350, steps: 12 })
  await expect(page.locator('.runlist li')).toHaveCount(2)
  await button(page, 'Compare').click()
  await page.locator('.runlist button').first().click()
  await expect(page.locator('.delta')).toHaveText('B took 1m 27s less')
  await button(page, 'Swap').click()
  await expect(page.locator('.delta')).toHaveText('B took 1m 27s more')
  await button(page, 'Share pair').click()
  const url = await qr(page)
  const rows = decodeURL(new URL(url).hash)
  expect(rows?.map((r) => r.steps)).toEqual([12, 20])
  await run(page, { ms: 93000, steps: 8 })
  await expect(page.locator('.share')).toBeVisible()
  expect(await qr(page)).toEqual(url)
  await button(page, 'Back').click()
  await button(page, 'Back').click()
  await button(page, 'Back to latest').click()
  await expect(page.locator('.digits')).toHaveText('01:33')
})
test('compare a received link locally, reject arbitrary URLs and never append imported records to history', async ({
  page,
}) => {
  await host(page)
  await run(page)
  const hits: string[] = []
  page.on('request', (r) => hits.push(r.url()))
  await button(page, 'Compare').click()
  await page.getByLabel('Paste receipt link').fill('https://example.invalid/danger')
  await button(page, 'Open').click()
  await expect(page.getByRole('alert')).toContainText('receipt link')
  await page.getByLabel('Paste receipt link').fill(shareURL([demoB], 'zh'))
  await button(page, 'Open').click()
  await expect(page.locator('.delta')).toHaveText('B took 1m 27s more')
  expect(hits).toEqual([])
  await button(page, 'Back').click()
  await expect(page.locator('.runlist li')).toHaveCount(1)
})
test('public viewer accepts a local file, compares and shares without contacting third parties', async ({
  page,
}) => {
  const external: string[] = []
  page.on('request', (req) => {
    if (!req.url().startsWith('http://127.0.0.1:48767/')) external.push(new URL(req.url()).origin)
  })
  await page.goto('/?lang=en' + new URL(shareURL([demoA], 'en')).hash)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ComfyUI run receipt')
  await button(page, 'Compare yours').click()
  await page.locator('input[type=file]').setInputFiles({
    name: 'local.json',
    mimeType: 'application/json',
    buffer: Buffer.from(receiptJSON([demoB])),
  })
  await expect(page.locator('.delta')).toHaveText('B took 1m 27s less')
  expect(page.url()).not.toContain('#v1=')
  expect(await qr(page)).toEqual(shareURL([demoA, demoB], 'en'))
  await button(page, 'Swap A and B').click()
  await page.getByLabel('Hide device and memory').check()
  expect(await qr(page)).not.toMatch(/4060l/)
  await expect(page.locator('.viewer')).not.toContainText('RTX')
  await expect(page.getByRole('link', { name: 'Install for ComfyUI' })).toHaveAttribute(
    'href',
    project + '#install',
  )
  await button(page, 'Copy git clone command').click()
  expect(await page.evaluate(() => window.lastCopied)).toEqual('git clone ' + project + '.git')
  expect(external).toEqual([])
  await page.goto('/?lang=zh#v1=broken')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('票根链接无效')
  await expect(page.locator('canvas')).toHaveCount(0)
})
test('no overflow in light or dark narrow panels or on phone-sized viewers', async ({ page }) => {
  for (const width of [260, 320, 390, 460]) {
    await page.setViewportSize({ width, height: 740 })
    await host(page, width === 320 ? 'zh' : 'en')
    await page.locator('aside').evaluate(
      (el, light) => {
        el.style.width = '100%'
        document.body.style.backgroundColor = light ? 'white' : '#1b1d1f'
      },
      width % 3 === 2,
    )
    await run(page, { ms: 12586000 })
    await expect(page.locator('.ticket')).toHaveAttribute('data-status', 'sampled')
    await fits(page)
    await page.locator('.home-actions button').first().click()
    await expect(page.locator('.share')).toBeVisible()
    await fits(page)
    await page.evaluate(() => sessionStorage.clear())
  }
  for (const width of [320, 390, 700, 960, 1280, 1600]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/?lang=' + (width === 390 ? 'zh' : 'en') + '#compare')
    await expect(page.locator('.viewer .comp')).toBeVisible()
    await fits(page)
  }
})
test('accessibility smoke test on a real shadow root, share controls and viewer', async ({
  page,
}) => {
  await host(page)
  await run(page)
  await expect(page.locator('.digits')).toBeVisible()
  const audit = async () => {
    const report = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(
      report.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
    ).toEqual([])
  }
  await audit()
  await button(page, 'Share').click()
  await audit()
  await page.goto('/?lang=en#compare')
  await expect(page.locator('.viewer .comp')).toBeVisible()
  await audit()
})
test('CSV export freezes the preview, redacts hardware and excludes new arrivals', async ({
  page,
}) => {
  await host(page)
  await run(page)
  await run(page, { ms: 110, steps: 7, cached: ['4'] })
  await expect(page.locator('.runlist li')).toHaveCount(2)
  await button(page, 'Export CSV / JSON').click()
  await run(page, { ms: 78923, steps: 8 })
  await page.getByLabel('Hide device and memory').check()
  const exported = page.waitForEvent('download')
  await button(page, 'Save CSV · 2').click()
  const csv = await readFile(await (await exported).path(), 'utf8')
  expect(csv.trim().split('\r\n')).toHaveLength(3)
  expect(csv).not.toMatch(/78923|RTX|4060/)
  expect(csv).not.toMatch(noLeaks)
  await page.getByLabel('Only checked sampling runs').check()
  await expect(button(page, 'Save CSV · 0')).toBeDisabled()
  await button(page, 'Back').click()
  await expect(page.locator('.runlist li')).toHaveCount(3)
})
test('older and unknown Wan versions stay local to this format after author review', async ({
  page,
}) => {
  await host(page)
  await run(page)
  await button(page, 'Check output').click()
  await expect(page.getByLabel('Model family')).toHaveValue('wan22')
  await page.getByLabel('Model family').selectOption('wan21')
  await page.getByRole('checkbox').check()
  await button(page, 'Save to this tab').click()
  await button(page, 'Share').click()
  await expect(page.getByRole('link', { name: 'Open in RenderSlip' })).toHaveCount(0)
  const link = await qr(page)
  expect(decodeURL(new URL(link).hash)?.[0].family).toBe('wan21')
  await page.goto('/?lang=en' + new URL(link).hash)
  await expect(page.getByRole('link', { name: 'Open in RenderSlip' })).toHaveCount(0)
  await expect(page.locator('.readout')).toContainText('Wan 2.1')
  await page.goto('/?lang=en' + new URL(shareURL([{ ...demoA, confirmed: true }], 'en')).hash)
  await expect(page.locator('.readout')).toContainText('Wan')
  await expect(page.getByRole('link', { name: 'Open in RenderSlip' })).toHaveCount(0)
})
