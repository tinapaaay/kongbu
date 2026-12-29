import { describe, expect, it } from 'vitest'
import { emptyLearnerData, type LearnerData } from '../learnerData'
import { makeAttempt, makeSession } from '../testFixtures'
import { weekActivity, weekTotals } from './activity'
import { weakConcepts } from './mistakes'
import { longestOpenConcepts, repeatedExams, scoreHistory, studyDaysByWeek, TREND_WEEKS, weakConceptsByWeek } from './trends'

// Local times on purpose: weeks follow the learner's own calendar. Wednesday 16 December 2026.
const now = new Date(2026, 11, 16, 12)
const on = (month: number, day: number, hour = 12) => new Date(2026, month - 1, day, hour).toISOString()
const data = (overrides: Partial<LearnerData>): LearnerData => ({ ...emptyLearnerData(), ...overrides })
const values = (points: { value: number }[]) => points.map((p) => p.value)

describe('a new learner', () => {
  it('has no trend of any kind, not a row of zeros', () => {
    const empty = data({})
    expect(scoreHistory(empty, 'exam')).toEqual([])
    expect(scoreHistory(empty, 'mock')).toEqual([])
    expect(studyDaysByWeek(empty, now)).toEqual([])
    expect(weakConceptsByWeek([], now)).toEqual([])
    expect(longestOpenConcepts([])).toEqual([])
  })
})

describe('scores', () => {
  const session = (id: string, day: number, correctCount: number, more = {}) =>
    makeSession({ id, submittedAt: on(12, day), correctCount, totalCount: 10, ...more })

  it('counts practice exams only, oldest first', () => {
    const d = data({ sessions: [session('b', 5, 8), session('a', 1, 6), session('review', 3, 1, { type: 'concept-review' }), session('guided', 4, 2, { type: 'guided-study' })] })
    expect(scoreHistory(d, 'exam').map((p) => [p.id, p.correct])).toEqual([['a', 6], ['b', 8]])
  })

  it('compares the first and latest exam of a chapter taken more than once, even when the score fell', () => {
    const exams = scoreHistory(data({ sessions: [session('a', 1, 9), session('b', 2, 5), session('c', 3, 7), session('other', 4, 10, { chapterId: 'ch16' })] }), 'exam')
    expect(repeatedExams(exams)).toMatchObject([{ chapterId: 'ch11', times: 3, first: { correct: 9 }, latest: { correct: 7 } }])
  })
})

describe('study days by week', () => {
  it('starts at the first week with study, shows a missed week as 0, and agrees with the Dashboard', () => {
    const d = data({
      attempts: [makeAttempt({ questionId: 'q1', isCorrect: true, answeredAt: on(11, 30, 1) }), makeAttempt({ questionId: 'q2', isCorrect: true, answeredAt: on(12, 6, 23) })],
      wordReviews: [{ id: 'r', cardId: 'ch11:x', chapterId: 'ch11', result: 'got-it', reviewedAt: on(12, 15) }],
    })
    expect(studyDaysByWeek(d, now)).toEqual([
      { weekStart: '2026-11-30', value: 2 },
      { weekStart: '2026-12-07', value: 0 },
      { weekStart: '2026-12-14', value: 1 },
    ])
    expect(studyDaysByWeek(d, now).at(-1)!.value).toBe(weekTotals(weekActivity(d, now)).studyDays)
  })

  it('goes back 8 weeks at most, all within the 60 days flashcard answers are kept', () => {
    const d = data({ attempts: [makeAttempt({ questionId: 'q1', isCorrect: true, answeredAt: on(1, 5) })] })
    const weeks = studyDaysByWeek(d, new Date(2026, 11, 20, 23, 59)) // Sunday, the longest a week can be
    expect(weeks).toHaveLength(TREND_WEEKS)
    const [y, m, day] = weeks[0].weekStart.split('-').map(Number)
    expect((new Date(2026, 11, 20, 23, 59).getTime() - new Date(y, m - 1, day).getTime()) / 86_400_000).toBeLessThan(60)
  })
})

describe('weak concepts by week', () => {
  const missed = makeAttempt({ questionId: 'q1', conceptId: 'a', sessionId: 's1', isCorrect: false, answeredAt: on(12, 1) })
  const missedB = makeAttempt({ questionId: 'q2', conceptId: 'b', sessionId: 's1', isCorrect: false, answeredAt: on(12, 1) })
  const fixed = makeAttempt({ questionId: 'q1', conceptId: 'a', sessionId: 's2', isCorrect: true, answeredAt: on(12, 9) })

  it('counts a concept from the week it was missed until the week it was fixed', () => {
    expect(values(weakConceptsByWeek([missed, missedB], now))).toEqual([2, 2, 2])
    expect(values(weakConceptsByWeek([missed, missedB, fixed], now))).toEqual([2, 1, 1])
  })

  it('counts a concept once however many questions were missed, and matches the Mistakes page now', () => {
    const again = makeAttempt({ questionId: 'q3', conceptId: 'a', sessionId: 's3', isCorrect: false, answeredAt: on(12, 15) })
    const attempts = [missed, missedB, fixed, again]
    expect(values(weakConceptsByWeek(attempts, now))).toEqual([2, 1, 2])
    expect(weakConcepts(attempts)).toHaveLength(2)
    expect(longestOpenConcepts(attempts)).toEqual([{ conceptId: 'b', since: on(12, 1) }, { conceptId: 'a', since: on(12, 15) }])
  })
})
