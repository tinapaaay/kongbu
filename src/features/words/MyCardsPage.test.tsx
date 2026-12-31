import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { addCards, ownCardId, ownCards } from '../../domain/words/ownCards'
import { renderApp } from '../../test/renderApp'
import { readSaved, storageWith } from '../../test/seed'

const file = (text: string, name = 'words.csv') => new File([text], name, { type: 'text/csv' })
const saw = { id: ownCardId('톱'), ko: '톱', en: 'saw', addedAt: '2026-11-01T03:00:00.000Z' }
const sawReview = { id: 'r1', cardId: saw.id, chapterId: 'mine' as const, result: 'got-it' as const, reviewedAt: '2026-11-02T03:00:00.000Z' }

async function open(storage = storageWith({})) {
  renderApp('/practice/cards', { storage })
  await screen.findByRole('heading', { level: 1, name: '내 단어 카드 My flashcards' })
  return storage
}

describe('My flashcards', () => {
  // Tests click faster than people; see WordsPage.test.tsx.
  let clock = 0
  beforeEach(() => {
    vi.spyOn(performance, 'now').mockImplementation(() => (clock += 1000))
  })
  afterEach(() => vi.restoreAllMocks())

  it('shows what a file would add and what it can’t, and saves only after you agree', async () => {
    const user = userEvent.setup()
    const storage = await open(storageWith({ cardRecords: addCards([], [saw]), wordReviews: [sawReview] }))
    await user.upload(screen.getByLabelText('Flashcard file'), file('korean,english\n연장,tool\nbroken\n톱,a saw\n'))

    expect(await screen.findByText('Add 1 card from words.csv?')).toHaveFocus()
    expect(screen.getByText('Not added: 2 lines')).toBeInTheDocument()
    expect(screen.getByText(/It has 1 column instead of 2/)).toHaveTextContent('Line 3 broken')
    expect(ownCards(readSaved(storage))).toEqual([saw])

    await user.click(screen.getByRole('button', { name: 'Add 1 card' }))
    expect(await screen.findByRole('status')).toHaveTextContent('Added 1 card.')
    // What was left out stays on screen, so it can still be fixed.
    expect(screen.getByText('Not added: 2 lines')).toBeInTheDocument()
    const saved = readSaved(storage)
    expect(ownCards(saved)).toMatchObject([saw, { id: 'mine:연장', ko: '연장', en: 'tool' }])
    expect(saved.wordReviews).toEqual([sawReview])
  })

  it('adds nothing when cancelled, or when the file can’t be used', async () => {
    const user = userEvent.setup()
    const storage = await open(storageWith({ cardRecords: addCards([], [saw]) }))
    await user.upload(screen.getByLabelText('Flashcard file'), file('korean,english\n연장,tool'))
    await user.click(await screen.findByRole('button', { name: 'Cancel' }))
    await user.upload(screen.getByLabelText('Flashcard file'), file('hello'))
    expect(await screen.findByRole('alert')).toHaveTextContent(/first line must name two columns.*Nothing was added/)
    expect(ownCards(readSaved(storage))).toEqual([saw])
  })

  it('studies the cards in the usual flashcard screen, and saves the review', async () => {
    const user = userEvent.setup()
    const storage = await open(storageWith({ cardRecords: addCards([], [saw]) }))
    await user.click(screen.getByRole('link', { name: 'Study 1 card' }))
    await user.click(await screen.findByRole('button', { name: 'Show meaning' }))
    await user.click(screen.getByRole('button', { name: 'Got it' }))
    expect(await screen.findByRole('link', { name: 'Back to my flashcards' })).toHaveAttribute('href', '/practice/cards')
    expect(readSaved(storage).wordReviews).toMatchObject([{ cardId: saw.id, chapterId: 'mine', result: 'got-it' }])
  })

  it('removes a card after asking, and keeps its reviews', async () => {
    const user = userEvent.setup()
    const storage = await open(storageWith({ cardRecords: addCards([], [saw]), wordReviews: [sawReview] }))
    await user.click(screen.getByRole('button', { name: 'Remove 톱' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Remove' }))
    expect(screen.queryByRole('button', { name: 'Remove 톱' })).not.toBeInTheDocument()
    expect(ownCards(readSaved(storage))).toEqual([])
    expect(readSaved(storage).wordReviews).toEqual([sawReview])
  })

  it('lists due cards on the Dashboard', async () => {
    renderApp('/', { storage: storageWith({ cardRecords: addCards([], [saw]), wordReviews: [sawReview] }) })
    const due = await screen.findByRole('region', { name: 'Due for review' })
    expect(within(due).getByRole('link', { name: '1 word' })).toHaveAttribute('href', '/practice/cards/study')
  })
})
