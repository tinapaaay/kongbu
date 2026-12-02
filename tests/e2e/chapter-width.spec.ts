import { expect, test } from '@playwright/test'

/** A long table cell or word must never make a chapter page scroll sideways on a phone. Add new chapters here. */
for (const chapter of [1, 2, 11, 12, 13, 14, 15, 16, 17, 18]) {
  test(`chapter ${chapter} fits a 375px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`/learn/${chapter}`)
    await expect(page.locator('#culture, aside, table').first()).toBeAttached()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  })
}
