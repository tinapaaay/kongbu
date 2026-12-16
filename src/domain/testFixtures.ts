/** Small builders shared by domain tests. Not used by the app itself. */
import type { TutorSession } from './tutor'
import type { ChapterId, ChoiceId } from '../content/schemas'
import type { Attempt, CompletedSession } from './learnerData'

let attemptCounter = 0

export function makeAttempt(overrides: Partial<Attempt> & Pick<Attempt, 'questionId' | 'isCorrect'>): Attempt {
  attemptCounter++
  const correctChoiceId: ChoiceId = overrides.correctChoiceId ?? 'a'
  return {
    id: `attempt-${attemptCounter}`,
    sessionId: 'session-1',
    selectedChoiceId: overrides.isCorrect ? correctChoiceId : 'b',
    correctChoiceId,
    chapterId: 'ch11',
    conceptId: 'grammar.eul-geyo',
    answeredAt: '2026-11-20T03:00:00.000Z',
    ...overrides,
  }
}

export function makeSession(
  overrides: Partial<CompletedSession> & Pick<CompletedSession, 'correctCount' | 'totalCount'>,
): CompletedSession {
  return {
    id: 'session-1',
    type: 'chapter-practice',
    chapterId: 'ch11' as ChapterId,
    startedAt: '2026-11-20T02:50:00.000Z',
    submittedAt: '2026-11-20T03:00:00.000Z',
    questionIds: ['ch11-q001'],
    choiceOrder: { 'ch11-q001': ['a', 'b', 'c', 'd'] },
    ...overrides,
  }
}

/** ISO timestamp n minutes after a fixed start, for ordering attempts in time. */
export function minutes(n: number): string {
  return new Date(Date.UTC(2026, 10, 20, 0, n)).toISOString()
}

/** A Chapter 16 role-play with two corrections: turn 1 is a general one, turn 2 belongs to a grammar point. Not real AI output. */
export function makeTutorSession(overrides: Partial<TutorSession> = {}): TutorSession {
  const reply = { replyKo: '어떤 집을 찾으세요?', explanationEn: null, correction: null }
  return {
    id: 'tutor-1',
    chapterId: 'ch16',
    startedAt: '2026-12-01T06:00:00.000Z',
    settings: { mode: 'roleplay', focus: '', agentRole: '부동산 직원', learnerGoal: '저렴한 원룸 찾기' },
    turns: [
      { user: null, reply },
      {
        user: '회사 가까워요.',
        reply: { ...reply, correction: { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use the reference-location particle.', conceptId: 'other', pattern: 'Location particle' } },
      },
      {
        user: '원룸을 찾고 싶다요.',
        reply: { ...reply, correction: { original: '찾고 싶다요', corrected: '찾고 싶어요.', explanationEn: 'Say 싶어요 in polite speech.', conceptId: 'grammar.go-sipda', pattern: '-고 싶다' } },
      },
    ],
    ...overrides,
  }
}
