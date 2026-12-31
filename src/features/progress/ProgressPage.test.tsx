import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import type { LearnerData } from '../../domain/learnerData'
import { makeAttempt, makeSession } from '../../domain/testFixtures'
import { renderApp } from '../../test/renderApp'
import { storageWith } from '../../test/seed'

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString()

async function open(data: Partial<LearnerData> = {}) {
  renderApp('/progress', { storage: storageWith(data) })
  await screen.findByRole('heading', { level: 1, name: '학습 기록 Progress over time' })
}
const box = (name: string) => within(screen.getByRole('region', { name }))

describe('Progress over time', () => {
  it('shows a new learner no charts and no numbers', async () => {
    await open()
    expect(screen.queryByRole('group')).not.toBeInTheDocument()
    expect(screen.queryByRole('table', { hidden: true })).not.toBeInTheDocument()
    expect(box('Are my scores going up?').getByText(/after your first exam/)).toBeInTheDocument()
    expect(box('Am I clearing my weak concepts?').getByText(/after your first quiz/)).toBeInTheDocument()
    expect(box('Am I studying regularly?').getByText('The days you study will be counted here.')).toBeInTheDocument()
  })

  it('doesn’t call one exam or one week a trend', async () => {
    await open({ sessions: [makeSession({ correctCount: 7, totalCount: 10, submittedAt: daysAgo(0) })], attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: false, answeredAt: daysAgo(0) })] })
    expect(screen.queryByRole('group')).not.toBeInTheDocument()
    expect(box('Are my scores going up?').getByText(/One practice exam so far/)).toHaveTextContent('7/10 (70%)')
    expect(box('Am I clearing my weak concepts?').getByText(/1 concept with open mistakes now/)).toBeInTheDocument()
    expect(box('Am I studying regularly?').getByText(/1 study day so far/)).toBeInTheDocument()
  })

  it('charts scores, reads them out by keyboard, and has the same numbers in a table', async () => {
    const user = userEvent.setup()
    await open({
      sessions: [makeSession({ id: 'a', correctCount: 6, totalCount: 10, submittedAt: daysAgo(9) }), makeSession({ id: 'b', correctCount: 9, totalCount: 10, submittedAt: daysAgo(1) })],
    })
    const scores = box('Are my scores going up?')
    const columns = within(scores.getByRole('group', { name: /^Practice exam scores/ })).getAllByRole('button')
    expect(columns.map((c) => c.getAttribute('aria-label'))).toEqual([expect.stringMatching(/^Chapter 11, .*: 6\/10 \(60%\)$/), expect.stringMatching(/^Chapter 11, .*: 9\/10 \(90%\)$/)])
    // One Tab stop, starting at the latest exam.
    expect(columns.map((c) => c.tabIndex)).toEqual([-1, 0])
    columns[1].focus()
    await user.keyboard('{ArrowLeft}')
    expect(columns[0]).toHaveFocus()
    await user.keyboard('{ArrowLeft}')
    expect(columns[0]).toHaveFocus()

    await user.click(scores.getByText('Show as a table'))
    expect(within(scores.getByRole('table')).getAllByRole('cell').map((c) => c.textContent)).toEqual(['6/10 (60%)', '9/10 (90%)'])
    expect(scores.getByText(/^First/)).toHaveTextContent('First 6/10 (60%), latest 9/10 (90%)')
  })

  it('shows how long a concept has been waiting, with a way to practice it', async () => {
    await open({ attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: false, answeredAt: daysAgo(15) })] })
    const weak = box('Am I clearing my weak concepts?')
    expect(weak.getAllByRole('button', { name: /: 1 concept$/ }).length).toBeGreaterThanOrEqual(3)
    expect(weak.getByText(/^Open since/)).toBeInTheDocument()
    expect(weak.getByRole('button', { name: /^Practice/ })).toBeInTheDocument()
  })

  it('opens from the Dashboard', async () => {
    renderApp('/')
    expect(await screen.findByRole('link', { name: 'See progress over time' })).toHaveAttribute('href', '/progress')
  })
})
