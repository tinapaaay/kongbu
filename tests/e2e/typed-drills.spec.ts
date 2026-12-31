import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { expectHeading } from './helpers.ts'

/**
 * Typed form drills (issue #23): type the form in Korean, check it, see the result.
 * Real Korean keyboards can't be driven here, so text arrives as finished syllables (insertText);
 * the screen tests cover Enter during composition.
 */
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))

async function openTyping(page: Page) {
  await page.goto('/learn/11/drills?concept=grammar.eul-geyo')
  await expectHeading(page, 'Form drills')
  await page.getByRole('button', { name: 'Type' }).click()
  await expect(page.getByRole('button', { name: 'Type' })).toHaveAttribute('aria-pressed', 'true')
}

/** The answer for the drill on screen, worked out from its prompt (-(으)ㄹ게요 drills only). */
async function answerOnScreen(page: Page) {
  const base = await page.getByRole('group', { name: /with/ }).locator('legend [lang="ko"]').first().textContent()
  const stem = base!.replace(/다$/, '')
  const last = stem.at(-1)!
  const code = last.charCodeAt(0) - 0xac00
  const final = code % 28
  if (final === 0) return stem.slice(0, -1) + String.fromCharCode(last.charCodeAt(0) + 8) + '게요' // add ㄹ
  if (final === 8) return stem + '게요' // ends in ㄹ already
  return stem + '을게요'
}

test('a typed form is checked, saved once and shown with its rule', async ({ page }) => {
  await openTyping(page)
  const box = page.getByRole('textbox', { name: 'Type the form in Korean' })
  await expect(box).toBeFocused()
  await expect(page.getByRole('button', { name: 'Submit answer' })).toBeDisabled()

  const answer = await answerOnScreen(page)
  await page.keyboard.insertText(answer)
  await page.keyboard.press('Enter')
  const feedback = page.getByRole('status')
  await expect(feedback).toContainText('Right.')
  await expect(feedback.getByRole('link', { name: 'Study this grammar in the lesson' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused()

  const data = await saved(page)
  expect(data.drillReviews).toHaveLength(1)
  expect(data.drillReviews[0]).toMatchObject({ chosen: answer, correct: true, mode: 'typed' })

  // The next drill gets an empty, focused box; Type mode is remembered after a reload.
  await page.keyboard.press('Enter')
  await expect(box).toHaveValue('')
  await page.reload()
  await expect(page.getByRole('textbox', { name: 'Type the form in Korean' })).toBeVisible()
})

test('a wrong typed form is marked wrong and shown next to the right one', async ({ page }) => {
  await openTyping(page)
  const answer = await answerOnScreen(page)
  await page.getByRole('textbox', { name: 'Type the form in Korean' }).fill(answer.replace('게요', '께요'))
  await page.getByRole('button', { name: 'Submit answer' }).click()
  await expect(page.getByRole('status')).toContainText('Not quite.')
  await expect(page.getByRole('status')).toContainText(`You wrote ${answer.replace('게요', '께요')}`)
  expect((await saved(page)).drillReviews[0]).toMatchObject({ correct: false, mode: 'typed' })
})

test('typed drills fit a 375px phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await openTyping(page)
  await page.getByRole('textbox', { name: 'Type the form in Korean' }).fill('틀린답')
  await page.getByRole('button', { name: 'Submit answer' }).click()
  await expect(page.getByRole('status')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('typed drills pass WCAG 2.1 AA checks, before and after checking', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'axe runs once, in Chromium')
  const check = async () => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help} ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }
  await openTyping(page)
  await check()
  await page.getByRole('textbox', { name: 'Type the form in Korean' }).fill('틀린답')
  await page.getByRole('button', { name: 'Submit answer' }).click()
  await check()
})
