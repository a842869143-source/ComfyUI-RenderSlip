import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import jsQR from 'jsqr'
import { demoA, demoB } from '../src/format.ts'
import { decodeURL, redact, shareURL } from '../src/records.ts'

declare global {
  interface Window {
    receiptTest: {
      text: string
      image?: Blob
      mode: 'allow' | 'deny' | 'hold'
      release?: () => void
      downloads: number
      imageFinished: boolean
    }
  }
}

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const sensitive = /4060|4090|RTX|Laptop|8 GB|32 GB|64 GB|private|secret-|77336778|\.mp4/i

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (route) =>
    route.fulfill({
      path: new URL(route.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
  await page.addInitScript(() => {
    const state: Window['receiptTest'] = {
      text: '',
      mode: 'allow',
      downloads: 0,
      imageFinished: false,
    }
    window.receiptTest = state
    // Mock only the system boundary. The app still encodes the real canvas and
    // the browser resolves the native ClipboardItem's PNG promise.
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(value: string) {
          if (state.mode === 'hold') {
            await new Promise<void>((_, reject) => {
              state.release = () => reject(new DOMException('Denied', 'NotAllowedError'))
            })
          }
          if (state.mode === 'deny') throw new DOMException('Denied', 'NotAllowedError')
          state.text = value
        },
        async write(items: ClipboardItem[]) {
          try {
            if (state.mode === 'deny') throw new DOMException('Denied', 'NotAllowedError')
            if (items.length !== 1 || !(items[0] instanceof ClipboardItem)) throw Error('Bad item')
            state.image = await items[0].getType('image/png')
          } finally {
            state.imageFinished = true
          }
        },
      },
    })
    document.addEventListener(
      'click',
      (event) => {
        if (event.target instanceof HTMLAnchorElement && event.target.download) {
          event.preventDefault()
          state.downloads++
        }
      },
      true,
    )
  })
})

async function shareRun(page: Page) {
  await page.goto('/host?lang=en')
  await expect(page.locator('[data-renderslip]')).toBeVisible()
  await page.evaluate(() => window.fixture.run())
  await button(page, 'Share').click()
  await expect(page.locator('canvas.print')).toBeVisible()
}

async function qr(page: Page, copied = false) {
  const pixels = await page
    .locator('canvas.print')
    .evaluate(async (preview: HTMLCanvasElement, copy) => {
      let canvas = preview
      if (copy) {
        const blob = window.receiptTest.image
        if (blob?.type !== 'image/png' || !blob.size) throw Error('Missing image on clipboard')
        const bitmap = await createImageBitmap(blob)
        canvas = document.createElement('canvas')
        canvas.width = bitmap.width
        canvas.height = bitmap.height
        canvas.getContext('2d')!.drawImage(bitmap, 0, 0)
        bitmap.close()
        if (canvas.toDataURL() !== preview.toDataURL())
          throw Error('Copied image differs from preview')
      }
      const bytes = canvas.getContext('2d')!.getImageData(1106, 435, 330, 310).data
      let raw = ''
      for (let i = 0; i < bytes.length; i += 8192)
        raw += String.fromCharCode(...bytes.subarray(i, i + 8192))
      return btoa(raw)
    }, copied)
  const decoded = jsQR(new Uint8ClampedArray(Buffer.from(pixels, 'base64')), 330, 310)
  expect(decoded).not.toBeNull()
  return decoded!.data
}

test('the Markdown link, copied PNG and preview all carry the same redacted receipt', async ({
  page,
}) => {
  await shareRun(page)
  await page.getByLabel('Hide device and memory').check()
  await button(page, 'Copy Markdown').click()
  const text = await page.evaluate(() => window.receiptTest.text)
  const link = await qr(page)
  expect(text).toContain('| Field | Value |')
  expect(text).toContain('](' + link + ')')
  expect(text).not.toMatch(sensitive)
  expect(decodeURL(new URL(link).hash)?.[0]).toMatchObject({ device: 'hidden', ram: 0, vram: 0 })
  await button(page, 'Copy image').click()
  await expect(page.locator('.share-tools .announce')).toHaveText('Image copied')
  expect(await qr(page, true)).toBe(link)
  expect(await page.evaluate(() => window.receiptTest.downloads)).toBe(0)
})

test('denied image clipboard suggests saving and never silently downloads', async ({ page }) => {
  await shareRun(page)
  await page.evaluate(() => {
    window.receiptTest.mode = 'deny'
  })
  await button(page, 'Copy image').click()
  await expect(page.locator('.share-tools .announce')).toContainText('Save PNG')
  expect(await page.evaluate(() => window.receiptTest.downloads)).toBe(0)
  await button(page, 'Save PNG').click()
  await expect.poll(() => page.evaluate(() => window.receiptTest.downloads)).toBe(1)
})

async function hideThenRelease(page: Page) {
  await page.waitForFunction(() => !!window.receiptTest.release)
  await page.getByLabel('Hide device and memory').check()
  expect(await qr(page)).not.toMatch(sensitive)
  await page.evaluate(async () => {
    window.receiptTest.release!()
    // Let the original promise settle and Preact commit any pending state.
    await new Promise<void>((done) =>
      requestAnimationFrame(() => requestAnimationFrame(() => done())),
    )
  })
}

test('a stale text fallback cannot restore hardware after redaction', async ({ page }) => {
  await shareRun(page)
  await page.evaluate(() => {
    window.receiptTest.mode = 'hold'
  })
  await button(page, 'Copy Markdown').click()
  await hideThenRelease(page)
  await expect(page.locator('.share .manual')).toHaveCount(0)
  await page.evaluate(() => {
    window.receiptTest.mode = 'deny'
  })
  await button(page, 'Copy Markdown').click()
  const fallback = page.getByLabel('Copy manually')
  await expect(fallback).toBeVisible()
  expect(await fallback.inputValue()).not.toMatch(sensitive)
  expect(await fallback.inputValue()).toContain('](' + (await qr(page)) + ')')
})

for (const action of ['Save PNG', 'Copy image']) {
  test(action + ' drops pixels encoded before the privacy change', async ({ page }) => {
    await shareRun(page)
    await page.locator('canvas.print').evaluate((canvas: HTMLCanvasElement) => {
      // Hold delivery deterministically. Do not wait for an idle browser frame
      // before changing privacy, which is the condition under test.
      canvas.toBlob = (done) => {
        const bytes = atob(canvas.toDataURL().split(',')[1])
        const png = new Blob([Uint8Array.from(bytes, (c) => c.charCodeAt(0))], { type: 'image/png' })
        window.receiptTest.release = () => done(png)
      }
    })
    await button(page, action).click()
    await hideThenRelease(page)
    if (action === 'Copy image') await page.waitForFunction(() => window.receiptTest.imageFinished)
    expect(await page.evaluate(() => !!window.receiptTest.image)).toBe(false)
    expect(await page.evaluate(() => window.receiptTest.downloads)).toBe(0)
    await expect(page.locator('.share-tools .announce')).toBeEmpty()
  })
}

test('real A/B links preserve the visible order and redaction across reloads', async ({ page }) => {
  const a = { ...demoA, device: '4060l', ram: 32, vram: 8 }
  const b = { ...demoB, device: '4090', ram: 64, vram: 24 }
  await page.goto('/?lang=en' + new URL(shareURL([a, b], 'en')).hash)
  await button(page, 'Swap A and B').click()
  const flipped = shareURL([b, a], 'en')
  await expect.poll(() => new URL(page.url()).hash).toBe(new URL(flipped).hash)
  await page.reload()
  expect(await qr(page)).toBe(flipped)
  await page.getByLabel('Hide device and memory').check()
  const hidden = shareURL([redact(b, true), redact(a, true)], 'en')
  await expect.poll(() => new URL(page.url()).hash).toBe(new URL(hidden).hash)
  expect(page.url()).not.toMatch(sensitive)
  await page.reload()
  expect(await qr(page)).toBe(hidden)
  await button(page, 'Copy Markdown').click()
  const text = await page.evaluate(() => window.receiptTest.text)
  expect(text).toContain('| Field | A | B |')
  expect(text).toContain('](' + hidden + ')')
  expect(text).not.toMatch(sensitive)
})
test('a stalled PNG callback still produces one current export and ignores late completion', async ({
  page,
}) => {
  await shareRun(page)
  await page.getByLabel('Hide device and memory').check()
  const link = await qr(page)
  await page.locator('canvas.print').evaluate((el: HTMLCanvasElement) => {
    el.toBlob = (done) => {
      window.receiptTest.release = () => done(new Blob(['late']))
    }
  })
  await button(page, 'Copy image').click()
  await expect(page.locator('.share-tools .announce')).toHaveText('Image copied')
  await page.evaluate(() => window.receiptTest.release!())
  expect(await qr(page, true)).toBe(link)
  await button(page, 'Save PNG').click()
  await expect.poll(() => page.evaluate(() => window.receiptTest.downloads)).toBe(1)
  await page.evaluate(() => window.receiptTest.release!())
  expect(await page.evaluate(() => window.receiptTest.downloads)).toBe(1)
})
