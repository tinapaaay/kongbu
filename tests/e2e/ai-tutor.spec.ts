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
    await expect(page.getByText(`${i + 1} of 8 replies`, { exact: false })).toBeVisible()
    if (i === 0) {
      await page.reload()
      await expect(page.getByText('1 of 8 replies', { exact: false })).toBeVisible()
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

test('Gemini quota errors preserve the unsent reply and stop without automatic retries', async ({ page }) => {
  let requests = 0
  await page.route('**/api/tutor', async (route) => {
    requests++
    if (requests === 1) {
      await route.fulfill({ json: { replyKo: '어서 오세요. 어떤 집을 찾으세요?', explanationEn: null, correction: null } })
    } else {
      await route.fulfill({ status: 429, json: { error: 'Gemini free quota is unavailable or exhausted. Wait for it to reset; this tutor will not switch to a paid provider.' } })
    }
  })
  await page.goto('/learn/16/tutor')
  await expect(page.getByText('Google may use free-tier conversations', { exact: false })).toBeVisible()
  await page.getByLabel('Practice mode').selectOption('roleplay')
  await page.getByRole('button', { name: 'Start AI practice' }).click()
  await page.getByLabel('Your reply in Korean').fill('저렴한 원룸을 찾고 있어요.')
  await page.getByRole('button', { name: 'Send reply' }).click()
  await expect(page.getByRole('alert')).toContainText('will not switch to a paid provider')
  await expect(page.getByLabel('Your reply in Korean')).toHaveValue('저렴한 원룸을 찾고 있어요.')
  await expect(page.getByText('0 of 8 replies', { exact: false })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Send reply' })).toBeEnabled()
  expect(requests).toBe(2)
})

test('if the tutor screen fails to download, "Try again" loads it', async ({ page }) => {
  await page.route('**/assets/TutorPage-*.js', (route) => route.abort())
  await page.goto('/learn/16')
  await page.getByRole('link', { name: 'AI grammar & role-play' }).click()
  await expect(page.getByRole('alert')).toContainText("couldn't be loaded")

  await page.unroute('**/assets/TutorPage-*.js')
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('alert')).toHaveCount(0)
})
