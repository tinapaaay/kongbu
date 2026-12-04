import { readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

/**
 * A long table cell or word must never make a chapter page scroll sideways on a phone.
 * Chapters are found by their src/content/chapter-NN folders, the same way the app finds them,
 * so a new chapter is checked automatically and can't be forgotten here.
 */
const chapters = readdirSync('src/content', { withFileTypes: true })
  .filter((d) => d.isDirectory() && /^chapter-\d+$/.test(d.name))
  .map((d) => Number(d.name.slice('chapter-'.length)))
  .sort((a, b) => a - b)

test('finds the chapters with content', () => {
  expect(chapters.length).toBeGreaterThanOrEqual(10)
  expect(chapters).toContain(1)
})

for (const chapter of chapters) {
  test(`chapter ${chapter} fits a 375px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`/learn/${chapter}`)
    await expect(page.locator('#culture, aside, table').first()).toBeAttached()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  })
}
