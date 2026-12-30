import type { ChapterId, Lesson } from '../../content/schemas'
import type { DrillReview, WordReview } from '../learnerData'
import { OWN_CARDS, ownCards, type CardRecord } from './ownCards'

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
  /** The chapter it belongs to, or OWN_CARDS for one the learner imported. */
  chapterId: ChapterId | typeof OWN_CARDS
  /** The Korean word or phrase, exactly as in the lesson. */
  ko: string
  en: string
  /** The vocabulary group it came from. Empty for an imported card. */
  groupKo: string
  groupEn: string
}

export interface CardState {
  chapterId: string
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

/**
 * Old reviews folded into one record per word or drill (see compaction.ts), so saved progress stays small.
 * Scheduling only needs where an item stands, not every answer that got it there.
 */
export interface ReviewSummary {
  chapterId: string
  box: number
  reviewCount: number
  /** The newest review folded in. Facts at or before this time are already counted. */
  lastReviewedAt: string
}

/** Everything known about past reviews: recent facts plus summaries of older ones. */
export interface ReviewHistory {
  facts: readonly ReviewFact[]
  summaries: Readonly<Record<string, ReviewSummary>>
}

/** A plain list of facts is a history with no summaries (handy in tests and small cases). */
export type HistoryInput = ReviewHistory | readonly ReviewFact[]

function asHistory(input: HistoryInput): ReviewHistory {
  return Array.isArray(input) ? { facts: input, summaries: {} } : (input as ReviewHistory)
}

/**
 * Flashcard history from saved progress. Reviews of an own card that was removed stay saved (they were real study, and
 * count if the card is imported again), but are left out here, so a card that is gone is never "due".
 */
export function wordHistory(data: {
  wordReviews: readonly WordReview[]
  wordSummaries: Readonly<Record<string, ReviewSummary>>
  cardRecords: readonly CardRecord[]
}): ReviewHistory {
  const own = new Set(ownCards(data).map((c) => c.id))
  const exists = (id: string, chapterId: string) => chapterId !== OWN_CARDS || own.has(id)
  return {
    facts: data.wordReviews.filter((r) => exists(r.cardId, r.chapterId)),
    summaries: Object.fromEntries(Object.entries(data.wordSummaries).filter(([id, s]) => exists(id, s.chapterId))),
  }
}

/** Form-drill history from saved progress. */
export function drillHistory(data: { drillReviews: readonly DrillReview[]; drillSummaries: Readonly<Record<string, ReviewSummary>> }): ReviewHistory {
  return { facts: factsFromDrills(data.drillReviews), summaries: data.drillSummaries }
}

function dueOnFor(box: number, reviewedAt: string): string {
  return addDays(localDay(new Date(reviewedAt)), BOX_INTERVAL_DAYS[box])
}

/** Where each reviewed item stands now: its summary first, then every newer fact in time order. */
export function cardStates(input: HistoryInput): Map<string, CardState> {
  const { facts, summaries } = asHistory(input)
  const states = new Map<string, CardState>()
  for (const [id, summary] of Object.entries(summaries)) {
    states.set(id, { ...summary, dueOn: dueOnFor(summary.box, summary.lastReviewedAt) })
  }
  const ordered = [...facts].sort((a, b) => a.reviewedAt.localeCompare(b.reviewedAt))
  for (const review of ordered) {
    // Already folded into the summary (for example, an old fact restored from a backup): never count it twice.
    const summary = summaries[review.cardId]
    if (summary && review.reviewedAt <= summary.lastReviewedAt) continue
    const before = states.get(review.cardId)
    const box = review.result === 'got-it' ? Math.min((before?.box ?? 0) + 1, TOP_BOX) : 0
    states.set(review.cardId, {
      chapterId: review.chapterId,
      box,
      reviewCount: (before?.reviewCount ?? 0) + 1,
      lastReviewedAt: review.reviewedAt,
      dueOn: dueOnFor(box, review.reviewedAt),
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
  /** Reviewed at least once but not learned yet (box 0–2). */
  practicing: number
  /** The earliest day a word that isn't due yet comes back, if any. */
  nextDueOn: string | null
  /** How many come back on that day. */
  nextDueCount: number
}

export function reviewStats(cards: readonly { id: string }[], history: HistoryInput, now: Date): WordStats {
  const states = cardStates(history)
  let due = 0
  let fresh = 0
  let learned = 0
  let nextDueOn: string | null = null
  let nextDueCount = 0
  for (const card of cards) {
    const state = states.get(card.id)
    if (!state) {
      fresh++
      continue
    }
    if (state.box >= LEARNED_BOX) learned++
    if (isDue(state, now)) due++
    else if (nextDueOn === null || state.dueOn < nextDueOn) {
      nextDueOn = state.dueOn
      nextDueCount = 1
    } else if (state.dueOn === nextDueOn) nextDueCount++
  }
  return { total: cards.length, due, fresh, learned, practicing: cards.length - fresh - learned, nextDueOn, nextDueCount }
}

/**
 * The cards for one study session: every due word first (the longest-waiting first),
 * then up to `newLimit` words never seen before, in lesson order.
 */
export function buildReviewSession<T extends { id: string }>(
  cards: readonly T[],
  history: HistoryInput,
  now: Date,
  newLimit: number = NEW_WORDS_PER_SESSION,
): T[] {
  const states = cardStates(history)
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
export function dueCountsByChapter(history: HistoryInput, now: Date): Map<string, number> {
  const counts = new Map<string, number>()
  for (const state of cardStates(history).values()) {
    if (!isDue(state, now)) continue
    counts.set(state.chapterId, (counts.get(state.chapterId) ?? 0) + 1)
  }
  return counts
}

/** What one study session changed, for its summary: which items moved up a box, and which became learned. */
export function levelChanges(
  before: ReadonlyMap<string, CardState>,
  after: ReadonlyMap<string, CardState>,
  ids: readonly string[],
): { movedUp: string[]; newlyLearned: string[] } {
  const movedUp: string[] = []
  const newlyLearned: string[] = []
  for (const id of new Set(ids)) {
    const was = before.get(id)?.box ?? -1
    const now = after.get(id)?.box ?? -1
    if (now > was) movedUp.push(id)
    if (now >= LEARNED_BOX && was < LEARNED_BOX) newlyLearned.push(id)
  }
  return { movedUp, newlyLearned }
}
