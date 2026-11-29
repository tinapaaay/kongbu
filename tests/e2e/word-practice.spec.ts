import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading } from './helpers.ts'

/**
 * Flashcards: each answer is saved the moment it is given,
 * so a reload (or closing the app) never loses a word you already studied.
 */
test('flashcard answers are saved and shape the next session', async ({ page }) => {
  await page.goto('/learn/11')
  await expectHeading(page, '집안일')
  await page.getByRole('link', { name: 'Study 10 words' }).click()
  await expectHeading(page, 'Word practice')
  await expect(page.getByText('10 cards left')).toBeVisible()

  await page.getByRole('button', { name: 'Show meaning' }).click()
  // Like a person reading the meaning: taps in the first 300 ms after it appears are ignored on purpose.
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: 'Got it' }).click()
  await expect(page.getByText('9 cards left')).toBeVisible()

  // A fresh visit builds a new session: the word just learned isn't due until tomorrow.
  await page.reload()
  await expectHeading(page, 'Word practice')
  await expect(page.getByText('10 cards left')).toBeVisible()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))
  expect(saved.schemaVersion).toBe(4)
  expect(saved.wordReviews).toHaveLength(1)
  expect(saved.wordReviews[0]).toMatchObject({ chapterId: 'ch11', result: 'got-it' })

  await page.getByRole('link', { name: 'Exit' }).click()
  await expectHeading(page, '집안일')
  // One word studied: not due today, not yet learned (that takes three right answers on different days).
  await expect(page.getByRole('region', { name: '단어 연습 Word practice' })).toContainText('0 due today')
  await expect(page.getByRole('region', { name: '단어 연습 Word practice' })).toContainText('0 learned')
})

test('the flashcard screen passes WCAG 2.1 AA checks', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'axe runs once, in Chromium')
  await page.goto('/learn/11/words')
  await expectHeading(page, 'Word practice')
  const check = async () => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help} ${v.nodes.map((n) => n.target.join(" ") + " " + n.failureSummary).join(" | ")}`)).toEqual([])
  }
  await check()
  await page.getByRole('button', { name: 'Show meaning' }).click()
  await check()
})

test('the form drill screen passes WCAG 2.1 AA checks, before and after answering', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'axe runs once, in Chromium')
  await page.goto('/learn/11/drills')
  await expectHeading(page, 'Form drills')
  const check = async () => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  }
  await check()
  await page.getByRole('group').getByRole('button').first().click()
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused()
  await check()
})
