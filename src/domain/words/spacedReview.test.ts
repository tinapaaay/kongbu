import { describe, expect, it } from 'vitest'
import type { Lesson } from '../../content/schemas'
import type { WordReview } from '../learnerData'
import {
  buildReviewSession,
  cardId,
  cardsForLesson,
  cardStates,
  dueCountsByChapter,
  levelChanges,
  localDay,
  NEW_WORDS_PER_SESSION,
  reviewStats,
  type WordCard,
} from './spacedReview'

// Local times, so "today" means the same day in every time zone the tests run in.
const day = (d: number, hour = 9) => new Date(2026, 10, d, hour)

let n = 0
function review(word: string, result: WordReview['result'], at: Date, chapterId: WordReview['chapterId'] = 'ch11'): WordReview {
  n++
  return { id: `r${n}`, cardId: cardId(chapterId, word), chapterId, result, reviewedAt: at.toISOString() }
}

function card(word: string, chapterId: WordCard['chapterId'] = 'ch11'): WordCard {
  return { id: cardId(chapterId, word), chapterId, ko: word, en: `meaning of ${word}`, groupKo: '빨래', groupEn: 'Laundry' }
}

describe('Leitner boxes', () => {
  it('moves a word up one box per "got it", with longer gaps each time', () => {
    const reviews = [review('빨래하다', 'got-it', day(1)), review('빨래하다', 'got-it', day(2)), review('빨래하다', 'got-it', day(5))]
    const state = cardStates(reviews).get('ch11:빨래하다')!
    expect(state.box).toBe(3)
    expect(state.reviewCount).toBe(3)
    expect(state.dueOn).toBe(localDay(day(12))) // box 3 waits 7 days
  })

  it('sends a missed word back to box 0, due again tomorrow', () => {
    const reviews = [review('널다', 'got-it', day(1)), review('널다', 'got-it', day(2)), review('널다', 'again', day(5))]
    const state = cardStates(reviews).get('ch11:널다')!
    expect(state.box).toBe(0)
    expect(state.dueOn).toBe(localDay(day(6)))
  })

  it('stops at the top box (30 days)', () => {
    const reviews = Array.from({ length: 8 }, (_, i) => review('개다', 'got-it', day(1 + i)))
    const state = cardStates(reviews).get('ch11:개다')!
    expect(state.box).toBe(5)
    expect(state.dueOn).toBe(localDay(new Date(2026, 10, 8 + 30)))
  })

  it('uses review times, not the order they were saved in', () => {
    const late = review('개다', 'again', day(3))
    const early = review('개다', 'got-it', day(1))
    expect(cardStates([late, early]).get('ch11:개다')!.box).toBe(0)
  })

  it('counts calendar days, so a word reviewed late at night is due the next day, not 24 hours later', () => {
    const reviews = [review('개다', 'got-it', day(1, 23))]
    const state = cardStates(reviews).get('ch11:개다')!
    expect(state.dueOn).toBe(localDay(day(2)))
  })
})

describe('study sessions', () => {
  const cards = ['a', 'b', 'c', 'd'].map((w) => card(w))

  it('starts with due words, the longest-waiting first, then new words in lesson order', () => {
    const reviews = [review('c', 'got-it', day(1)), review('b', 'again', day(3)), review('d', 'got-it', day(10))]
    const session = buildReviewSession(cards, reviews, day(10))
    // c was due on the 2nd and b on the 4th; d was just reviewed and comes back on the 11th. a is new.
    expect(session.map((c) => c.ko)).toEqual(['c', 'b', 'a'])
  })

  it('adds at most the new-word limit', () => {
    const many = Array.from({ length: 25 }, (_, i) => card(`w${i}`))
    expect(buildReviewSession(many, [], day(1))).toHaveLength(NEW_WORDS_PER_SESSION)
    expect(buildReviewSession(many, [], day(1), 3).map((c) => c.ko)).toEqual(['w0', 'w1', 'w2'])
  })

  it('is empty when everything has been reviewed and nothing is due', () => {
    const reviews = cards.map((c) => review(c.ko, 'got-it', day(1)))
    expect(buildReviewSession(cards, reviews, day(1))).toEqual([])
  })
})

describe('word stats', () => {
  it('counts due, new, and learned words, and finds the next review day', () => {
    const cards = ['a', 'b', 'c', 'd'].map((w) => card(w))
    const reviews = [
      review('a', 'got-it', day(1)), // box 1, due on the 2nd
      ...['b', 'b', 'b'].map((w, i) => review(w, 'got-it', day(1 + i))), // box 3, due on the 10th
    ]
    expect(reviewStats(cards, reviews, day(5))).toEqual({
      total: 4,
      due: 1,
      fresh: 2,
      learned: 1,
      practicing: 1,
      nextDueOn: localDay(day(10)),
      nextDueCount: 1,
    })
  })

  it('counts due words per chapter without needing the lessons', () => {
    const reviews = [
      review('a', 'again', day(1), 'ch11'),
      review('b', 'again', day(1), 'ch11'),
      review('c', 'got-it', day(1), 'ch12'),
      review('d', 'got-it', day(9), 'ch12'),
    ]
    expect(Object.fromEntries(dueCountsByChapter(reviews, day(5)))).toEqual({ ch11: 2, ch12: 1 })
  })
})

describe('cards from a lesson', () => {
  it('makes one card per vocabulary item, in order, with its group as a hint', () => {
    const lesson = {
      chapterId: 'ch11',
      vocabulary: [
        { titleKo: '빨래', titleEn: 'Laundry', conceptId: 'x', textbookRef: { volume: 1, page: 151 }, items: [{ ko: '빨래하다', en: 'do laundry' }, { ko: '널다', en: 'hang out' }] },
        { titleKo: '청소', titleEn: 'Cleaning', conceptId: 'y', textbookRef: { volume: 1, page: 154 }, items: [{ ko: '닦다', en: 'wipe' }, { ko: '널다', en: 'duplicate' }] },
      ],
    } as unknown as Lesson
    const cards = cardsForLesson(lesson)
    expect(cards.map((c) => c.id)).toEqual(['ch11:빨래하다', 'ch11:널다', 'ch11:닦다'])
    expect(cards[2]).toMatchObject({ groupKo: '청소', groupEn: 'Cleaning', en: 'wipe' })
  })
})

describe('what a session changed', () => {
  it('finds words that moved up a level and words that became learned', () => {
    const history = [review('a', 'got-it', day(1)), review('a', 'got-it', day(2)), review('b', 'got-it', day(1))]
    const before = cardStates(history)
    const after = cardStates([...history, review('a', 'got-it', day(5)), review('b', 'again', day(5)), review('c', 'got-it', day(5))])
    const ids = ['ch11:a', 'ch11:b', 'ch11:c']
    expect(levelChanges(before, after, ids)).toEqual({ movedUp: ['ch11:a', 'ch11:c'], newlyLearned: ['ch11:a'] })
  })
})
