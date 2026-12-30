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
    expect(within(guide).getAllByRole('listitem')).toHaveLength(4)
    expect(within(guide).getByText('Space')).toBeInTheDocument()
    // The old always-on "Keys:" line is gone.
    expect(screen.queryByText(/^Keys:/)).not.toBeInTheDocument()
  })

  it('stays closed after Close, on this device, and comes back when asked', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('region', { name: 'How flashcards work' })).not.toBeInTheDocument()

    // A later visit: still closed.
    renderApp('/learn/11/words')
    await screen.findAllByRole('heading', { level: 1, name: 'Word practice' })
    expect(screen.queryByRole('region', { name: 'How flashcards work' })).not.toBeInTheDocument()

    // Reopened on purpose: it takes focus.
    const [reopen] = screen.getAllByRole('button', { name: 'How it works' })
    await user.click(reopen)
    const guide = screen.getByRole('region', { name: 'How flashcards work' })
    expect(guide).toHaveFocus()
    expect(within(guide).getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })

  it('keeps each screen’s guide separate', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Close' }))
    renderApp('/learn/11/drills')
    expect(await screen.findByRole('region', { name: 'How form drills work' })).toBeInTheDocument()
  })

  it('is not part of learner data or backups', async () => {
    const user = userEvent.setup()
    await openFlashcards()
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(localStorage.getItem('kongbu:seen-guides')).toBe('["flashcards"]')
    expect(localStorage.getItem('hangul-lab:learner-data') ?? '').not.toContain('flashcards')
  })

  it('closes by itself when the learner moves to another quiz question, but not when they reopened it', async () => {
    const user = userEvent.setup()
    renderApp('/learn/11')
    await user.click((await screen.findAllByRole('button', { name: 'Start practice exam' }))[0])
    const guide = () => screen.queryByRole('region', { name: 'How a quiz works' })
    await screen.findByRole('group', { name: /^1\./ })
    expect(guide()).toBeInTheDocument()

    // Answering leaves it open, so nothing moves under the learner's finger.
    await user.click(screen.getAllByRole('radio')[0])
    expect(guide()).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next →' }))
    expect(guide()).not.toBeInTheDocument()
    expect(localStorage.getItem('kongbu:seen-guides')).toBe('["quiz"]')

    await user.click(screen.getByRole('button', { name: 'How it works' }))
    await user.click(screen.getByRole('button', { name: '← Previous' }))
    await user.click(screen.getByRole('button', { name: 'Next →' }))
    expect(guide()).toBeInTheDocument()
  })
})
