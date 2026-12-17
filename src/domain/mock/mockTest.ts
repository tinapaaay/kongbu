import type { ChapterId, ChoiceId, Question } from '../../content/schemas'
import type { Attempt, MockResult, MockSession } from '../learnerData'
import { defaultMakeId, defaultRandom, shuffle, type MakeId, type Random } from '../random'

/**
 * Mock test defaults (issue #24). These are Kongbu's own practice choices, not the official EPS-TOPIK format:
 * 20 reading questions in 25 minutes, about 75 seconds a question.
 */
export const MOCK_SIZE = 20
export const MOCK_MINUTES = 25

const CHOICE_IDS: ChoiceId[] = ['a', 'b', 'c', 'd']

export interface BuildMockInput {
  /** The chapters to draw from. */
  chapterIds: ChapterId[]
  /** Every question loaded for those chapters. Questions from other chapters are ignored. */
  questions: Question[]
  now: Date
  size?: number
  minutes?: number
  random?: Random
  makeId?: MakeId
}

export type BuildMockResult =
  | { ok: true; session: MockSession }
  | { ok: false; reason: 'no-chapters' }
  | { ok: false; reason: 'not-enough-questions'; available: number; needed: number }

/**
 * Picks a fair sample, not a personal one: unlike a chapter quiz, past mistakes don't come first.
 * Chapters take turns, and inside each chapter its concepts take turns, so every chosen chapter and as many of its
 * concepts as possible are covered. No question appears twice. The final order and each question's choices are shuffled.
 */
export function buildMockSession(input: BuildMockInput): BuildMockResult {
  const size = input.size ?? MOCK_SIZE
  const minutes = input.minutes ?? MOCK_MINUTES
  const random = input.random ?? defaultRandom
  const makeId = input.makeId ?? defaultMakeId
  const chapterIds = [...new Set(input.chapterIds)].sort(byChapterNumber)
  if (chapterIds.length === 0) return { ok: false, reason: 'no-chapters' }

  const unique = new Map<string, Question>()
  const chosenChapters = new Set<string>(chapterIds)
  for (const q of input.questions) if (chosenChapters.has(q.chapterId)) unique.set(q.id, q)
  if (unique.size < size) return { ok: false, reason: 'not-enough-questions', available: unique.size, needed: size }

  // One queue per chapter, in which concepts take turns.
  const queues = chapterIds.map((chapterId) => conceptTurns([...unique.values()].filter((q) => q.chapterId === chapterId), random))
  const chosen: Question[] = []
  // Start with a random chapter, so with many chapters the extra questions don't always go to the lowest numbers.
  let turn = Math.floor(random() * queues.length)
  while (chosen.length < size) {
    const queue = queues[turn % queues.length]
    const next = queue.shift()
    if (next) chosen.push(next)
    turn++
  }

  const questionIds = shuffle(chosen, random).map((q) => q.id)
  const choiceOrder: Record<string, ChoiceId[]> = {}
  for (const id of questionIds) choiceOrder[id] = shuffle(CHOICE_IDS, random)
  return {
    ok: true,
    session: {
      id: makeId(),
      chapterIds,
      startedAt: input.now.toISOString(),
      deadline: new Date(input.now.getTime() + minutes * 60_000).toISOString(),
      questionIds,
      choiceOrder,
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    },
  }
}

/** A chapter's questions ordered so its concepts take turns: one from each concept, then a second from each, and so on. */
function conceptTurns(questions: Question[], random: Random): Question[] {
  const byConcept = new Map<string, Question[]>()
  for (const q of shuffle(questions, random)) byConcept.set(q.conceptId, [...(byConcept.get(q.conceptId) ?? []), q])
  const groups = shuffle([...byConcept.values()], random)
  const ordered: Question[] = []
  for (let round = 0; ordered.length < questions.length; round++) {
    for (const group of groups) if (group[round]) ordered.push(group[round])
  }
  return ordered
}

/** Milliseconds left, never below zero. Always worked out from the saved deadline, so a reload or a closed app can't stop the clock. */
export function remainingMs(session: Pick<MockSession, 'deadline'>, now: Date): number {
  return Math.max(0, Date.parse(session.deadline) - now.getTime())
}

/** "24:59". Rounds up, so the clock shows 0:00 only when time is really up. */
export function formatClock(ms: number): string {
  const seconds = Math.ceil(ms / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export interface ScoredMock {
  result: MockResult
  attempts: Attempt[]
}

/**
 * Scores a mock test against the answer key. Unanswered questions count as wrong (selectedChoiceId null).
 * If time ran out before submitting (the app was closed, say), the test is dated at its deadline: answers can't
 * have been given after it, and a late submit must not count as study on a later day.
 */
export function scoreMock(
  session: MockSession,
  questionsById: ReadonlyMap<string, Question>,
  now: Date,
  makeId: MakeId = defaultMakeId,
): ScoredMock {
  const timedOut = remainingMs(session, now) === 0
  const submittedAt = timedOut ? session.deadline : now.toISOString()
  const attempts: Attempt[] = session.questionIds.map((questionId) => {
    const question = questionsById.get(questionId)
    if (!question) throw new Error(`Cannot score: question "${questionId}" no longer exists`)
    const selected = session.answers[questionId] ?? null
    const duration = session.durationsMs[questionId]
    return {
      id: makeId(),
      sessionId: session.id,
      questionId,
      selectedChoiceId: selected,
      correctChoiceId: question.correctChoiceId,
      isCorrect: selected === question.correctChoiceId,
      chapterId: question.chapterId,
      conceptId: question.conceptId,
      answeredAt: submittedAt,
      ...(duration !== undefined ? { durationMs: duration } : {}),
    }
  })
  return {
    result: {
      id: session.id,
      chapterIds: [...session.chapterIds],
      startedAt: session.startedAt,
      deadline: session.deadline,
      submittedAt,
      timedOut,
      questionIds: [...session.questionIds],
      choiceOrder: session.choiceOrder,
      correctCount: attempts.filter((a) => a.isCorrect).length,
      totalCount: attempts.length,
    },
    attempts,
  }
}

export interface ChapterScore {
  chapterId: string
  correct: number
  total: number
}

/** Right answers per chapter, using each answer's own chapter, in chapter order. */
export function scoresByChapter(attempts: Attempt[]): ChapterScore[] {
  const byChapter = new Map<string, ChapterScore>()
  for (const a of attempts) {
    const row = byChapter.get(a.chapterId) ?? { chapterId: a.chapterId, correct: 0, total: 0 }
    row.total++
    if (a.isCorrect) row.correct++
    byChapter.set(a.chapterId, row)
  }
  return [...byChapter.values()].sort((x, y) => byChapterNumber(x.chapterId, y.chapterId))
}

/** Chapter order by number ("ch9" before "ch10"), not alphabetical. */
export function byChapterNumber(x: string, y: string): number {
  return Number(x.slice(2)) - Number(y.slice(2))
}
