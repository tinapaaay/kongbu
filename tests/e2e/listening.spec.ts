import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading, fakeKoreanVoice } from './helpers.ts'

/** Listening practice: reached from the chapter page, accessible before and after answering. Each answer is saved. */
test('listening opens from Chapter 16, passes WCAG 2.1 AA checks, and saves the answer', async ({ page, browserName }) => {
  await page.goto('/learn/16')
  await page.getByRole('link', { name: 'Start listening' }).click()
  await expectHeading(page, 'Listening')
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible()
  await expect(page.getByRole('group', { name: 'Speed' }).getByRole('button', { name: 'Normal' })).toHaveAttribute('aria-pressed', 'true')

  const check = async () => {
    if (browserName !== 'chromium') return
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
  }
  await check()
  await page.getByRole('button', { name: 'Read the script instead' }).click()
  await expect(page.getByRole('heading', { name: /Script/ })).toBeVisible()
  // The four choices are the card's only buttons named in Korean.
  await page.locator('fieldset label').first().click()
  await page.getByRole('button', { name: 'Submit answer' }).click()
  await expect(page.getByRole('button', { name: 'Next' })).toBeFocused()
  await check()
  await page.getByRole('button', { name: 'Report a problem' }).click()
  await expect(page.getByLabel('What’s wrong?')).toBeFocused()
  await check()

  // No horizontal scrolling on a phone.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(0)
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))
  expect(saved.listeningAnswers).toMatchObject([{ chapterId: 'ch16', by: 'script' }])
  expect(saved.attempts).toEqual([])
})

test('mixed listening starts from Practice, passes WCAG 2.1 AA checks, and brings back a missed item', async ({ page, browserName }) => {
  await fakeKoreanVoice(page)
  const check = async () => {
    if (browserName === 'chromium') {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
      expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0)
  }
  await page.goto('/practice/mistakes')
  await page.getByRole('navigation', { name: 'Practice' }).getByRole('link', { name: 'Listening' }).click()
  await expectHeading(page, 'Listening')
  await check()
  await page.getByRole('link', { name: 'Start listening' }).click()
  await expect(page.getByText('1 of 10')).toBeVisible()
  // Answer by ear until one is wrong: choosing the first choice each time misses soon enough.
  for (let i = 0; i < 10; i++) {
    await page.getByRole('button', { name: 'Play' }).click()
    await page.locator('fieldset label').first().click()
    await page.getByRole('button', { name: 'Submit answer' }).click()
    await page.getByRole('button', { name: /^(Next|See results)$/ }).click()
  }
  await expect(page.getByRole('region', { name: 'Listening done' })).toBeVisible()
  await check()
  const answers = await page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!).listeningAnswers as { correct: boolean }[])
  expect(answers).toHaveLength(10)
  const missed = answers.filter((a) => !a.correct).length
  await page.getByRole('link', { name: 'Back to Listening' }).click()
  await expect(page.getByText(missed > 0 ? `10 items from your chapters · ${missed} missed` : '10 items from your chapters')).toBeVisible()
})

test('sound plays only on request, keeps the script hidden, and stops when you go back', async ({ page }) => {
  const speech = await fakeKoreanVoice(page)
  await page.goto('/learn/16')
  await page.getByRole('link', { name: 'Start listening' }).click()
  await expectHeading(page, 'Listening')
  expect((await speech()).spoken).toEqual([])

  await page.getByRole('button', { name: 'Play' }).click()
  await expect(page.getByRole('button', { name: 'Stop' })).toBeVisible()
  const playing = await speech()
  expect(playing.speaking).toBe(true)
  expect(playing.spoken.length).toBeGreaterThan(0)
  await expect(page.getByText(playing.spoken[0])).toHaveCount(0)

  await page.goBack()
  await expectHeading(page, '집 구하기')
  expect((await speech()).speaking).toBe(false)
})
