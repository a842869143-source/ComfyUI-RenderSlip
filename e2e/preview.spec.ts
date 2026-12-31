import { test, expect, type Page } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
test.beforeEach(async ({ page }) => {
  await page.route(/^http:\/\/127\.0\.0\.1:48767\/(?:host)?(?:\?.*)?$/, (r) =>
    r.fulfill({
      path: new URL(r.request().url()).pathname === '/host' ? 'e2e/host.html' : 'dist/index.html',
      contentType: 'text/html; charset=utf-8',
    }),
  )
})

test('the enlarged run, repeat and group cards match the current pixels and restore focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 824 })
  for (const route of ['#demo', '#compare', '#repeats', '#groups']) {
    await page.goto('/?lang=en' + route)
    const source = page.locator('.art-preview>canvas')
    await expect(source).toHaveCount(1)
    await button(page, 'Enlarge preview').press('Enter')
    const dialog = page.getByRole('dialog', { name: 'Card preview' })
    await expect(dialog).toBeVisible()
    expect(
      await dialog.evaluate(
        (el) =>
          el.querySelector('canvas')!.toDataURL() ===
          el.parentElement!.querySelector('canvas')!.toDataURL(),
      ),
    ).toBe(true)
    expect(await dialog.locator('canvas').evaluate((el) => el.clientWidth)).toBeLessThan(390)
    await button(page, 'Actual size').click()
    await expect.poll(() => dialog.locator('canvas').evaluate((el) => el.clientWidth)).toBe(1440)
    const area = dialog.getByRole('region')
    await area.focus()
    await area.press('ArrowRight')
    await expect.poll(() => area.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
    await button(page, 'Fit').click()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(page.locator('.art-surface canvas')).toHaveCount(0)
    await expect(button(page, 'Enlarge preview')).toBeFocused()
    await source.click()
    await expect(dialog).toBeVisible()
    await button(page, 'Close preview').click()
    await expect(dialog).toHaveCount(0)
  }
})

test('the sidebar keeps its active screen on Escape and an obsolete enlarged preview is discarded', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto('/host?lang=zh')
  await button(page, '体验示例与对比').click()
  await page.locator('.demo-switch button').last().click()
  await button(page, '放大预览').click()
  const dialog = page.getByRole('dialog', { name: '票根大图' })
  await expect(dialog).toBeVisible()
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()
  expect(
    results.violations.map((v) => [v.id, v.nodes.map((n) => [n.target, n.failureSummary])]),
  ).toEqual([])
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.locator('.duel')).toBeVisible()
  await button(page, '放大预览').click()
  await expect(dialog).toBeVisible()
  // Simulate an update made from outside a modal, not an interaction with
  // inert content. The old bitmap must not survive a privacy change.
  await page.locator('.duel-actions input').evaluate((input) => (input as HTMLInputElement).click())
  await expect(dialog).toHaveCount(0)
  await expect(page.locator('.art-surface canvas')).toHaveCount(0)
  await expect(page.locator('.duel .manual')).not.toHaveValue(/4060|RTX| GB/)
})
