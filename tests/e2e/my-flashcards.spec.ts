import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { expectHeading } from './helpers.ts'

test('own flashcards: import a file, see what was left out, study, and keep them after a reload', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  const check = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
    if (browserName !== 'chromium') return // axe runs once, in Chromium
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
  }

  await page.goto('/learn')
  await page.getByRole('link', { name: 'Import your own flashcards' }).click()
  await expectHeading(page, 'My flashcards')
  await check()

  const csv = `korean,english\n연장,tool\n"안전모","helmet, hard hat"\n장갑,gloves,extra\n${'가나다라마바사'.repeat(20)},too long\n`
  await page.getByLabel('Flashcard file').setInputFiles({ name: 'work.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) })
  await expect(page.getByText('Add 2 cards from work.csv?')).toBeVisible()
  await expect(page.getByText('Not added: 2 lines')).toBeVisible()
  await expect(page.getByText(/It has 3 columns instead of 2/)).toBeVisible()
  await check()

  await page.getByRole('button', { name: 'Add 2 cards' }).click()
  await expect(page.getByText('Added 2 cards.')).toBeVisible()
  await check()

  await page.reload()
  await page.getByRole('link', { name: 'Study 2 cards' }).click()
  await expectHeading(page, 'Word practice')
  await expect(page.getByText('연장')).toBeVisible()
})
