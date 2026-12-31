import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { chooseAnswer, currentQuestion, expectHeading, openChapter11FromDashboard } from './helpers.ts'

test('guided study checks one answer at a time and saves feedback across reloads', async ({ page, browserName }) => {
  await openChapter11FromDashboard(page)
  await page.getByRole('button', { name: 'Study with tutor', exact: true }).first().click()
  await expectHeading(page, 'Study with tutor')
  await expect(page.getByRole('button', { name: 'Submit answer' })).toBeDisabled()
  await expect(page.getByRole('region', { name: 'Answer feedback' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Question 2, not checked' })).toBeDisabled()

  for (let i = 0; i < 10; i++) {
    await chooseAnswer(page, i % 4)
    await page.getByRole('button', { name: 'Submit answer' }).click()
    const feedback = page.getByRole('region', { name: 'Answer feedback' })
    await expect(feedback).toBeVisible()
    for (const radio of await currentQuestion(page).getByRole('radio').all()) await expect(radio).toBeDisabled()
    if (i === 0) {
      const explanation = await feedback.innerText()
      await page.reload()
      await expect(feedback).toHaveText(explanation, { useInnerText: true })
      await expect(page.getByText('1 of 10 checked')).toBeVisible()
      if (browserName === 'chromium') {
        const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
        expect(audit.violations.map((v) => v.id)).toEqual([])
      }
    }
    if (i < 9) await page.getByRole('button', { name: 'Next question →' }).click()
  }
  await page.getByRole('button', { name: 'Finish study' }).click()
  await expectHeading(page, 'Results')
  await expect(page.getByText(/first-answer practice score, not an exam score/)).toBeVisible()
  await page.reload()
  await expectHeading(page, 'Results')
})
