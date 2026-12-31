import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { AxeBuilder } from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { demoA } from '../src/format.ts'
import { writeJournal } from '../src/journal.ts'
import { blank, type Slip } from '../src/records.ts'

// Newest first. A speed sort rearranges the list, never the strip or report.
const rows: Slip[] = [
  { ...demoA, ms: 27001 },
  { ...blank, family: 'wan', status: 'oom', ms: 7123 },
  { ...blank, family: 'wan', status: 'cached' },
  { ...demoA, ms: 9000 },
  { ...blank, family: 'wan', status: 'exported', kind: 'image', files: 4, ms: 5300 },
  { ...blank, family: 'sdxl', status: 'review', ms: 500 },
  { ...demoA, ms: 18002 },
]
const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const hardware = /RTX|4060|Laptop|\bRAM\b|\d+ GB|PRIVATE_name|#g1=/

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:\?.*)?$/, (r) =>
    r.fulfill({ path: 'dist/index.html', contentType: 'text/html; charset=utf-8' }),
  )
  await page.goto('/?lang=en#demo')
  await button(page, 'Open receipt').click()
  await page.locator('.import input[type=file]').setInputFiles({
    name: 'PRIVATE_name.json',
    mimeType: 'application/json',
    buffer: Buffer.from(writeJournal(rows, false)),
  })
  await expect(page.locator('.file-history .runlist li')).toHaveCount(rows.length)
})

async function reportMask(page: Page) {
  const report = page.locator('.file-report')
  await expect(report).toBeVisible()
  if ((await report.getAttribute('open')) === null) await report.locator('summary').click()
  return report.getByRole('checkbox', { name: 'Hide hardware in report' })
}

test('timeline has one tab stop, follows the keyboard and selects the latest remaining run', async ({
  page,
}) => {
  const strip = page.getByRole('region', { name: 'Run timeline' })
  const track = strip.getByRole('group', { name: 'Open a run, earliest first' })
  const bars = track.getByRole('button')
  const current = track.locator('button[tabindex="0"]')
  await expect(bars).toHaveCount(rows.length)
  await expect(current).toHaveCount(1)
  await expect(current).toHaveAccessibleName(/^#7 .*27\.001s$/)
  await current.focus()
  await page.keyboard.press('Home')
  await expect(bars.first()).toBeFocused()
  await expect(current).toHaveAccessibleName(/^#1 .*18\.002s$/)
  await page.keyboard.press('ArrowRight')
  await expect(bars.nth(1)).toBeFocused()
  await expect(current).toHaveAccessibleName(/Needs review/)
  await page.keyboard.press('End')
  await expect(bars.last()).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(bars.nth(5)).toBeFocused()
  await expect(current).toHaveAccessibleName(/Out of memory .*7\.123s$/)

  // The selected failed run is excluded. The remaining videos start with the oldest.
  await page.getByRole('combobox', { name: 'Filter runs' }).selectOption('video')
  await expect(bars).toHaveCount(3)
  await expect(current).toHaveAccessibleName(/^#3 .*27\.001s$/)
  await current.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(current).toBeFocused()
  await bars.first().hover()
  await expect(current).toHaveAccessibleName(/^#2 .*9s$/)
  await page.keyboard.press('Enter')
  await expect(page.locator('.file-detail .ticket .digits')).toHaveAttribute('aria-label', '9s')
  await button(page, 'All file records').click()
  await expect(page.getByRole('combobox', { name: 'Filter runs' })).toHaveValue('video')
})

test('report privacy survives an empty result, run details, other tabs and a language change', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await (await reportMask(page)).check()
  const search = page.getByRole('searchbox')
  await search.fill('not-in-this-session')
  await expect(page.locator('.runlist li')).toHaveCount(0)
  await search.clear()
  await expect(await reportMask(page)).toBeChecked()
  await page.locator('.runlist button').first().click()
  await button(page, 'All file records').click()
  await expect(await reportMask(page)).toBeChecked()
  await button(page, 'Repeats').click()
  await button(page, 'Runs').click()
  await expect(await reportMask(page)).toBeChecked()
  await button(page, 'Dark theme').click()
  await button(page, '中文').click()
  await expect(page.getByRole('region', { name: '运行时间线' })).toBeVisible()
  await expect(page.getByRole('checkbox', { name: '报告中隐藏硬件信息' })).toBeChecked()
  await expect(button(page, '保存 HTML 报告')).toBeEnabled()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(1)
  const audit = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(audit.violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([])
})

test('reopening a masked group does not restore hardware in Markdown or the copy-link action', async ({
  page,
}) => {
  await button(page, 'Repeats').click()
  const group = page.locator('.group-copy')
  const summary = group.locator('summary')
  const mask = group.getByRole('checkbox', { name: 'Hide device and memory' })
  const link = group.getByRole('button', { name: 'Copy group link' })
  const markdown = group.getByRole('textbox', { name: 'Group Markdown' })
  await summary.click()
  await expect(link).toBeVisible()
  await expect(markdown).toHaveValue(/4060/)
  await mask.check()
  await expect(link).toHaveCount(0)
  await summary.click()
  await expect(group.locator('.group-preview')).toHaveCount(0)
  await summary.click()
  await expect(mask).toBeChecked()
  await expect(link).toHaveCount(0)
  await expect(markdown).toHaveValue(/18\.002 · 9 · 27\.001/)
  await expect(markdown).not.toHaveValue(hardware)
})

test('downloaded HTML opens without JavaScript or network and keeps filtered runs in capture order', async ({
  page,
  browser,
}, testInfo) => {
  await page.getByRole('searchbox').fill('Wan')
  await page.getByRole('combobox', { name: 'Sort runs' }).selectOption('fastest')
  await expect(page.locator('.runlist li')).toHaveCount(6)
  await expect(page.locator('.runlist strong').first()).toHaveText('9s')
  await (await reportMask(page)).check()
  const pending = page.waitForEvent('download')
  await button(page, 'Save HTML report').click()
  const download = await pending
  expect(download.suggestedFilename()).toBe('renderslip-report.html')
  const file = testInfo.outputPath('report.html')
  await download.saveAs(file)
  expect(await readFile(file, 'utf8')).not.toMatch(hardware)

  const offline = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 780 },
  })
  const requests: string[] = []
  try {
    await offline.route(/^https?:\/\//, (route) => {
      requests.push(route.request().url())
      return route.abort()
    })
    await offline.goto(pathToFileURL(file).href)
    await expect(offline.getByRole('heading', { name: 'Session report' })).toBeVisible()
    await expect(offline.locator('main')).toContainText('Self-reported')
    await expect(offline.locator('tbody td:nth-child(2)')).toHaveText([
      'Sampling run',
      'Media export',
      'Sampling run',
      'Cache reused',
      'Out of memory',
      'Sampling run',
    ])
    await expect(offline.locator('tbody td:last-child')).toHaveText([
      '18.002 s',
      '5.3 s',
      '9 s',
      '—',
      'Stopped at 7.123 s',
      '27.001 s',
    ])
    await expect(offline.locator('tbody tr').nth(1)).toContainText('4 files')
    await expect(offline.locator('.group ol li > span:first-child')).toHaveText(['#1', '#3', '#6'])
    await expect(offline.locator('.group ol b')).toHaveText(['18.002 s', '9 s', '27.001 s'])
    expect(
      await offline.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    ).toBeLessThanOrEqual(1)
    expect(requests).toEqual([])
  } finally {
    await offline.close()
  }
})
