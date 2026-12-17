import { expect, test } from '@playwright/test'
import { expectHeading } from './helpers.ts'

/**
 * Issue #15: on every screen width, each grammar rule keeps its condition ("When"), form and example,
 * and the condition is the row's header, so a screen reader hears it with the form.
 */
for (const width of [320, 375, 767, 768, 1280]) {
  test(`Chapter 18 grammar rules keep their conditions at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/learn/18')
    await expectHeading(page, '취미')
    const table = page.getByRole('table', { name: 'How to form -(으)ㄹ까요?' })
    for (const [when, form] of [
      ['Stem ends in a vowel', '-ㄹ까요?'],
      ['Stem ends in a consonant other than ㄹ', '-을까요?'],
      ['Stem already ends in ㄹ', '-까요? (keep the existing ㄹ)'],
    ]) {
      const row = table.getByRole('row', { name: new RegExp(`^${when.replace(/[?()]/g, '\\$&')}`) })
      await expect(row.getByRole('rowheader', { name: when })).toBeVisible()
      await expect(row.getByRole('cell', { name: form, exact: true })).toBeVisible()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}
