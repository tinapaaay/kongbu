import { z } from 'zod'
import type { WordCard } from './spacedReview'

/** Where the learner's own cards come from, in place of a chapter id. Review rules treat it like one more chapter. */
export const OWN_CARDS = 'mine'

export const MAX_KOREAN = 100
export const MAX_ENGLISH = 200
/** Keeps the learner's own cards to a small part of the browser's storage. */
export const MAX_OWN_CARDS = 2000

/** One flashcard of the learner's own, as screens show it. Its reviews are saved with every other word's, under the same id. */
export interface OwnCard {
  /** `mine:${Korean word}`, so importing the same word again finds the same card and its history. */
  id: string
  ko: string
  en: string
  addedAt: string
}

/**
 * What is saved and synced: one record for each card added and one for each card removed. Records are never edited or
 * deleted (cloud rows can't be), so devices combine them by id, in any order, and end up with the same cards without
 * comparing clocks. A removal names the exact card it removes, so a word imported again later is a new card and stays.
 */
export const cardRecordSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('added'),
    id: z.string().min(1),
    ko: z.string().min(1).max(MAX_KOREAN),
    en: z.string().min(1).max(MAX_ENGLISH),
    addedAt: z.iso.datetime(),
    /** Place within its import, so every device lists the cards in the file's order. */
    position: z.number().int().nonnegative(),
    serverReceivedAt: z.iso.datetime().optional(),
  }),
  z.object({
    kind: z.literal('removed'),
    /** `removed:${cardRecordId}`: two devices removing the same card write the same record. */
    id: z.string().min(1),
    cardRecordId: z.string().min(1),
    serverReceivedAt: z.iso.datetime().optional(),
  }),
])
export type CardRecord = z.infer<typeof cardRecordSchema>
type AddedCard = Extract<CardRecord, { kind: 'added' }>

export function ownCardId(ko: string): string {
  return `${OWN_CARDS}:${ko}`
}

/**
 * The same time and text always give the same id, so upgrading old saved data or restoring one backup twice never
 * makes copies. The text goes in as a short code because ids are sent in web addresses.
 */
export function cardRecordId({ ko, en, addedAt }: { ko: string; en: string; addedAt: string }): string {
  return `card:${addedAt}:${textCode(`${ko}\n${en}`)}`
}

/** FNV-1a run twice from different starts: 64 bits, only to tell texts apart (not a security feature). */
function textCode(text: string): string {
  return [0x811c9dc5, 0x9dc5811c]
    .map((start) => {
      let hash = start
      for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193)
      return (hash >>> 0).toString(36)
    })
    .join('-')
}

/** Cards added and not removed, oldest first. A word added on two devices can be here twice. */
function liveRecords(records: readonly CardRecord[]): AddedCard[] {
  const removed = new Set(records.map((r) => (r.kind === 'removed' ? r.cardRecordId : '')))
  return records
    .filter((r): r is AddedCard => r.kind === 'added' && !removed.has(r.id))
    .sort((a, b) => a.addedAt.localeCompare(b.addedAt) || a.position - b.position || a.id.localeCompare(b.id))
}

/** The learner's cards now, one per word. If two devices added the same word, the one added first is shown on both. */
export function ownCards({ cardRecords }: { cardRecords: readonly CardRecord[] }): OwnCard[] {
  const cards = new Map<string, OwnCard>()
  for (const { ko, en, addedAt } of liveRecords(cardRecords)) {
    const id = ownCardId(ko)
    if (!cards.has(id)) cards.set(id, { id, ko, en, addedAt })
  }
  return [...cards.values()]
}

/** Records for cards whose word isn't here yet. Words already here are left as they are. */
export function addCards(records: readonly CardRecord[], cards: readonly (Omit<OwnCard, 'id'> & { position?: number })[]): CardRecord[] {
  const words = new Set(liveRecords(records).map((r) => r.ko))
  const used = new Set(records.map((r) => r.id))
  const next = [...records]
  cards.forEach(({ ko, en, addedAt, position }, index) => {
    if (words.has(ko)) return
    words.add(ko)
    let at = addedAt
    // This exact card was removed before, and a removal is for good: count this as a new card, added a moment later.
    while (used.has(cardRecordId({ ko, en, addedAt: at }))) at = new Date(Date.parse(at) + 1).toISOString()
    const record = cardRecordSchema.parse({ kind: 'added', id: cardRecordId({ ko, en, addedAt: at }), ko, en, addedAt: at, position: position ?? index })
    used.add(record.id)
    next.push(record)
  })
  return next
}

/** Removes a word: every card added for it so far, on this device or another. */
export function removeCard(records: readonly CardRecord[], id: string): CardRecord[] {
  const gone = liveRecords(records).filter((r) => ownCardId(r.ko) === id)
  return [...records, ...gone.map((r): CardRecord => ({ kind: 'removed', id: `removed:${r.id}`, cardRecordId: r.id }))]
}

/** A restored backup only adds: its cards come back even if they were removed here, and its removals change nothing here. */
export function restoreCards(records: readonly CardRecord[], backup: readonly CardRecord[]): CardRecord[] {
  return addCards(records, liveRecords(backup))
}

/** The learner's own cards in the shape flashcard screens use. */
export function ownWordCards(cards: readonly OwnCard[]): WordCard[] {
  return cards.map(({ id, ko, en }) => ({ id, ko, en, chapterId: OWN_CARDS, groupKo: '', groupEn: '' }))
}
