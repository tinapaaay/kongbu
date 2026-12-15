import { z } from 'zod'
import { chapterIdSchema } from '../content/schemas'
import { tutorReplySchema, tutorSettingsSchema, type TutorSession } from './tutor'

/*
  Corrections the learner chose to keep from AI practice (issue #22).
  Each one is a full copy, so it keeps working if its conversation is ever gone.
  It stays an AI suggestion: nothing here creates an attempt, fixes a mistake, counts toward mastery or changes study content.
*/

const correctionShape = tutorReplySchema.shape.correction.unwrap().shape

/** The learner's own wording, kept beside the AI's so the two are never confused. */
export const correctionEditSchema = z.object({
  corrected: z.string().trim().min(1).max(1000),
  /** May be empty: the learner can remove an explanation that is wrong. */
  explanationEn: z.string().trim().max(500),
  editedAt: z.iso.datetime(),
})
export type CorrectionEdit = z.infer<typeof correctionEditSchema>

export const savedCorrectionSchema = z.object({
  /** Worked out from the conversation and turn (see correctionId), so the same correction can only be saved once. */
  id: z.string().min(1),
  chapterId: chapterIdSchema,
  savedAt: z.iso.datetime(),
  /** Where it came from. The date and mode are copied, so they can be shown without the conversation. */
  source: z.object({
    sessionId: z.string().min(1),
    turnIndex: z.number().int().positive(),
    startedAt: z.iso.datetime(),
    mode: tutorSettingsSchema.shape.mode,
  }),
  /** What the learner wrote, then the AI's suggestion. Never changed after saving. */
  original: correctionShape.original,
  corrected: correctionShape.corrected,
  explanationEn: correctionShape.explanationEn,
  conceptId: correctionShape.conceptId,
  pattern: correctionShape.pattern,
  /** Present only while the learner's version differs from the AI's. */
  edit: correctionEditSchema.optional(),
})
export type SavedCorrection = z.infer<typeof savedCorrectionSchema>

/** One turn has at most one correction, so conversation + turn names it. */
export function correctionId(sessionId: string, turnIndex: number): string {
  return `${sessionId}:${turnIndex}`
}

/** A copy of the correction in this turn, ready to save. null when the turn has none. */
export function correctionFromTurn(session: TutorSession, turnIndex: number, now: Date): SavedCorrection | null {
  const turn = session.turns[turnIndex]
  if (!turn || turn.user === null || !turn.reply.correction) return null
  return {
    id: correctionId(session.id, turnIndex),
    chapterId: session.chapterId as SavedCorrection['chapterId'],
    savedAt: now.toISOString(),
    source: { sessionId: session.id, turnIndex, startedAt: session.startedAt, mode: session.settings.mode },
    ...turn.reply.correction,
  }
}

/** The item with the learner's wording. Wording that matches the AI's again is not an edit. */
export function withEdit(item: SavedCorrection, wording: { corrected: string; explanationEn: string }, now: Date): SavedCorrection {
  const { edit: _previous, ...original } = item
  const corrected = wording.corrected.trim()
  const explanationEn = wording.explanationEn.trim()
  if (corrected === item.corrected.trim() && explanationEn === item.explanationEn.trim()) return original
  return { ...original, edit: { corrected, explanationEn, editedAt: now.toISOString() } }
}

/** Whether the conversation this came from is still saved, so a link to it would work. */
export function sourceIsSaved(item: SavedCorrection, sessions: TutorSession[]): boolean {
  return sessions.some((s) => s.id === item.source.sessionId && s.chapterId === item.chapterId)
}
