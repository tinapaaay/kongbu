import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading } from './helpers.ts'

/** Listening practice: reached from the chapter page, accessible before and after answering, and it saves nothing. */
test('listening opens from Chapter 16, passes WCAG 2.1 AA checks, and leaves saved data alone', async ({ page, browserName }) => {
  await page.goto('/learn/16')
  await page.getByRole('link', { name: 'Start listening' }).click()
  await expectHeading(page, 'Listening')
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible()
  const before = await page.evaluate(() => localStorage.getItem('hangul-lab:learner-data'))

  const check = async () => {
    if (browserName !== 'chromium') return
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  }
  await check()
  await page.getByRole('button', { name: 'Read the script instead' }).click()
  await expect(page.getByRole('heading', { name: /Script/ })).toBeVisible()
  // The Play button is first in the group; the four choices follow it.
  await page.getByRole('group').getByRole('button').nth(1).click()
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused()
  await check()

  // No horizontal scrolling on a phone.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  expect(await page.evaluate(() => localStorage.getItem('hangul-lab:learner-data'))).toBe(before)
})
