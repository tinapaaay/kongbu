import type { ChapterId, Lesson } from '../../content/schemas'
import type { DrillReview, WordReview } from '../learnerData'

/*
  Flashcards with spaced repetition, using the Leitner system.

  Every word sits in a box from 0 to 5. "Got it" moves it up one box; "Again" sends it back to box 0.
  The higher the box, the longer until you see the word again. Words you know well come back rarely,
  and the ones you keep missing come back often, so a few minutes a day covers the whole list.

  Nothing here is saved. The box and due date are worked out from the saved review facts,
  the same way quiz scores are worked out from saved answers.

  The same rules schedule flashcards (words) and form drills (grammar): anything with an id can be reviewed.
*/

/** What the scheduler needs from a saved answer: which item, which chapter, right or wrong, and when. */
export type ReviewFact = Pick<WordReview, 'cardId' | 'chapterId' | 'result' | 'reviewedAt'>

/** Form-drill answers as review facts: a right answer counts as "got it", a wrong one as "again". */
export function factsFromDrills(reviews: readonly DrillReview[]): ReviewFact[] {
  return reviews.map((r) => ({ cardId: r.drillId, chapterId: r.chapterId, result: r.correct ? 'got-it' : 'again', reviewedAt: r.reviewedAt }))
}

/** Days until a word comes back, by the box it is in after a review. Box 0 is a word you just missed. */
export const BOX_INTERVAL_DAYS = [1, 1, 3, 7, 14, 30] as const
export const TOP_BOX = BOX_INTERVAL_DAYS.length - 1
/** A word in this box or higher counts as learned. */
export const LEARNED_BOX = 3
/** At most this many never-seen words join one study session, so a session stays short. */
export const NEW_WORDS_PER_SESSION = 10

export interface WordCard {
  id: string
  chapterId: ChapterId
  /** The Korean word or phrase, exactly as in the lesson. */
  ko: string
  en: string
  /** The vocabulary group it came from, shown as a hint. */
  groupKo: string
  groupEn: string
}

export interface CardState {
  box: number
  reviewCount: number
  lastReviewedAt: string
  /** The local calendar day (YYYY-MM-DD) from which the word is due again. */
  dueOn: string
}

/** Stable id for a word: chapter plus the Korean text. Changing a word's Korean starts it fresh. */
export function cardId(chapterId: string, ko: string): string {
  return `${chapterId}:${ko}`
}

/** Every vocabulary item in a lesson, in lesson order, as a flashcard. */
export function cardsForLesson(lesson: Lesson): WordCard[] {
  const seen = new Set<string>()
  const cards: WordCard[] = []
  for (const group of lesson.vocabulary) {
    for (const item of group.items) {
      const id = cardId(lesson.chapterId, item.ko)
      if (seen.has(id)) continue
      seen.add(id)
      cards.push({ id, chapterId: lesson.chapterId as ChapterId, ko: item.ko, en: item.en, groupKo: group.titleKo, groupEn: group.titleEn })
    }
  }
  return cards
}

/** The local calendar day of a moment, as YYYY-MM-DD. Due dates use days, not hours, so "due today" means today. */
export function localDay(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function addDays(day: string, days: number): string {
  const [y, m, d] = day.split('-').map(Number)
  return localDay(new Date(y, m - 1, d + days))
}

/** Where each reviewed word stands now. Words never reviewed are not in the map. */
export function cardStates(reviews: readonly ReviewFact[]): Map<string, CardState> {
  const states = new Map<string, CardState>()
  const ordered = [...reviews].sort((a, b) => a.reviewedAt.localeCompare(b.reviewedAt))
  for (const review of ordered) {
    const before = states.get(review.cardId)
    const box = review.result === 'got-it' ? Math.min((before?.box ?? 0) + 1, TOP_BOX) : 0
    states.set(review.cardId, {
      box,
      reviewCount: (before?.reviewCount ?? 0) + 1,
      lastReviewedAt: review.reviewedAt,
      dueOn: addDays(localDay(new Date(review.reviewedAt)), BOX_INTERVAL_DAYS[box]),
    })
  }
  return states
}

export function isDue(state: CardState, now: Date): boolean {
  return state.dueOn <= localDay(now)
}

/** Counts for a set of words or drills. */
export interface WordStats {
  total: number
  /** Reviewed before and due today or earlier. */
  due: number
  /** Never reviewed. */
  fresh: number
  /** In box 3 or higher. */
  learned: number
  /** The earliest day a word that isn't due yet comes back, if any. */
  nextDueOn: string | null
}

export function reviewStats(cards: readonly { id: string }[], reviews: readonly ReviewFact[], now: Date): WordStats {
  const states = cardStates(reviews)
  let due = 0
  let fresh = 0
  let learned = 0
  let nextDueOn: string | null = null
  for (const card of cards) {
    const state = states.get(card.id)
    if (!state) {
      fresh++
      continue
    }
    if (state.box >= LEARNED_BOX) learned++
    if (isDue(state, now)) due++
    else if (nextDueOn === null || state.dueOn < nextDueOn) nextDueOn = state.dueOn
  }
  return { total: cards.length, due, fresh, learned, nextDueOn }
}

/**
 * The cards for one study session: every due word first (the longest-waiting first),
 * then up to `newLimit` words never seen before, in lesson order.
 */
export function buildReviewSession<T extends { id: string }>(
  cards: readonly T[],
  reviews: readonly ReviewFact[],
  now: Date,
  newLimit: number = NEW_WORDS_PER_SESSION,
): T[] {
  const states = cardStates(reviews)
  const due = cards
    .filter((card) => {
      const state = states.get(card.id)
      return state !== undefined && isDue(state, now)
    })
    .sort((a, b) => states.get(a.id)!.dueOn.localeCompare(states.get(b.id)!.dueOn))
  const fresh = cards.filter((card) => !states.has(card.id)).slice(0, newLimit)
  return [...due, ...fresh]
}

/**
 * How many reviewed words are due today in each chapter, for the Dashboard.
 * It needs only the saved reviews, so no chapter content has to download.
 */
export function dueCountsByChapter(reviews: readonly ReviewFact[], now: Date): Map<string, number> {
  const chapterOf = new Map(reviews.map((r) => [r.cardId, r.chapterId]))
  const counts = new Map<string, number>()
  for (const [id, state] of cardStates(reviews)) {
    if (!isDue(state, now)) continue
    const chapterId = chapterOf.get(id)!
    counts.set(chapterId, (counts.get(chapterId) ?? 0) + 1)
  }
  return counts
}
