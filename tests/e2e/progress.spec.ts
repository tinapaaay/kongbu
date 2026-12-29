import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading, takeQuickExam } from './helpers.ts'

test('Progress over time: nothing invented for a new learner, then charts from saved exams', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  const check = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
    if (browserName !== 'chromium') return // axe runs once, in Chromium
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
  }

  await page.goto('/')
  await page.getByRole('link', { name: 'See progress over time' }).click()
  await expectHeading(page, 'Progress over time')
  await expect(page.getByText('Show as a table')).toHaveCount(0)
  await check()

  await takeQuickExam(page)
  // Copy that real exam to three weeks ago, so there is history without waiting for it.
  await page.evaluate(() => {
    const key = 'hangul-lab:learner-data'
    const data = JSON.parse(localStorage.getItem(key)!)
    const earlier = (iso: string) => new Date(Date.parse(iso) - 21 * 86_400_000).toISOString()
    const [exam] = data.sessions
    data.sessions.push({ ...exam, id: 'earlier', startedAt: earlier(exam.startedAt), submittedAt: earlier(exam.submittedAt), correctCount: 6 })
    data.attempts.push(...data.attempts.map((a: { id: string; answeredAt: string }) => ({ ...a, id: `${a.id}-earlier`, sessionId: 'earlier', answeredAt: earlier(a.answeredAt) })))
    localStorage.setItem(key, JSON.stringify(data))
  })
  await page.goto('/progress')
  await expectHeading(page, 'Progress over time')
  await expect(page.getByText('Show as a table')).toHaveCount(3)
  await expect(page.getByText(/^First 6\/10 \(60%\), latest 0\/10 \(0%\)$/)).toBeVisible()
  await page.getByText('Show as a table').first().click()
  await check()
})
