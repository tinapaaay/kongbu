import { z } from 'zod'
import type { WordCard } from './spacedReview'

/** Where the learner's own cards come from, in place of a chapter id. Review rules treat it like one more chapter. */
export const OWN_CARDS = 'mine'

export const MAX_KOREAN = 100
export const MAX_ENGLISH = 200
/** Keeps the learner's own cards to a small part of the browser's storage. */
export const MAX_OWN_CARDS = 2000

/** One flashcard the learner imported. Its reviews are saved with every other word's, under the same id. */
export const ownCardSchema = z.object({
  /** `mine:${Korean word}`, so importing the same word again finds the same card and its history. */
  id: z.string().min(1),
  ko: z.string().min(1).max(MAX_KOREAN),
  en: z.string().min(1).max(MAX_ENGLISH),
  addedAt: z.iso.datetime(),
})
export type OwnCard = z.infer<typeof ownCardSchema>

export function ownCardId(ko: string): string {
  return `${OWN_CARDS}:${ko}`
}

/** The learner's own cards in the shape flashcard screens use. */
export function ownWordCards(cards: readonly OwnCard[]): WordCard[] {
  return cards.map(({ id, ko, en }) => ({ id, ko, en, chapterId: OWN_CARDS, groupKo: '', groupEn: '' }))
}
