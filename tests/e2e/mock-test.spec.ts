import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { expectHeading } from './helpers.ts'

/**
 * Timed mock tests (issue #24): the clock keeps running through a reload, time running out submits the test once,
 * and the result is kept apart from chapter exams.
 */
const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('hangul-lab:learner-data')!))

async function startMock(page: Page) {
  await page.goto('/')
  await page.getByRole('link', { name: 'Start a mock test' }).click()
  await expectHeading(page, 'Mock test')
  // A new learner starts with every chapter chosen.
  await page.getByRole('button', { name: /Start 25-minute test/ }).click()
  await expect(page.getByRole('group', { name: /^1\./ })).toBeVisible()
}

test('a mock test keeps its answers and clock through a reload, then submits itself when time runs out', async ({ page }) => {
  await page.clock.install()
  await startMock(page)
  await expect(page.getByText('25:00')).toBeVisible()

  await page.getByRole('group', { name: /^1\./ }).getByRole('radio').first().check()
  await page.clock.fastForward('10:00')
  await expect(page.getByText(/^1[45]:\d\d$/)).toBeVisible()

  await page.reload()
  await expect(page.getByRole('button', { name: 'Question 1, answered' })).toBeVisible()
  await expect(page.getByText(/^1[45]:\d\d$/)).toBeVisible()

  await page.clock.fastForward('16:00')
  await expectHeading(page, 'Mock test results')
  await expect(page.getByText(/Time ran out, so the test was submitted/)).toBeVisible()
  const data = await saved(page)
  expect(data.mockSession).toBeNull()
  expect(data.mockResults).toHaveLength(1)
  expect(data.mockResults[0]).toMatchObject({ timedOut: true, totalCount: 20 })
  expect(data.attempts).toHaveLength(20)
  expect(data.sessions).toHaveLength(0)

  await page.getByRole('link', { name: 'New mock test' }).click()
  await expect(page.getByRole('link', { name: /^\d{1,2} \w{3} \d{4}/ })).toBeVisible()
})

test('the mock test screens fit a 375px phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await startMock(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  await page.goto('/mock')
  await expect(page.getByRole('link', { name: 'Resume mock test' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('the mock test screens pass WCAG 2.1 AA checks', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'axe runs once, in Chromium')
  const check = async () => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.help} ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }
  await page.goto('/mock')
  await expectHeading(page, 'Mock test')
  await check()
  await page.getByRole('button', { name: /Start 25-minute test/ }).click()
  await expect(page.getByRole('group', { name: /^1\./ })).toBeVisible()
  await check()
  await page.getByRole('button', { name: 'Submit test' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Submit anyway' }).click()
  await expectHeading(page, 'Mock test results')
  await check()
})
