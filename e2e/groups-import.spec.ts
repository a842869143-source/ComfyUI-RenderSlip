import { expect, test, type Locator, type Page } from '@playwright/test'
import { demoA } from '../src/format.ts'
import { writeJournal } from '../src/journal.ts'
import { decodeGroup } from '../src/seriesLink.ts'

const runs = (times: number[], steps = 20) => times.map((ms) => ({ ...demoA, ms, steps }))
// Newest first. These have identical recorded settings but deliberately distinct times.
const first = runs([30000, 20000, 10000])
const second = runs([60000, 40000])
const file = (name: string, rows: typeof first, hide = false) => ({
  name: 'PRIVATE_' + name + '.json',
  mimeType: 'application/json',
  buffer: Buffer.from(writeJournal(rows, hide)),
})
const button = (scope: Page | Locator, name: string) =>
  scope.getByRole('button', { name, exact: true })

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:\?.*)?$/, (r) =>
    r.fulfill({
      path: 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text
        },
      },
    }),
  )
})

async function start(page: Page) {
  await page.goto('/?lang=en#groups')
  await button(page, 'Compare two session files').click()
  const form = page.locator('.file-panel .import')
  await expect(form).toBeVisible()
  return form
}

async function assertSeparated(page: Page) {
  const history = page.locator('.file-history')
  const duel = history.locator('.duel')
  await expect(button(history, 'Groups')).toHaveAttribute('aria-pressed', 'true')
  await expect(history.locator('.sources-meta span')).toHaveText([
    'File 1 · 3 runs',
    'File 2 · 2 runs',
  ])
  await expect(duel.locator('.duel-set em')).toHaveText(['File 1', 'File 2'])
  await expect(duel.locator('.duel-value')).toHaveText(['20 s', '50 s'])
  await expect(duel.locator('.duel-change')).toHaveText('+30 s (+150%)')
  await expect(duel.locator('.duel-fields')).toHaveCount(0)
  await expect(duel.locator('.duel-finding')).toContainText('Recorded settings match.')
  await expect(duel.locator('.duel-A .duel-rail')).toHaveAttribute(
    'aria-label',
    'A · seconds, oldest first · 10 · 20 · 30',
  )
  await expect(duel.locator('.duel-B .duel-rail')).toHaveAttribute(
    'aria-label',
    'B · seconds, oldest first · 40 · 60',
  )
  await expect(history).not.toContainText('PRIVATE_')
}

test('paired sessions keep individual observations, support changing baseline and recover from an invalid replacement', async ({
  page,
}) => {
  const form = await start(page)
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await form.locator('input[type=file]').setInputFiles([file('a', first), file('b', second)])
  await assertSeparated(page)
  const history = page.locator('.file-history')
  const duel = history.locator('.duel')
  await button(duel, 'Swap groups').click()
  await expect(duel.locator('.duel-set em')).toHaveText(['File 2', 'File 1'])
  await expect(duel.locator('.duel-value')).toHaveText(['50 s', '20 s'])
  await expect(duel.locator('.duel-change')).toHaveText('−30 s (−60%)')
  await button(history, 'Close file 2').click()
  await expect(duel).toHaveCount(0)
  await expect(
    history.getByRole('heading', { name: 'Compare with a second group', exact: true }),
  ).toBeVisible()

  await button(history, 'Choose file or link').click()
  const peer = history.locator('.group-sources .import')
  const picker = peer.locator('input[type=file]')
  await picker.setInputFiles(file('b', second))
  await assertSeparated(page)
  await button(history, 'Replace file 2').click()
  await picker.setInputFiles(file('masked', second, true))
  await expect(peer.getByRole('alert')).toHaveText(
    'Use a group link or a session with at least two matching, sampled runs and visible hardware.',
  )
  await assertSeparated(page)
  await picker.setInputFiles(file('c', [...runs([100000, 80000], 30), ...runs([70000, 50000])]))
  await expect(peer).toHaveCount(0)
  await expect(history.locator('.sources-meta span')).toHaveText([
    'File 1 · 3 runs',
    'File 2 · 4 runs',
  ])
  const other = duel.getByRole('combobox', { name: 'Group B', exact: true })
  await expect(other).toHaveValue('2')
  await expect(duel.locator('.duel-value')).toHaveText(['20 s', '60 s'])
  await other.selectOption('1')
  await expect(duel.locator('.duel-value')).toHaveText(['20 s', '90 s'])
  await expect(duel.locator('.duel-fields tbody th')).toHaveText(['Steps'])
  await expect(duel.locator('.duel-fields tbody td')).toHaveText(['20', '30'])
  await button(history, 'Runs').click()
  await expect(history.locator('.runlist li')).toHaveCount(3)
  await button(history, 'Repeats').click()
  await expect(history.locator('.group-stats dd')).toHaveText(['20 s', '10 s', '30 s'])
  await button(history, 'Groups').click()
  await expect(history.locator('.sources-meta span')).toHaveText([
    'File 1 · 3 runs',
    'File 2 · 4 runs',
  ])
  expect(new URL(page.url()).hash).toBe('')
  expect(await page.evaluate(() => [sessionStorage.length, localStorage.length])).toEqual([0, 0])
  expect(requests).toEqual([])
})

test('a two-file drop is atomic and can be retried without losing the first session', async ({
  page,
}) => {
  const form = await start(page)
  async function drop(rows: typeof first) {
    const transfer = await page.evaluateHandle(
      (raws) => {
        const dt = new DataTransfer()
        raws.forEach((raw, i) =>
          dt.items.add(new File([raw], 'PRIVATE_' + i + '.json', { type: 'application/json' })),
        )
        return dt
      },
      [writeJournal(first, false), writeJournal(rows, false)],
    )
    await form.dispatchEvent('drop', { dataTransfer: transfer })
    await transfer.dispose()
  }
  // Neither singleton may match a record from the other file to qualify.
  await drop([...runs([60000]), ...runs([40000], 30)])
  await expect(form.getByRole('alert')).toHaveText(
    'Each session needs a repeat group with visible device information. Open one file to review unmatched runs.',
  )
  await expect(page.locator('.file-history')).toHaveCount(0)
  await drop(second)
  await assertSeparated(page)
})

test('copy a group from Repeats, open its URL and paste it as the second session without publishing the first', async ({
  page,
}) => {
  const form = await start(page)
  await form.locator('input[type=file]').setInputFiles(file('a', first))
  const history = page.locator('.file-history')
  await button(history, 'Repeats').click()
  const share = history.locator('.group-report .group-copy')
  await share.locator('summary').click()
  const copy = button(share, 'Copy group link')
  await copy.click()
  await expect(share.getByRole('status')).toHaveText('Group link copied')
  const url = new URL(await page.evaluate(() => document.body.dataset.copied!))
  expect(url.origin + url.pathname).toBe('https://a842869143-source.github.io/ComfyUI-RenderSlip/')
  expect(url.search).toBe('?lang=en')
  expect(url.hash).toMatch(/^#g1=/)
  expect(decodeGroup(url.hash)).toEqual(first)
  expect(new URL(page.url()).hash).toBe('')
  await share.getByRole('checkbox', { name: 'Hide device and memory', exact: true }).check()
  await expect(copy).toHaveCount(0)
  await expect(share.locator('.share-series')).toHaveCount(0)
  await expect(share.locator('.series-private')).toContainText(
    'Links need device details to match runs.',
  )
  await expect(share.getByRole('textbox', { name: 'Group Markdown', exact: true })).not.toHaveValue(
    /RTX|4060|#g1=/,
  )

  // Enter through a fresh document, serving the published fragment on the local test origin.
  await page.goto('about:blank')
  await page.goto('/' + url.search + url.hash)
  await expect(button(history, 'Repeats')).toHaveAttribute('aria-pressed', 'true')
  await expect(history.locator('.group-stats dd')).toHaveText(['20 s', '10 s', '30 s'])
  await button(history, 'Close file').click()
  await button(page, 'Open receipt').click()
  await form.locator('input[type=file]').setInputFiles(file('b', second))
  await button(history, 'Groups').click()
  await button(history, 'Choose file or link').click()
  const peer = history.locator('.group-sources .import')
  const paste = peer.getByRole('textbox', { name: 'Paste a group link', exact: true })
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await paste.fill(url.href + '!')
  await button(peer, 'Open').click()
  await expect(peer.getByRole('alert')).toHaveText(
    'Use a group link or a session with at least two matching, sampled runs and visible hardware.',
  )
  await expect(history.locator('.duel')).toHaveCount(0)
  await paste.fill(url.href)
  await button(peer, 'Open').click()
  await expect(history.locator('.sources-meta span')).toHaveText([
    'File 1 · 2 runs',
    'File 2 · 3 runs',
  ])
  await expect(history.locator('.duel-value')).toHaveText(['50 s', '20 s'])
  await expect(history.locator('.duel-change')).toHaveText('−30 s (−60%)')
  expect(new URL(page.url()).hash).toBe('')
  expect(requests).toEqual([])
})
