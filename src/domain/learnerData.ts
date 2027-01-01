import { z } from 'zod'
import { savedCorrectionSchema } from './savedCorrections'
import { problemReportSchema } from './problemReports'
import { cardRecordSchema, OWN_CARDS } from './words/ownCards'
import { tutorSessionSchema } from './tutor'
import { chapterIdSchema, choiceIdSchema } from '../content/schemas'

/*
  Learner data: everything that changes as you study.
  Only facts are stored (what you answered, when). Scores, mistakes, and chapter
  status are calculated from these facts, so they can never disagree with each other.
  Milestone 5 saves this to browser storage and uses these schemas to check it on load.
*/

const isoDateTime = z.iso.datetime()

/**
 * chapter-practice: the 10-question practice exam; the only kind that counts toward mastery.
 * concept-review: a short quiz on one concept, started from Mistakes to fix what you missed.
 * guided-study: chapter questions with feedback after each locked first answer; not an exam.
 */
export const sessionTypeSchema = z.enum(['chapter-practice', 'concept-review', 'guided-study'])
export type SessionType = z.infer<typeof sessionTypeSchema>

/** A quiz in progress. Saved after every answer so a refresh resumes exactly here. */
export const activeSessionSchema = z.object({
  id: z.string().min(1),
  type: sessionTypeSchema,
  chapterId: chapterIdSchema,
  /** For a concept review: the concept it practices. */
  conceptId: z.string().min(1).optional(),
  startedAt: isoDateTime,
  questionIds: z.array(z.string()).min(1),
  /** The shuffled display order of choices for each question, fixed for this quiz. */
  choiceOrder: z.record(z.string(), z.array(choiceIdSchema).length(4)),
  answers: z.record(z.string(), choiceIdSchema),
  /** Guided study only: answers already checked and locked, retained across refresh. */
  checkedQuestionIds: z.array(z.string()).optional(),
  durationsMs: z.record(z.string(), z.number().nonnegative()),
  currentIndex: z.number().int().nonnegative(),
})
export type ActiveSession = z.infer<typeof activeSessionSchema>

/*
  Two separate slots for unfinished quizzes, so practice never has to touch a saved exam:
  - the exam slot holds a chapter practice exam (the only kind that counts toward mastery);
  - the practice slot holds guided study or a concept review.
  Each slot holds at most one quiz, and a new quiz never replaces one that is still unfinished.
*/
const examSlotSchema = activeSessionSchema.extend({ type: z.literal('chapter-practice') })
const practiceSlotSchema = activeSessionSchema.extend({ type: z.enum(['concept-review', 'guided-study']) })

export type SessionSlot = 'activeSession' | 'practiceSession'

/** Which slot a quiz of this kind is saved in. */
export function slotFor(type: SessionType): SessionSlot {
  return type === 'chapter-practice' ? 'activeSession' : 'practiceSession'
}

/** Every unfinished quiz, the exam first. */
export function unfinishedSessions(data: Pick<LearnerData, SessionSlot>): ActiveSession[] {
  return [data.activeSession, data.practiceSession].filter((s): s is ActiveSession => s !== null)
}

/** The unfinished quiz with this id, in either slot. */
export function findUnfinished(data: Pick<LearnerData, SessionSlot>, id: string | undefined): ActiveSession | undefined {
  return unfinishedSessions(data).find((s) => s.id === id)
}

/** Questions still being asked in any unfinished exam, practice quiz or mock test. */
export function findOpenQuestionIds(data: Pick<LearnerData, SessionSlot | 'mockSession'>): Set<string> {
  return new Set([data.activeSession, data.practiceSession, data.mockSession].flatMap((s) => s?.questionIds ?? []))
}

/** A submitted quiz. The score is stored as a convenience; attempts remain the source of truth. */
export const completedSessionSchema = z.object({
  id: z.string().min(1),
  type: sessionTypeSchema,
  chapterId: chapterIdSchema,
  /** For a concept review: the concept it practices. */
  conceptId: z.string().min(1).optional(),
  startedAt: isoDateTime,
  submittedAt: isoDateTime,
  serverReceivedAt: isoDateTime.optional(),
  questionIds: z.array(z.string()).min(1),
  choiceOrder: z.record(z.string(), z.array(choiceIdSchema).length(4)),
  correctCount: z.number().int().nonnegative(),
  totalCount: z.number().int().positive(),
})
export type CompletedSession = z.infer<typeof completedSessionSchema>

/*
  Mock test: a timed quiz mixing several chapters (issue #24). It is kept apart from chapter quizzes on purpose:
  it has no single chapter, its own save slot, and its results never count toward a chapter's practice-exam score.
  Each answer is still saved as a normal attempt with the question's own chapter and concept, so missed questions
  show up in Mistakes and the results can be broken down by chapter.
*/

/** An unfinished mock test. Saved after every answer. The deadline is saved, not a countdown, so the clock keeps running while the app is closed. */
export const mockSessionSchema = z.object({
  id: z.string().min(1),
  /** The chapters the learner chose, in chapter order. */
  chapterIds: z.array(chapterIdSchema).min(1),
  startedAt: isoDateTime,
  /** When time runs out. Remaining time is always worked out from this and the current clock. */
  deadline: isoDateTime,
  questionIds: z.array(z.string()).min(1),
  choiceOrder: z.record(z.string(), z.array(choiceIdSchema).length(4)),
  answers: z.record(z.string(), choiceIdSchema),
  durationsMs: z.record(z.string(), z.number().nonnegative()),
  currentIndex: z.number().int().nonnegative(),
})
export type MockSession = z.infer<typeof mockSessionSchema>

/** A submitted mock test. Its answers are in `attempts` under the same session id. */
export const mockResultSchema = z.object({
  id: z.string().min(1),
  chapterIds: z.array(chapterIdSchema).min(1),
  startedAt: isoDateTime,
  deadline: isoDateTime,
  /** When it was submitted, or the deadline if time ran out first. */
  submittedAt: isoDateTime,
  /** True when time ran out and the test submitted itself. */
  timedOut: z.boolean(),
  questionIds: z.array(z.string()).min(1),
  choiceOrder: z.record(z.string(), z.array(choiceIdSchema).length(4)),
  correctCount: z.number().int().nonnegative(),
  totalCount: z.number().int().positive(),
})
export type MockResult = z.infer<typeof mockResultSchema>

/** One answered (or skipped) question. Never edited after it is saved. */
export const attemptSchema = z.object({
  id: z.string().min(1),
  sessionId: z.string().min(1),
  questionId: z.string().min(1),
  /** null means the question was left unanswered. */
  selectedChoiceId: choiceIdSchema.nullable(),
  /** Copied from the answer key at submission, so later edits to a question can't rewrite history. */
  correctChoiceId: choiceIdSchema,
  isCorrect: z.boolean(),
  chapterId: chapterIdSchema,
  conceptId: z.string().min(1),
  answeredAt: isoDateTime,
  serverReceivedAt: isoDateTime.optional(),
  durationMs: z.number().nonnegative().optional(),
})
export type Attempt = z.infer<typeof attemptSchema>

export const chapterVisitSchema = z.object({
  firstAt: isoDateTime,
  lastAt: isoDateTime,
})
export type ChapterVisit = z.infer<typeof chapterVisitSchema>

/** Where a flashcard comes from: a chapter, or the learner's own imported cards (version 13). */
const cardSourceSchema = z.union([chapterIdSchema, z.literal(OWN_CARDS)])

/**
 * One flashcard answer: "got it" or "again". Never edited after it is saved.
 * When a word is due next is calculated from these facts (see domain/words/spacedReview.ts).
 */
export const wordReviewSchema = z.object({
  id: z.string().min(1),
  /** `${chapterId}:${Korean word}`, e.g. "ch11:빨래하다", or `mine:${Korean word}` for an imported card. */
  cardId: z.string().min(1),
  chapterId: cardSourceSchema,
  result: z.enum(['again', 'got-it']),
  reviewedAt: isoDateTime,
  /** When the learner's account received it. Missing means not sent yet (version 15). */
  serverReceivedAt: isoDateTime.optional(),
})
export type WordReview = z.infer<typeof wordReviewSchema>

/** One form-drill answer: the form chosen and whether it was right. Never edited after it is saved. */
export const drillReviewSchema = z.object({
  id: z.string().min(1),
  drillId: z.string().min(1),
  chapterId: chapterIdSchema,
  conceptId: z.string().min(1),
  /** The form picked, or the text typed (tidied, as it was checked). */
  chosen: z.string().min(1),
  correct: z.boolean(),
  reviewedAt: isoDateTime,
  /**
   * 'typed' when the form was typed rather than chosen (issue #23); missing means chosen.
   * An optional field, not a new saved-data version (ADR-004): a review without it is still a valid review, and if an
   * older tab drops it, only the word "typed" is lost; the answer, its result and the schedule stay the same.
   */
  mode: z.literal('typed').optional(),
  /** When the learner's account received it. Missing means not sent yet (version 15). */
  serverReceivedAt: isoDateTime.optional(),
})
export type DrillReview = z.infer<typeof drillReviewSchema>

/** One listening answer. Never edited after it is saved. */
export const listeningAnswerSchema = z.object({
  id: z.string().min(1),
  itemId: z.string().min(1),
  chapterId: chapterIdSchema,
  correct: z.boolean(),
  /** By ear, with the script open, or without hearing or reading it. Only answers by ear are a listening result. */
  by: z.enum(['listening', 'script', 'neither']),
  answeredAt: isoDateTime,
  /**
   * When the learner's account received it. Missing means not sent yet. Optional, without a new saved-data version
   * (docs/ADR-004): if an older app tab drops it, the answer is only sent again, and the server keeps the first copy.
   */
  serverReceivedAt: isoDateTime.optional(),
})
export type ListeningAnswer = z.infer<typeof listeningAnswerSchema>

/**
 * Reviews older than about two months, folded into one record per word or drill (compaction).
 * Keyed by card id or drill id. Scheduling starts here and replays only the newer facts.
 */
export const reviewSummarySchema = z.object({
  chapterId: cardSourceSchema,
  box: z.number().int().min(0).max(5),
  reviewCount: z.number().int().positive(),
  lastReviewedAt: isoDateTime,
})
export type ReviewSummaryRecord = z.infer<typeof reviewSummarySchema>

export const visitRecordSchema = z.object({
  id: z.string().min(1), chapterId: chapterIdSchema, firstAt: isoDateTime, lastAt: isoDateTime,
  serverReceivedAt: isoDateTime.optional(),
})
export type VisitRecord = z.infer<typeof visitRecordSchema>

export const learnerDataSchema = z.object({
  schemaVersion: z.literal(17),
  chapterVisits: z.record(z.string(), chapterVisitSchema),
  visitRecords: z.array(visitRecordSchema),
  /** The unfinished practice exam, if any. */
  activeSession: examSlotSchema.nullable(),
  /** The unfinished guided study or concept review, if any. Kept apart so it never replaces an exam. */
  practiceSession: practiceSlotSchema.nullable(),
  sessions: z.array(completedSessionSchema),
  /** The unfinished mock test, if any. Its own slot, so it never replaces a chapter exam or practice. */
  mockSession: mockSessionSchema.nullable(),
  /** Submitted mock tests, oldest first. */
  mockResults: z.array(mockResultSchema),
  attempts: z.array(attemptSchema),
  /** Flashcard answers, oldest first. */
  wordReviews: z.array(wordReviewSchema),
  /** Form-drill answers, oldest first. */
  drillReviews: z.array(drillReviewSchema),
  /** Older flashcard answers, folded into one record per word. */
  wordSummaries: z.record(z.string(), reviewSummarySchema),
  /** Older form-drill answers, folded into one record per drill. */
  drillSummaries: z.record(z.string(), reviewSummarySchema),
  /** AI conversations and suggested corrections, separate from exam attempts. */
  tutorSessions: z.array(tutorSessionSchema),
  /** AI corrections the learner chose to practice, oldest first. Never counted as answers, mistakes or mastery. */
  savedCorrections: z.array(savedCorrectionSchema),
  /** Problems the learner reported in the content, oldest first. They stay on this device and in backups. */
  problemReports: z.array(problemReportSchema),
  /** Listening answers, oldest first. They never count toward mastery or mistakes. */
  listeningAnswers: z.array(listeningAnswerSchema),
  /** Flashcards the learner imported or removed, as records that only grow; read them with ownCards(). Reviews are in wordReviews like any other word's. */
  cardRecords: z.array(cardRecordSchema),
  /** When a backup file was last downloaded. null means never. */
  lastBackupAt: isoDateTime.nullable(),
  /**
   * Until when the Dashboard's backup reminder stays hidden ("Remind me later"). Optional, without a new saved-data
   * version (docs/ADR-004): missing means "not hidden", and if an older app tab drops it, the reminder only comes back early.
   */
  backupReminderSnoozedUntil: isoDateTime.optional(),
})
export type LearnerData = z.infer<typeof learnerDataSchema>

/** A brand-new learner: no visits, no quizzes, no attempts, no flashcard or drill reviews. */
export function emptyLearnerData(): LearnerData {
  return {
    schemaVersion: 17,
    visitRecords: [],
    chapterVisits: {},
    activeSession: null,
    practiceSession: null,
    sessions: [],
    mockSession: null,
    mockResults: [],
    attempts: [],
    wordReviews: [],
    drillReviews: [],
    wordSummaries: {},
    drillSummaries: {},
    tutorSessions: [],
    savedCorrections: [],
    problemReports: [],
    listeningAnswers: [],
    cardRecords: [],
    lastBackupAt: null,
  }
}
