import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { expectHeading } from './helpers.ts'

async function expectNoViolations(page: Page, browserName: string) {
  if (browserName !== 'chromium') return
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
}

async function expectFits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
}

test('a correction is saved by choice, practiced without the AI, edited and removed', async ({ page, browserName }) => {
  // Fixed replies: no AI is ever called.
  let requests = 0
  await page.route('**/api/tutor', async (route) => {
    requests++
    await route.fulfill({ json: {
      replyKo: '어떤 집을 찾으세요?', explanationEn: null,
      correction: requests === 2 ? { original: '찾고 싶다요', corrected: '찾고 싶어요.', explanationEn: 'Say 싶어요 in polite speech.', conceptId: 'grammar.go-sipda', pattern: '-고 싶다' } : null,
    } })
  })
  await page.goto('/learn/16/tutor')
  await page.getByRole('button', { name: 'Start AI practice' }).click()
  await page.getByLabel('Your reply in Korean').fill('원룸을 찾고 싶다요')
  await page.getByRole('button', { name: 'Send reply' }).click()
  await page.getByRole('button', { name: /^Save for practice/ }).click()
  await expect(page.getByRole('button', { name: /Saved for practice/ })).toBeVisible()
  await expectNoViolations(page, browserName)
  await expectFits(page)

  await page.reload()
  await expect(page.getByRole('button', { name: /Saved for practice/ })).toBeVisible()
  await page.getByRole('link', { name: 'See saved corrections' }).click()
  await expectHeading(page, 'Saved corrections')
  const card = page.getByRole('article', { name: '찾고 싶다요' })
  await expect(card.getByText('AI suggestion · not teacher-checked')).toBeVisible()
  await expect(card.getByText('찾고 싶어요.')).toHaveCount(0)
  await expectNoViolations(page, browserName)
  await expectFits(page)

  await card.getByLabel('Try it again in Korean').fill('찾고 싶어요')
  await card.getByRole('button', { name: 'Compare with the suggestion' }).click()
  await expect(card.getByText('찾고 싶어요.')).toBeVisible()
  await expectNoViolations(page, browserName)

  await card.getByRole('button', { name: 'Edit suggestion' }).click()
  await card.getByLabel('Explanation').fill('싶다 becomes 싶어요.')
  await expectNoViolations(page, browserName)
  await card.getByRole('button', { name: 'Save changes' }).click()
  await expect(card.getByText('edited by you')).toBeVisible()
  await expectNoViolations(page, browserName)
  await expectFits(page)

  await card.getByRole('link', { name: 'Study this in Chapter 16' }).click()
  await expectHeading(page, '집 구하기')
  await page.goto('/practice/corrections')

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))
  expect(saved.savedCorrections).toHaveLength(1)
  expect([saved.attempts, saved.sessions]).toEqual([[], []])

  await page.getByRole('button', { name: 'Remove' }).click()
  const dialog = page.getByRole('dialog', { name: 'Remove this correction?' })
  await expect(dialog.getByRole('button', { name: 'Keep it' })).toBeFocused()
  await expectNoViolations(page, browserName)
  await dialog.getByRole('button', { name: 'Remove' }).click()
  await expect(page.getByText('Correction removed. None left.')).toBeFocused()
  await expect(page.getByText('No saved corrections.', { exact: true })).toBeVisible()
  await expectNoViolations(page, browserName)
  // The opening and one reply: practicing, editing and removing sent nothing.
  expect(requests).toBe(2)
})
