import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { test, expect } from '@playwright/test'
import { demoA } from '../src/format.ts'
import { writeJournal } from '../src/journal.ts'

const name = 'RenderSlip-Viewer.html'
const file = 'release/' + name
const digest = (value: string) => createHash('sha256').update(value)

test('standalone viewer pins the exact site script and licenses without allowing other scripts', async () => {
  const read = async (path: string) => (await readFile(path, 'utf8')).replaceAll('\r\n', '\n')
  const html = await read(file)
  const js = await read('dist/viewer.js')
  expect(html).toContain('<script type="module">' + js + '</script>')
  expect(html).toContain('<style>' + (await read('dist/viewer.css')) + '</style>')
  expect(html).toContain("script-src 'sha256-" + digest(js).digest('base64') + "';")
  expect(html).toContain("connect-src 'none'")
  expect(html).not.toMatch(/<script[^>]+src=|<link[^>]+stylesheet/i)
  for (const doc of ['LICENSE', 'NOTICE']) expect(html).toContain(await read(doc))
  expect(await read(file + '.sha256')).toBe(digest(html).digest('hex') + '  ' + name + '\n')
})

test('a disconnected file viewer imports a session, switches language and saves a masked chart', async ({
  page,
  context,
}) => {
  const errors: string[] = []
  const requests: string[] = []
  page.on('pageerror', (e) => errors.push(e.name))
  page.on('request', (req) => {
    if (/^https?:/.test(req.url())) requests.push(req.url())
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await context.setOffline(true)
  await page.goto(pathToFileURL(file).href)
  const button = (label: string) => page.getByRole('button', { name: label, exact: true })
  await button('中文').click()
  await button('复测').click()
  await expect(page.locator('.trend')).toBeVisible()
  await page.locator('.open').click()
  await page.locator('.import input[type=file]').setInputFiles({
    name: 'PRIVATE_session.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      writeJournal(
        [40100, 30000, 12000].map((ms) => ({ ...demoA, ms })),
        false,
      ),
    ),
  })
  await expect(page.locator('.file-history .runlist li')).toHaveCount(3)
  await button('English').click()
  await button('Repeats').click()
  await expect(page.locator('.group-stats dd')).toHaveText(['30 s', '12 s', '40.1 s'])
  await page.locator('.group-copy summary').click()
  await page.getByLabel('Hide device and memory').check()
  const pending = page.waitForEvent('download')
  await button('Save PNG').click()
  const download = await pending
  const bytes = await readFile(await download.path())
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1440, 810])
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(1)
  expect(new URL(page.url()).hash).toBe('')
  expect(page.url()).not.toContain('PRIVATE')
  expect(await page.evaluate(() => sessionStorage.length + localStorage.length)).toBe(0)
  expect(errors).toEqual([])
  expect(requests).toEqual([])
})
