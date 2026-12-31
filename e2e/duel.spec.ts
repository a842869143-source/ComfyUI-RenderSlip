import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:\?.*)?$/, (route) =>
    route.fulfill({ path: 'dist/index.html', contentType: 'text/html; charset=utf-8' }),
  )
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(value: string) {
          if (document.body.dataset.pending) {
            await new Promise<void>((resolve) =>
              window.addEventListener('duel-release', () => resolve(), { once: true }),
            )
            throw new DOMException('Denied', 'NotAllowedError')
          }
          if (document.body.dataset.deny) throw new DOMException('Denied', 'NotAllowedError')
          document.body.dataset.clipboard = value
        },
      },
    })
  })
})

test('repeat groups compare on a shared axis and keyboard swap changes the baseline', async ({
  page,
}) => {
  await page.goto('/?lang=en#groups')
  const view = page.locator('.duel-mount .duel')
  const a = view.getByRole('combobox', { name: 'Group A' })
  const b = view.getByRole('combobox', { name: 'Group B' })
  await expect(a).toHaveValue('1')
  await expect(b).toHaveValue('2')
  await expect(view.locator('.duel-value')).toHaveText(['264.5 s', '388.23 s'])
  await expect(view.locator('.duel-change')).toHaveText('+123.73 s (+46.8%)')
  await expect(view.locator('.duel-fields tbody th')).toHaveText(['Steps'])
  await expect(view.locator('.duel-fields td')).toHaveText(['20', '30'])
  const tracks = view.locator('.duel-rail')
  await expect(tracks).toHaveCount(2)
  await expect(tracks.locator('i')).toHaveCount(10)
  await expect(tracks.first()).toHaveAttribute(
    'aria-label',
    /268.4 · 273.11 · 251.2 · 264.5 · 261.92/,
  )
  const centers = await view
    .locator('.duel-med')
    .evaluateAll((nodes) => nodes.map((n) => parseFloat((n as HTMLElement).style.left)))
  expect(centers[0]).toBeCloseTo(((264500 - 251200) * 100) / (397950 - 251200), 2)
  expect(centers[1]).toBeCloseTo(((388230 - 251200) * 100) / (397950 - 251200), 2)
  await view.getByRole('button', { name: 'Swap groups' }).press('Enter')
  await expect(a).toHaveValue('2')
  await expect(b).toHaveValue('1')
  await expect(view.locator('.duel-change')).toHaveText('−123.73 s (−31.9%)')
  await expect(view.locator('.duel-fields td')).toHaveText(['30', '20'])
  await a.selectOption('1')
  await expect(b).toHaveValue('2')
  await expect(view.locator('.duel-fields td')).toHaveText(['20', '30'])
  await view.getByText('Shared settings', { exact: true }).press('Space')
  await expect(view.locator('.duel-shared')).toContainText('4060')
  await page.evaluate(() => {
    document.body.dataset.pending = '1'
  })
  await view.getByRole('button', { name: 'Copy comparison' }).click()
  await view.getByLabel('Hide device and memory').check()
  await expect(view).not.toContainText(/4060|Laptop|RTX| GB/)
  await page.evaluate(() => {
    delete document.body.dataset.pending
    window.dispatchEvent(new Event('duel-release'))
  })
  await expect(view.getByRole('status')).toBeEmpty()
  await expect(view.locator('.manual')).toBeHidden()
  await view.getByRole('button', { name: 'Copy comparison' }).click()
  await expect(view.getByRole('status')).toHaveText('Comparison copied')
  const copied = await page.locator('body').getAttribute('data-clipboard')
  expect(copied).toContain('Sample data')
  expect(copied).toContain('268.4 · 273.11 · 251.2 · 264.5 · 261.92')
  expect(copied).toContain('397.95 · 388.23 · 373.5 · 391.73 · 381.4')
  expect(copied).not.toMatch(/4060|Laptop|RTX| GB|[Ss]peedup/)
})

test('the narrow bilingual comparison opens a private, selected report if copy is denied', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/?lang=zh#groups')
  const view = page.locator('.duel-mount .duel')
  await expect(view.locator('.duel-value')).toHaveText(['264.5 秒', '388.23 秒'])
  await view.evaluate((el) => {
    el.style.width = 'min(100%, 230px)'
    document.body.dataset.deny = '1'
  })
  await view.getByLabel('隐藏设备和内存').check()
  await view.getByRole('button', { name: '复制对比报告' }).click()
  const report = view.getByRole('textbox', { name: '对比报告 Markdown' })
  await expect(report).toBeVisible()
  await expect(report).toBeFocused()
  await expect(report).toHaveValue(/示例数据/)
  await expect(report).not.toHaveValue(/RTX|4060|内存 32| GB/)
  expect(
    await report.evaluate((el) => {
      const input = el as HTMLTextAreaElement
      return input.selectionStart === 0 && input.selectionEnd === input.value.length
    }),
  ).toBe(true)
  await view.getByRole('button', { name: '交换两组' }).click()
  await expect(report).toHaveValue(/−123\.73 秒/)
  await expect(view.getByRole('status')).toBeEmpty()
  expect(await view.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
})
