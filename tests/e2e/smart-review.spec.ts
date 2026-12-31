import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading, takeQuickExam } from './helpers.ts'

test('Smart Review brings back missed questions, says why, and keeps each answer', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await takeQuickExam(page)
  await page.goto('/')
  await page.getByRole('link', { name: 'Start smart review' }).click()
  await expectHeading(page, 'Smart review')
  await expect(page.getByText(/you skipped this question on/)).toBeVisible()

  const check = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
    if (browserName !== 'chromium') return // axe runs once, in Chromium
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  }
  await check()
  // A first choice can be changed; it counts only when submitted.
  await page.getByRole('group').locator('label').first().click()
  await page.getByRole('group').locator('label').nth(1).click()
  await expect(page.getByRole('radio').nth(1)).toBeChecked()
  await expect(page.getByRole('button', { name: 'Next' })).toHaveCount(0)
  await check()
  await page.getByRole('button', { name: 'Submit answer' }).click()
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused()
  await check()

  // Saved straight away: leaving now loses nothing.
  await page.reload()
  await expectHeading(page, 'Smart review')
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))
  expect(saved.attempts).toHaveLength(11)
})
