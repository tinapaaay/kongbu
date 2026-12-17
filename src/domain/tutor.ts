import { z } from 'zod'

export const TUTOR_REPLY_LIMIT = 8
export const tutorSettingsSchema = z.object({
  mode: z.enum(['grammar', 'roleplay']),
  focus: z.string().max(120),
  agentRole: z.string().min(1).max(200),
  learnerGoal: z.string().min(1).max(300),
}).strict()

export const tutorReplySchema = z.object({
  replyKo: z.string().min(1).max(800),
  explanationEn: z.string().max(800).nullable(),
  correction: z.object({
    original: z.string().min(1).max(1000),
    corrected: z.string().min(1).max(1000),
    explanationEn: z.string().min(1).max(500),
    conceptId: z.string().min(1).max(120),
    pattern: z.string().min(1).max(120),
  }).strict().nullable(),
}).strict()
export const tutorTurnSchema = z.object({ user: z.string().min(1).max(1000).nullable(), reply: tutorReplySchema })
/**
 * A turn as saved in learner data. `at` is when the learner sent that reply, so the Dashboard can count it
 * as study that day. Saved from data version 9 on; older turns have none and are never back-dated.
 * It stays on this device: requests to the tutor send turns without it.
 */
export const savedTutorTurnSchema = tutorTurnSchema.extend({ at: z.iso.datetime().optional() })
export const tutorSessionSchema = z.object({
  id: z.string().min(1),
  chapterId: z.string().regex(/^ch([1-9]|[1-5]\d|60)$/),
  startedAt: z.iso.datetime(),
  settings: tutorSettingsSchema,
  turns: z.array(savedTutorTurnSchema).min(1).max(TUTOR_REPLY_LIMIT + 1),
})
export type TutorSettings = z.infer<typeof tutorSettingsSchema>
export type TutorReply = z.infer<typeof tutorReplySchema>
export type TutorTurn = z.infer<typeof tutorTurnSchema>
export type TutorSession = z.infer<typeof tutorSessionSchema>

export const tutorRequestSchema = z.object({
  settings: tutorSettingsSchema,
  context: z.object({
    chapterNumber: z.number().int().min(1).max(60),
    title: z.string().min(1).max(120),
    vocabulary: z.array(z.string().max(120)).max(80),
    grammar: z.array(z.object({
      id: z.string().max(120), pattern: z.string().max(120), explanation: z.string().max(1200),
      // Optional for older deployed clients; new clients send the complete teaching guidance.
      meaning: z.string().max(1200).optional(),
      rules: z.array(z.object({ when: z.string().max(1200), form: z.string().max(1200), example: z.string().max(1200) }).strict()).max(20).optional(),
      notes: z.array(z.string().max(2000)).max(20).optional(),
    }).strict()).max(12),
  }).strict(),
  turns: z.array(tutorTurnSchema).max(TUTOR_REPLY_LIMIT),
  message: z.string().trim().min(1).max(1000).nullable(),
}).strict().superRefine((value, ctx) => {
  const opening = value.turns.length === 0
  if (opening !== (value.message === null)) ctx.addIssue({ code: 'custom', message: 'Start once, then send a learner reply.' })
  if (!opening && value.turns[0].user !== null) ctx.addIssue({ code: 'custom', message: 'Opening turn is missing.' })
  if (value.turns.slice(1).some((t) => t.user === null)) ctx.addIssue({ code: 'custom', message: 'Only the opening turn can omit a learner reply.' })
  if (learnerReplies(value.turns) >= TUTOR_REPLY_LIMIT) ctx.addIssue({ code: 'custom', message: 'This session is complete.' })
})
export type TutorRequest = z.infer<typeof tutorRequestSchema>

export function learnerReplies(turns: TutorTurn[]): number {
  return turns.filter((t) => t.user !== null).length
}

/** Corrections that fit no grammar point of the chapter use one of these instead of a concept id. */
const GENERAL_CORRECTION_CATEGORIES: Record<string, string> = {
  vocabulary: 'Vocabulary',
  'word-order': 'Word order',
  spelling: 'Spelling',
  other: 'Other',
}

/** The name of a general category, or undefined for a concept id. */
export function generalCategoryLabel(conceptId: string): string | undefined {
  return Object.hasOwn(GENERAL_CORRECTION_CATEGORIES, conceptId) ? GENERAL_CORRECTION_CATEGORIES[conceptId] : undefined
}

/** Summaries count observed corrections, never invented "top three" mistakes. `turnIndex` is the turn the example comes from. */
export function summarizeTutor(turns: TutorTurn[]) {
  const groups = new Map<string, { pattern: string; count: number; example: string; tip: string; turnIndex: number }>()
  for (const [turnIndex, turn] of turns.entries()) {
    const c = turn.reply.correction
    if (!c || turn.user === null) continue
    // General categories can contain several distinct mistakes; keep their patterns separate.
    const general = generalCategoryLabel(c.conceptId) !== undefined
    const key = general ? `${c.conceptId}:${c.pattern.trim().toLowerCase()}` : c.conceptId
    const previous = groups.get(key)
    groups.set(key, { pattern: c.pattern, count: (previous?.count ?? 0) + 1, example: c.corrected, tip: c.explanationEn, turnIndex })
  }
  return [...groups.values()].sort((a, b) => b.count - a.count).slice(0, 3)
}
