import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { AxeBuilder } from '@axe-core/playwright'
import { demoA } from '../src/format.ts'
import { groupHash } from '../src/seriesLink.ts'
import { writeJournal } from '../src/journal.ts'
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const example = [1, 2, 3].map((n) => ({ ...demoA, ms: n * 12000 }))
test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:\?.*)?$/, (r) =>
    r.fulfill({ path: 'dist/index.html', contentType: 'text/html; charset=utf-8' }),
  )
})

test('the timeline demo cannot issue real receipt links, even after pinning, comparing or filtering', async ({
  page,
}) => {
  await page.goto('/?lang=en')
  await button(page, 'History').click()
  expect(new URL(page.url()).hash).toBe('#session')
  const history = page.locator('.sample-timeline')
  await expect(history.locator('.strip-bar')).toHaveCount(14)
  await expect(history.locator('.strip-bar.sampled')).toHaveCount(10)
  for (const k of ['stopped', 'review', 'exported', 'cached'])
    await expect(history.locator('.strip-bar.' + k)).toHaveCount(1)
  await history.locator('.strip-bar.sampled').first().click()
  await expect(history.locator('.ticket')).toContainText('DEMO')
  await expect(history.getByRole('button', { name: 'Share', exact: true })).toHaveCount(0)
  await button(page, 'Use as A').click()
  await history.locator('.strip-bar.sampled').last().click()
  await button(page, 'Compare with A').click()
  await expect(history.locator('.comp')).toBeVisible()
  await expect(history.getByRole('button', { name: 'Share', exact: true })).toHaveCount(0)
  await button(page, 'All sample runs').click()
  await page.getByLabel('Filter runs').selectOption('sampled')
  await history.locator('.file-report summary').click()
  const next = page.waitForEvent('download')
  await button(page, 'Save sample report').click()
  const file = await next
  expect(file.suggestedFilename()).toBe('renderslip-example.html')
  const raw = await readFile(await file.path(), 'utf8')
  expect(raw).toContain('Sample data')
  expect(raw).not.toMatch(/Self-reported|#v1=|#g1=|<script/i)
  expect(new URL(page.url()).hash).toBe('#session')
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0])
})

test('the offline reader can switch views, read a group fragment and keep a local mask across export types', async ({
  page,
  context,
}) => {
  const traffic: string[] = []
  page.on('request', (r) => {
    if (/^https?:/.test(r.url())) traffic.push(r.url())
  })
  await context.setOffline(true)
  const path = pathToFileURL('release/RenderSlip-Viewer.html').toString()
  await page.goto(path + '?lang=en#session')
  await expect(page.locator('.strip-bar')).toHaveCount(14)
  await button(page, 'Groups').click()
  await expect(page.locator('.duel-card canvas')).toBeVisible()
  await button(page, 'History').click()
  await expect(page.locator('.strip-bar')).toHaveCount(14)
  const link = groupHash(example)
  expect(link).toBeTruthy()
  await page.goto(path + '?lang=en' + link)
  await expect(page.locator('.group-stats dd').first()).toHaveText('24 s')
  const history = page.locator('.file-history')
  await history.locator('.group-copy summary').click()
  await history.getByRole('checkbox', { name: 'Hide device and memory', exact: true }).check()
  await expect(history.locator('.share-series')).toHaveCount(0)
  await button(page, 'Runs').click()
  await history.locator('.file-report summary').click()
  await expect(history.getByLabel('Hide hardware in report')).toBeChecked()
  await button(page, 'Groups').click()
  await button(page, 'Choose file or link').click()
  await history.locator('input[type=file]').setInputFiles({
    name: 'other.json',
    mimeType: 'application/json',
    buffer: Buffer.from(writeJournal(example, false)),
  })
  await expect(history.locator('.duel')).toBeVisible()
  await expect(history.getByLabel('Hide device and memory')).toBeChecked()
  await expect(history.locator('.duel .manual')).not.toHaveValue(/4060|Laptop|RTX| GB/)
  await button(page, 'Repeats').click()
  await history.locator('.group-copy summary').click()
  await expect(history.locator('.share-series')).toHaveCount(0)
  await expect(history.getByLabel('Hide device and memory')).toBeChecked()
  expect(traffic).toEqual([])
})

test('narrow history in both languages stays readable and localized after an invalid paste', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto('/?lang=zh#session')
  await expect(page.locator('.run-strip')).toBeVisible()
  await button(page, '打开票根').click()
  await page.getByLabel('粘贴分享链接').fill('unrecognized')
  await page.locator('.paste button').click()
  await expect(page.locator('.import [role=alert]')).toContainText('不支持导入示例')
  await button(page, 'English').click()
  await expect(page.locator('.import [role=alert]')).toContainText('Examples cannot be imported')
  await button(page, 'Open receipt').click()
  for (const color of ['light', 'dark']) {
    await expect(page.locator('.viewer.' + color)).toBeVisible()
    await expect(page.locator('.run-strip')).toBeVisible()
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(1)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(
      results.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
    ).toEqual([])
    if (color === 'light') await button(page, 'Dark theme').click()
  }
})
