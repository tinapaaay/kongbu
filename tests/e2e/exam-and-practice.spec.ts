import { expect, test } from '@playwright/test'
import { chooseAnswer, currentQuestion, expectHeading, goToNextQuestion } from './helpers.ts'

/**
 * Issue #16: an unfinished exam stays saved while you practice another chapter,
 * and resumes exactly where you left it, even after a reload.
 */
test('practice in Chapter 18 while a Chapter 11 exam stays saved, then resume the exam', async ({ page }) => {
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))

  // Half an exam in Chapter 11.
  await page.goto('/learn/11')
  await expectHeading(page, '집안일')
  await page.getByRole('button', { name: 'Start practice exam' }).first().click()
  await expectHeading(page, 'Practice exam')
  await chooseAnswer(page, 2)
  await goToNextQuestion(page)
  await chooseAnswer(page, 1)
  const exam = (await saved()).activeSession
  expect(Object.keys(exam.answers)).toHaveLength(2)

  // Chapter 18: drills, a grammar quiz and Study with tutor are all open.
  await page.goto('/learn/18')
  await expectHeading(page, '취미')
  const grammar = page.getByRole('region', { name: /^문법 Grammar ?1$/ })
  await expect(grammar.getByRole('link', { name: 'Drill the forms' })).toBeVisible()
  await grammar.getByRole('button', { name: /^Practice this grammar/ }).click()
  await expect(currentQuestion(page)).toBeVisible()
  expect(page.url()).not.toContain(exam.id)
  await chooseAnswer(page, 0)
  expect((await saved()).practiceSession).toMatchObject({ type: 'concept-review', chapterId: 'ch18' })

  // The exam is unchanged, and resumes exactly where it was after a reload.
  await page.reload()
  const after = await saved()
  expect(after.activeSession).toEqual(exam)
  await page.goto('/')
  await page.getByRole('link', { name: 'Resume exam' }).click()
  await expectHeading(page, 'Practice exam')
  await expect(currentQuestion(page)).toHaveAccessibleName(/^2\./)
  await expect(currentQuestion(page).getByRole('radio').nth(1)).toBeChecked()
  // The dashboard also offers the unfinished grammar quiz.
  await page.goto('/')
  await expect(page.getByText(/Also unfinished: Review: .*Chapter 18/)).toBeVisible()
})
