import { act, fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getLesson } from '../../content/allContent'
import { MemoryStorage } from '../../data/storage'
import type { WordReview } from '../../domain/learnerData'
import { cardsForLesson, NEW_WORDS_PER_SESSION } from '../../domain/words/spacedReview'
import { renderApp } from '../../test/renderApp'
import { installFakeSpeech, removeFakeSpeech } from '../../test/fakeSpeech'
import { readSaved, storageWith } from '../../test/seed'

const cards = cardsForLesson(getLesson('ch11')!)

async function openWords(storage = new MemoryStorage()) {
  renderApp('/learn/11/words', { storage })
  await screen.findByRole('heading', { level: 1, name: 'Word practice' })
  return storage
}

function cardsLeft() {
  return screen.getByText(/cards? left/).textContent
}

describe('Word practice (flashcards)', () => {
  // Grading ignores taps in the first moment after the meaning appears. Tests click faster than people,
  // so this clock moves a second forward every time the page reads it.
  let clock = 0
  beforeEach(() => {
    vi.spyOn(performance, 'now').mockImplementation(() => (clock += 1000))
  })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('ignores a double tap on "Show meaning", so it can\'t grade the card by accident', async () => {
    vi.spyOn(performance, 'now').mockImplementation(() => 5000)
    const user = userEvent.setup()
    const storage = await openWords()
    await user.click(screen.getByRole('button', { name: 'Show meaning' }))
    // The second tap of a double tap lands on whichever button is now in that spot.
    await user.click(screen.getByRole('button', { name: 'Again' }))
    // Nothing was saved at all (the page has written nothing yet).
    expect(readSaved(storage)?.wordReviews ?? []).toEqual([])
    expect(screen.getByText(cards[0].en)).toBeInTheDocument()
  })

  it('shows the Korean first, then the meaning, then saves "Got it"', async () => {
    const user = userEvent.setup()
    const storage = await openWords()
    expect(cardsLeft()).toBe(`${NEW_WORDS_PER_SESSION} cards left`)
    expect(screen.getByText(cards[0].ko)).toBeInTheDocument()
    expect(screen.queryByText(cards[0].en)).not.toBeInTheDocument()
    // Only the word: no group label like "쓰레기 분리배출 · Sorting trash".
    expect(screen.queryByText(cards[0].groupEn, { exact: false })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Show meaning' }))
    expect(screen.getByText(cards[0].en)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Got it' }))
    expect(cardsLeft()).toBe(`${NEW_WORDS_PER_SESSION - 1} cards left`)
    expect(screen.getByText(cards[1].ko)).toBeInTheDocument()
    expect(readSaved(storage).wordReviews).toMatchObject([{ cardId: cards[0].id, chapterId: 'ch11', result: 'got-it' }])
  })

  it('puts a missed word at the back of the line, so it comes round again', async () => {
    const user = userEvent.setup()
    const storage = await openWords()
    await user.click(screen.getByRole('button', { name: 'Show meaning' }))
    await user.click(screen.getByRole('button', { name: 'Again' }))

    expect(cardsLeft()).toBe(`${NEW_WORDS_PER_SESSION} cards left`)
    expect(screen.getByText(cards[1].ko)).toBeInTheDocument()
    expect(readSaved(storage).wordReviews).toMatchObject([{ cardId: cards[0].id, result: 'again' }])
  })

  it('can show the English first', async () => {
    const user = userEvent.setup()
    await openWords()
    await user.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(cards[0].en)).toBeInTheDocument()
    expect(screen.queryByText(cards[0].ko)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Show meaning' }))
    expect(screen.getByText(cards[0].ko)).toBeInTheDocument()
  })

  it('offers Listen only once the Korean is showing, and listening never grades the card', async () => {
    const engine = installFakeSpeech()
    try {
      const user = userEvent.setup()
      const storage = await openWords()
      await user.click(screen.getByRole('button', { name: 'English' }))
      // English first: the Korean is the hidden answer, so there is nothing to listen to yet.
      expect(screen.queryByRole('button', { name: /^Listen/ })).not.toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: 'Show meaning' }))
      await user.click(screen.getByRole('button', { name: `Listen: ${cards[0].ko}` }))
      expect(engine.spoken).toEqual([cards[0].ko])
      expect(readSaved(storage)?.wordReviews ?? []).toHaveLength(0)
      expect(cardsLeft()).toBe(`${NEW_WORDS_PER_SESSION} cards left`)

      // Grading moves on to the next card and stops the old one's speech.
      await user.click(screen.getByRole('button', { name: 'Got it' }))
      expect(engine.speaking).toBe(false)
    } finally {
      removeFakeSpeech()
    }
  })

  describe('the L key', () => {
    let engine: ReturnType<typeof installFakeSpeech>
    beforeEach(() => {
      engine = installFakeSpeech()
    })
    afterEach(() => removeFakeSpeech())

    it('plays the word, and pressing it again stops it', async () => {
      const user = userEvent.setup()
      const storage = await openWords()
      await user.keyboard('l')
      expect(engine.spoken).toEqual([cards[0].ko])
      expect(await screen.findByRole('button', { name: `Stop: ${cards[0].ko}` })).toBeInTheDocument()
      await user.keyboard('l')
      expect(engine.speaking).toBe(false)
      expect(engine.spoken).toHaveLength(1)
      expect(screen.getByRole('button', { name: `Listen: ${cards[0].ko}` })).toBeInTheDocument()
      // Listening never grades the card.
      expect(readSaved(storage)?.wordReviews ?? []).toEqual([])
    })

    it('does nothing while the Korean is hidden, then works once it shows', async () => {
      const user = userEvent.setup()
      await openWords()
      await user.click(screen.getByRole('button', { name: 'English' }))
      act(() => (document.activeElement as HTMLElement).blur())
      await user.keyboard('l')
      expect(engine.spoken).toEqual([])
      await user.keyboard(' l')
      expect(engine.spoken).toEqual([cards[0].ko])
    })

    it('works with a Korean keyboard on, where the key types ㅣ', async () => {
      await openWords()
      fireEvent.keyDown(document.body, { key: 'ㅣ', code: 'KeyL' })
      await vi.waitFor(() => expect(engine.spoken).toEqual([cards[0].ko]))
    })

    it('leaves browser shortcuts, focused buttons and a held key alone', async () => {
      await openWords()
      for (const held of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }, { repeat: true }]) {
        fireEvent.keyDown(document.body, { key: 'l', code: 'KeyL', ...held })
      }
      fireEvent.keyDown(screen.getByRole('button', { name: 'Show meaning' }), { key: 'l', code: 'KeyL' })
      await act(async () => {})
      expect(engine.spoken).toEqual([])
    })

    it('is listed in How flashcards work', async () => {
      await openWords()
      await userEvent.click(screen.getByRole('button', { name: 'How it works' }))
      expect(screen.getByText(/Hear the word/).closest('li')).toHaveTextContent('L')
    })
  })

  it('lets fast typists press Space then 2 straight away (the double-tap delay is for taps only)', async () => {
    // A frozen clock: no time passes between the two keys.
    vi.spyOn(performance, 'now').mockImplementation(() => 5000)
    const user = userEvent.setup()
    const storage = await openWords()
    await user.keyboard(' 2')
    expect(readSaved(storage).wordReviews).toMatchObject([{ cardId: cards[0].id, result: 'got-it' }])
  })

  it('works from the keyboard: Space shows the meaning, 2 is Got it', async () => {
    const user = userEvent.setup()
    const storage = await openWords()
    await user.keyboard(' ')
    expect(screen.getByText(cards[0].en)).toBeInTheDocument()
    await user.keyboard('2')
    expect(readSaved(storage).wordReviews).toMatchObject([{ cardId: cards[0].id, result: 'got-it' }])
  })

  it('finishes with a summary and a way back to the chapter', async () => {
    const user = userEvent.setup()
    await openWords()
    for (let i = 0; i < NEW_WORDS_PER_SESSION; i++) {
      await user.click(screen.getByRole('button', { name: 'Show meaning' }))
      await user.click(screen.getByRole('button', { name: 'Got it' }))
    }
    const done = screen.getByRole('region', { name: 'Done for today' })
    expect(done).toHaveTextContent(`${NEW_WORDS_PER_SESSION} words practiced`)
    expect(done).toHaveTextContent(`${NEW_WORDS_PER_SESSION} of ${NEW_WORDS_PER_SESSION} right the first time`)
    // Said once: no separate "moved up a level" line, no extra tip.
    expect(done).not.toHaveTextContent('moved up a level')
    expect(done).toHaveTextContent(`Next review tomorrow: ${NEW_WORDS_PER_SESSION} words.`)
    // The bar now shows the ten as practicing.
    expect(within(done).getByRole('img', { name: `0 learned, ${NEW_WORDS_PER_SESSION} practicing, ${cards.length - NEW_WORDS_PER_SESSION} not started, of ${cards.length} words` })).toBeInTheDocument()
    expect(within(done).getByRole('link', { name: 'Back to the chapter' })).toHaveAttribute('href', '/learn/11#words')
    expect(within(done).getByRole('link', { name: `Study ${NEW_WORDS_PER_SESSION} more` })).toHaveAttribute('href', '/learn/11/words')
  })

  it('says "all caught up" when every word was studied today', async () => {
    const now = new Date().toISOString()
    const wordReviews: WordReview[] = cards.map((card, i) => ({
      id: `r${i}`,
      cardId: card.id,
      chapterId: 'ch11',
      result: 'got-it',
      reviewedAt: now,
    }))
    await openWords(storageWith({ wordReviews }))
    expect(screen.getByRole('region', { name: 'All caught up' })).toHaveTextContent('Next review tomorrow')
  })
})

describe('Word practice on the chapter page and Dashboard', () => {
  it('the chapter page offers the next study session', async () => {
    renderApp('/learn/11')
    const box = await screen.findByRole('region', { name: '단어 연습 Word practice' })
    expect(box).toHaveTextContent(`${cards.length} not started`)
    expect(within(box).getByRole('link', { name: `Study ${NEW_WORDS_PER_SESSION} words` })).toHaveAttribute(
      'href',
      '/learn/11/words',
    )
  })

  it('the Dashboard lists words due, by chapter, once you have studied some', async () => {
    const lastWeek = new Date()
    lastWeek.setDate(lastWeek.getDate() - 7)
    const wordReviews: WordReview[] = cards.slice(0, 2).map((card, i) => ({
      id: `r${i}`,
      cardId: card.id,
      chapterId: 'ch11',
      result: 'again',
      reviewedAt: lastWeek.toISOString(),
    }))
    renderApp('/', { storage: storageWith({ wordReviews }) })
    const box = await screen.findByRole('region', { name: 'Due for review' })
    expect(box).toHaveTextContent('11 집안일')
    expect(within(box).getByRole('link', { name: /^2\s+words$/ })).toHaveAttribute('href', '/learn/11/words')
  })

  it('the Dashboard leaves the box out for someone who never used flashcards or drills', async () => {
    renderApp('/')
    await screen.findByRole('heading', { level: 1, name: "오늘의 공부 Today's study" })
    expect(screen.queryByRole('region', { name: 'Due for review' })).not.toBeInTheDocument()
  })
})
