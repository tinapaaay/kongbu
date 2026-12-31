import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { drills, questions } from '../content/allContent'
import { wordingOf } from '../domain/problemReports'
import { MemoryStorage } from '../data/storage'
import { renderApp } from '../test/renderApp'
import { readSaved, storageWith } from '../test/seed'

const question = questions.find((q) => q.id === 'ch11-q001')!
const report = { id: question.id, chapterId: 'ch11', reason: 'other', note: 'Odd', wording: wordingOf(question), reportedAt: '2026-12-31T09:00:00.000Z' } as const

it('saves one report on a form drill, after the answer, and lets it be changed', async () => {
  const user = userEvent.setup()
  const storage = new MemoryStorage()
  renderApp('/learn/11/drills', { storage })
  await screen.findByRole('heading', { level: 1, name: 'Form drills' })
  expect(screen.queryByRole('button', { name: 'Report a problem' })).not.toBeInTheDocument()

  await user.click(screen.getAllByRole('radio')[0])
  await user.click(screen.getByRole('button', { name: 'Submit answer' }))
  await user.click(await screen.findByRole('button', { name: 'Report a problem' }))
  expect(await screen.findByLabelText('What’s wrong?')).toHaveFocus()
  // Number keys choose answers on this screen; in the note they are just text.
  await user.type(screen.getByLabelText('Note (optional)'), 'line 1')
  await user.click(screen.getByRole('button', { name: 'Save report' }))

  const reported = await screen.findByRole('button', { name: '✓ Problem reported' })
  expect(reported).toHaveFocus()
  const [saved] = readSaved(storage).problemReports
  expect(saved).toMatchObject({ chapterId: 'ch11', reason: 'wrong-answer', note: 'line 1' })
  expect(saved.wording).toBe(wordingOf(drills.find((d) => d.id === saved.id)!))

  await user.click(reported)
  await user.selectOptions(await screen.findByLabelText('What’s wrong?'), 'unnatural-korean')
  await user.click(screen.getByRole('button', { name: 'Save report' }))
  await screen.findByRole('button', { name: '✓ Problem reported' })
  expect(readSaved(storage).problemReports).toMatchObject([{ id: saved.id, reason: 'unnatural-korean', note: 'line 1' }])
  expect(readSaved(storage).drillReviews).toHaveLength(1)
})

it('lists reports in Settings, copies them as text, and removes them', async () => {
  const user = userEvent.setup()
  const copied = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
  const storage = storageWith({ problemReports: [report] })
  renderApp('/settings', { storage })
  const section = await screen.findByRole('region', { name: 'Reported problems (1)' })
  expect(within(section).getByText('Something else: Odd')).toBeInTheDocument()

  await user.click(within(section).getByRole('button', { name: 'Copy all' }))
  expect(copied.mock.calls[0][0]).toBe(`ch11-q001 · Something else · 2026-12-31\nNote: Odd\n${report.wording}`)
  expect(report.wording).toContain(`${question.choices.find((c) => c.id === question.correctChoiceId)!.text} *`)

  await user.click(within(section).getByRole('button', { name: /^Remove report on/ }))
  expect(await screen.findByRole('heading', { name: 'Reported problems (0)' })).toHaveFocus()
  expect(readSaved(storage).problemReports).toEqual([])
})

it('shows no list in Settings when nothing was reported', async () => {
  renderApp('/settings')
  await screen.findByRole('heading', { level: 1 })
  expect(screen.queryByText(/Reported problems/)).not.toBeInTheDocument()
})
