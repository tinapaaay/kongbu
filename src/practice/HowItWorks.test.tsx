import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderApp } from '../test/renderApp'

async function openFlashcards() {
  renderApp('/learn/11/words')
  await screen.findByRole('heading', { level: 1, name: 'Word practice' })
}

describe('How it works', () => {
  beforeEach(() => localStorage.clear())

  it('explains the screen the first time, with steps in order and the keys', async () => {
    await openFlashcards()
    const guide = screen.getByRole('region', { name: 'How flashcards work' })
    expect(within(guide).getAllByRole('listitem')).toHaveLength(3)
    expect(within(guide).getByText('Space')).toBeInTheDocument()
    // The old always-on "Keys:" line is gone.
    expect(screen.queryByText(/^Keys:/)).not.toBeInTheDocument()
  })

  it('stays closed after Start, on this device, and comes back when asked', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Start' }))
    expect(screen.queryByRole('region', { name: 'How flashcards work' })).not.toBeInTheDocument()

    // A later visit: still closed.
    renderApp('/learn/11/words')
    await screen.findAllByRole('heading', { level: 1, name: 'Word practice' })
    expect(screen.queryByRole('region', { name: 'How flashcards work' })).not.toBeInTheDocument()

    // Reopened on purpose: it says Close, not Start.
    const [reopen] = screen.getAllByRole('button', { name: 'How it works' })
    await user.click(reopen)
    const guide = screen.getByRole('region', { name: 'How flashcards work' })
    expect(guide).toHaveFocus()
    expect(within(guide).getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('keeps each screen’s guide separate', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Start' }))
    renderApp('/learn/11/drills')
    expect(await screen.findByRole('region', { name: 'How form drills work' })).toBeInTheDocument()
  })

  it('is not part of learner data or backups', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Start' }))
    expect(localStorage.getItem('kongbu:seen-guides')).toBe('["flashcards"]')
    expect(localStorage.getItem('hangul-lab:learner-data') ?? '').not.toContain('flashcards')
  })
})
