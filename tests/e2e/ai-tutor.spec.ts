import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('AI role-play has bounded turns, local history, and an accessible correction summary', async ({ page, browserName }) => {
  // Deterministic transport fixture: CI never needs credentials or spends API credits.
  let requests = 0
  await page.route('**/api/tutor', async (route) => {
    requests++
    const body = route.request().postDataJSON()
    expect(body.context.chapterNumber).toBe(16)
    await route.fulfill({ json: {
      replyKo: requests === 9 ? '수고하셨어요!' : '안녕하세요. 월세는 얼마까지 괜찮으세요?',
      explanationEn: null,
      correction: requests > 1 && requests < 4 ? { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use the reference-location particle.', conceptId: 'other', pattern: 'Location particle' } : null,
    } })
  })
  await page.goto('/learn/16')
  await page.getByRole('link', { name: 'AI grammar & role-play' }).click()
  await page.getByLabel('Practice mode').selectOption('roleplay')
  await expect(page.getByLabel('Tutor’s role')).toHaveValue('부동산 직원')
  await page.getByRole('button', { name: 'Start AI practice' }).click()
  for (let i = 0; i < 8; i++) {
    await page.getByLabel('Your reply in Korean').fill('회사 가까워요.')
    await page.getByRole('button', { name: 'Send reply' }).click()
    await expect(page.getByText(`${i + 1} of 8 learner replies`, { exact: false })).toBeVisible()
    if (i === 0) {
      await page.reload()
      await expect(page.getByText('1 of 8 learner replies', { exact: false })).toBeVisible()
    }
  }
  const summary = page.getByRole('region', { name: 'Session summary' })
  await expect(summary).toContainText('Location particle · 2 times')
  await expect(page.getByLabel('Your reply in Korean')).toHaveCount(0)
  expect(requests).toBe(9)
  if (browserName === 'chromium') {
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()
    expect(result.violations.map((v) => v.id)).toEqual([])
  }
  await page.reload()
  await expect(summary).toContainText('Location particle · 2 times')
})
