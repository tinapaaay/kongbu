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
