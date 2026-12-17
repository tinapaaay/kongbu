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

// Fonts differ between machines (Linux CI's Korean fonts are wider than a Mac's), so measuring real content
// alone can pass locally and fail on CI. This puts a far-too-long form in a rule box and checks it still wraps.
test('a long grammar-rule form wraps instead of widening a 375px phone page', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/learn/9')
  const form = page.locator('table td[lang="ko"]').first()
  await form.evaluate((cell) => {
    cell.textContent = '하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무 + noun + number + counting word + 주세요'
  })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

for (const chapter of chapters) {
  test(`chapter ${chapter} fits a 375px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto(`/learn/${chapter}`)
    await expect(page.locator('#culture, aside, table').first()).toBeAttached()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  })
}
