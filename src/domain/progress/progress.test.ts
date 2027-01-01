import { describe, expect, it } from 'vitest'
import { conceptIdsForChapter } from '../../content'
import { emptyLearnerData, learnerDataSchema, type LearnerData } from '../learnerData'
import { makeAttempt, makeSession, minutes } from '../testFixtures'
import { localDateKey, weekActivity, weekTotals } from './activity'
import { chapterProgress, percent } from './chapterProgress'
import { conceptStats, listMissedQuestions, listMistakes, weakConcepts } from './mistakes'

/** Chapter 11's real concept list, as the screens pass it. */
const CH11_CONCEPTS = conceptIdsForChapter('ch11')
const ch11Progress = (data: LearnerData, conceptIds = CH11_CONCEPTS) => chapterProgress('ch11', data, conceptIds)

const EUL = 'grammar.eul-geyo'
const MUST = 'grammar.a-eo-ya-doeda'

describe('listMissedQuestions', () => {
  const miss = (sessionId: string, at: number) => makeAttempt({ questionId: 'ch11-q004', isCorrect: false, sessionId, answeredAt: minutes(at) })
  const right = (sessionId: string, at: number) => makeAttempt({ questionId: 'ch11-q004', isCorrect: true, sessionId, answeredAt: minutes(at) })

  it('joins repeat misses of one question, keeping the latest, and counts them once', () => {
    const attempts = [miss('s1', 1), miss('s2', 5)]
    expect(listMissedQuestions(attempts)).toEqual([{ attempt: attempts[1], timesMissed: 2, status: 'open' }])
    expect(conceptStats(attempts)[0]).toMatchObject({ total: 2, openMistakes: 1 })
  })

  it('is open again when a fixed question is missed later, and fixed once that miss is fixed too', () => {
    const attempts = [miss('s1', 1), right('s2', 3), miss('s3', 5)]
    expect(listMissedQuestions(attempts)[0].status).toBe('open')
    expect(listMissedQuestions([...attempts, right('s4', 8)])[0]).toMatchObject({ status: 'fixed', fixedAt: minutes(8), timesMissed: 2 })
  })

  it('filters by the latest miss but still counts the earlier ones', () => {
    const attempts = [miss('s1', 1), miss('s2', 5)]
    expect(listMissedQuestions(attempts, { since: new Date(minutes(3)) })[0].timesMissed).toBe(2)
    expect(listMissedQuestions(attempts, { since: new Date(minutes(6)) })).toEqual([])
  })
})

describe('listMistakes', () => {
  it('lists only wrong answers, newest first', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', isCorrect: false, answeredAt: minutes(1) }),
      makeAttempt({ questionId: 'ch11-q005', isCorrect: true, answeredAt: minutes(2) }),
      makeAttempt({ questionId: 'ch11-q006', isCorrect: false, answeredAt: minutes(3) }),
    ]
    expect(listMistakes(attempts).map((m) => m.attempt.questionId)).toEqual(['ch11-q006', 'ch11-q004'])
  })

  it('marks a mistake fixed when the same question is answered correctly in a later quiz', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1), sessionId: 'quiz-1' }),
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(9), sessionId: 'quiz-2' }),
    ]
    expect(listMistakes(attempts)[0]).toMatchObject({ status: 'fixed', fixedAt: minutes(9) })
  })

  it('keeps a mistake open after only one right answer on a different question', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1), sessionId: 'quiz-1' }),
      makeAttempt({ questionId: 'ch11-q017', conceptId: EUL, isCorrect: true, answeredAt: minutes(9), sessionId: 'quiz-2' }),
      // The same other question again is still only one question's worth of evidence.
      makeAttempt({ questionId: 'ch11-q017', conceptId: EUL, isCorrect: true, answeredAt: minutes(20), sessionId: 'quiz-3' }),
    ]
    expect(listMistakes(attempts)[0].status).toBe('open')
  })

  it('marks a mistake fixed after two different questions on the concept are answered correctly later', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1), sessionId: 'quiz-1' }),
      makeAttempt({ questionId: 'ch11-q017', conceptId: EUL, isCorrect: true, answeredAt: minutes(9), sessionId: 'quiz-2' }),
      makeAttempt({ questionId: 'ch11-q006', conceptId: EUL, isCorrect: true, answeredAt: minutes(10), sessionId: 'quiz-2' }),
    ]
    expect(listMistakes(attempts)[0]).toMatchObject({ status: 'fixed', fixedAt: minutes(10) })
  })

  it('does not count a correct answer in the same quiz as a fix', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1), sessionId: 'quiz-1' }),
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(2), sessionId: 'quiz-1' }),
    ]
    expect(listMistakes(attempts)[0].status).toBe('open')
  })

  it('does not let another concept fix a mistake', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1) }),
      makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: true, answeredAt: minutes(9) }),
    ]
    expect(listMistakes(attempts)[0].status).toBe('open')
  })

  it('treats skipped questions as mistakes', () => {
    const skipped = makeAttempt({ questionId: 'ch11-q004', isCorrect: false, selectedChoiceId: null })
    expect(listMistakes([skipped])).toHaveLength(1)
  })

  it('filters by chapter, concept, and date', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1) }),
      makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: false, answeredAt: minutes(5) }),
    ]
    expect(listMistakes(attempts, { conceptId: MUST })).toHaveLength(1)
    expect(listMistakes(attempts, { chapterId: 'ch12' })).toHaveLength(0)
    expect(listMistakes(attempts, { since: new Date(minutes(3)) }).map((m) => m.attempt.conceptId)).toEqual([MUST])
  })
})

describe('conceptStats and weakConcepts', () => {
  const attempts = [
    makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1) }),
    makeAttempt({ questionId: 'ch11-q005', conceptId: EUL, isCorrect: false, answeredAt: minutes(1) }),
    makeAttempt({ questionId: 'ch11-q006', conceptId: EUL, isCorrect: true, answeredAt: minutes(1) }),
    makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: false, answeredAt: minutes(4) }),
    makeAttempt({ questionId: 'ch11-q001', conceptId: 'vocabulary.cleaning', isCorrect: true, answeredAt: minutes(4) }),
  ]

  it('counts correct answers out of total, so sample size is always visible', () => {
    expect(conceptStats(attempts).find((s) => s.conceptId === EUL)).toMatchObject({ correct: 1, total: 3, openMistakes: 2 })
  })

  it('ranks concepts with more open mistakes first, and skips concepts without any', () => {
    expect(weakConcepts(attempts).map((s) => s.conceptId)).toEqual([EUL, MUST])
  })

  it('breaks ties with the most recently missed concept', () => {
    const tie = attempts.filter((a) => a.questionId !== 'ch11-q005')
    expect(weakConcepts(tie).map((s) => s.conceptId)).toEqual([MUST, EUL])
  })

  it('returns nothing for a new learner', () => {
    expect(weakConcepts([])).toEqual([])
  })
})

describe('chapterProgress', () => {
  function data(overrides: Partial<LearnerData>): LearnerData {
    return { ...emptyLearnerData(), ...overrides }
  }

  it('shows a new learner as not started', () => {
    expect(ch11Progress(emptyLearnerData())).toEqual({
      status: 'not-started',
      sessionsCompleted: 0,
      openMistakes: 0,
      conceptsShown: 0,
      conceptsTotal: 8,
    })
  })

  it('shows an opened chapter as visited', () => {
    const visited = data({ chapterVisits: { ch11: { firstAt: minutes(0), lastAt: minutes(0) } } })
    expect(ch11Progress(visited).status).toBe('visited')
  })

  it('does not count an unfinished quiz as practice', () => {
    const active = {
      id: 's',
      type: 'chapter-practice' as const,
      chapterId: 'ch11' as const,
      startedAt: minutes(0),
      questionIds: ['ch11-q001'],
      choiceOrder: {},
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    }
    expect(ch11Progress(data({ activeSession: active })).status).toBe('not-started')
  })

  it('shows a submitted quiz below 80% as practiced', () => {
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 7, totalCount: 10 })] }))
    expect(result).toMatchObject({ status: 'practiced', latestScore: { correct: 7, total: 10 } })
  })

  it('shows 80% or better, no open mistakes, and every concept shown as mastered', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1), sessionId: 'quiz-1' }),
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(9), sessionId: 'quiz-2' }),
      makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: true, answeredAt: minutes(9), sessionId: 'quiz-2' }),
    ]
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 8, totalCount: 10 })], attempts }), [EUL, MUST])
    expect(result).toMatchObject({ status: 'mastered', conceptsShown: 2, conceptsTotal: 2 })
  })

  it('withholds mastery until every concept in the chapter has been answered correctly', () => {
    const attempts = [makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(1) })]
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 10, totalCount: 10 })], attempts }), [EUL, MUST])
    expect(result).toMatchObject({ status: 'practiced', conceptsShown: 1, conceptsTotal: 2 })
  })

  it('never masters a chapter from a mock test: its right answers don’t count as covering a concept', () => {
    const mockResult = {
      id: 'mock-1',
      chapterIds: ['ch11' as const],
      startedAt: minutes(1),
      deadline: minutes(26),
      submittedAt: minutes(9),
      timedOut: false,
      questionIds: ['ch11-q003'],
      choiceOrder: { 'ch11-q003': ['a', 'b', 'c', 'd'] as ('a' | 'b' | 'c' | 'd')[] },
      correctCount: 1,
      totalCount: 1,
    }
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(1), sessionId: 'session-1' }),
      makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: true, answeredAt: minutes(9), sessionId: 'mock-1' }),
    ]
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 10, totalCount: 10 })], mockResults: [mockResult], attempts }), [EUL, MUST])
    expect(result).toMatchObject({ status: 'practiced', conceptsShown: 1, conceptsTotal: 2, sessionsCompleted: 1 })
  })

  it('bases mastery on full practice exams, not short concept reviews', () => {
    const attempts = [
      makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: true, answeredAt: minutes(1), sessionId: 'exam' }),
      makeAttempt({ questionId: 'ch11-q003', conceptId: MUST, isCorrect: true, answeredAt: minutes(1), sessionId: 'exam' }),
    ]
    const sessions = [
      makeSession({ id: 'exam', correctCount: 9, totalCount: 10, submittedAt: minutes(1) }),
      makeSession({ id: 'review', type: 'concept-review', conceptId: EUL, correctCount: 1, totalCount: 3, submittedAt: minutes(5) }),
    ]
    const result = ch11Progress(data({ sessions, attempts }), [EUL, MUST])
    expect(result).toMatchObject({ status: 'mastered', latestScore: { correct: 9, total: 10 }, sessionsCompleted: 2 })
  })

  it('counts a concept review alone as practice', () => {
    const sessions = [makeSession({ id: 'review', type: 'concept-review', conceptId: EUL, correctCount: 1, totalCount: 3 })]
    const result = ch11Progress(data({ sessions }))
    expect(result.status).toBe('practiced')
    expect(result.latestScore).toBeUndefined()
  })

  it('uses the concept list it is given', () => {
    expect(ch11Progress(emptyLearnerData()).conceptsTotal).toBe(8)
  })

  it('withholds mastery while a missed concept is still open', () => {
    const attempts = [makeAttempt({ questionId: 'ch11-q004', conceptId: EUL, isCorrect: false, answeredAt: minutes(1) })]
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 9, totalCount: 10 })], attempts }))
    expect(result).toMatchObject({ status: 'practiced', openMistakes: 1 })
  })

  it('withholds mastery for quizzes shorter than 10 questions', () => {
    const result = ch11Progress(data({ sessions: [makeSession({ correctCount: 5, totalCount: 5 })] }))
    expect(result.status).toBe('practiced')
  })

  it('uses the latest quiz for mastery and reports the best score separately', () => {
    const sessions = [
      makeSession({ id: 'a', correctCount: 9, totalCount: 10, submittedAt: minutes(1) }),
      makeSession({ id: 'b', correctCount: 6, totalCount: 10, submittedAt: minutes(9) }),
    ]
    expect(ch11Progress(data({ sessions }))).toMatchObject({
      status: 'practiced',
      sessionsCompleted: 2,
      latestScore: { correct: 6, total: 10 },
      bestScore: { correct: 9, total: 10 },
    })
  })

  it('ignores other chapters', () => {
    const sessions = [makeSession({ chapterId: 'ch12', correctCount: 10, totalCount: 10 })]
    expect(ch11Progress(data({ sessions })).status).toBe('not-started')
  })

  it('formats whole-number percentages', () => {
    expect(percent({ correct: 7, total: 10 })).toBe(70)
    expect(percent({ correct: 2, total: 3 })).toBe(67)
    expect(percent({ correct: 0, total: 0 })).toBe(0)
  })
})

describe('weekActivity', () => {
  // Local-time dates, so the test works in any time zone. 20 Nov 2026 is a Friday.
  const friday = new Date(2026, 10, 20, 15, 0)
  const at = (day: number, hour = 10) => new Date(2026, 10, day, hour).toISOString()

  const none = { attempts: [], wordReviews: [], drillReviews: [], listeningAnswers: [], tutorSessions: [] }

  it('returns Monday to Sunday of the current week', () => {
    const week = weekActivity(none, friday)
    expect(week.map((d) => d.weekday)).toEqual(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'])
    expect(week[0].date).toBe('2026-11-16')
    expect(week[6].date).toBe('2026-11-22')
  })

  it('counts questions answered on each local day and ignores other weeks', () => {
    const attempts = [
      makeAttempt({ questionId: 'q1', isCorrect: true, answeredAt: at(16) }),
      makeAttempt({ questionId: 'q2', isCorrect: true, answeredAt: at(16, 23) }),
      makeAttempt({ questionId: 'q3', isCorrect: false, answeredAt: at(20) }),
      makeAttempt({ questionId: 'q4', isCorrect: true, answeredAt: at(13) }),
    ]
    expect(weekActivity({ ...none, attempts }, friday).map((d) => d.questions)).toEqual([2, 0, 0, 0, 1, 0, 0])
  })

  it('counts a day with only flashcards or only form drills as a study day, under its own label', () => {
    const week = weekActivity(
      {
        ...none,
        wordReviews: [{ id: 'w1', cardId: 'ch11:빨래하다', chapterId: 'ch11', result: 'got-it', reviewedAt: at(17) }],
        drillReviews: [{ id: 'd1', drillId: 'ch11-d001', chapterId: 'ch11', conceptId: 'grammar.eul-geyo', chosen: 'x', correct: false, reviewedAt: at(18) }],
      },
      friday,
    )
    expect(week[1]).toMatchObject({ questions: 0, words: 1, forms: 0, studied: true })
    expect(week[2]).toMatchObject({ questions: 0, words: 0, forms: 1, studied: true })
    expect(weekTotals(week)).toEqual({ questions: 0, words: 1, forms: 1, listening: 0, aiReplies: 0, studyDays: 2 })
  })

  it('counts listening answers under their own label', () => {
    const answer = { id: 'l1', itemId: 'ch11-l001', chapterId: 'ch11', correct: false, by: 'script' as const, answeredAt: at(18) }
    const week = weekActivity({ ...none, listeningAnswers: [answer, answer] }, friday)
    expect(weekTotals(week)).toEqual({ questions: 0, words: 0, forms: 0, listening: 1, aiReplies: 0, studyDays: 1 })
  })

  it('counts AI replies by their own saved time, never the opening and never an undated older reply', () => {
    const reply = { replyKo: '네', explanationEn: null, correction: null }
    const session = {
      id: 'ai-1',
      chapterId: 'ch11',
      // Started last week: an older reply must not be back-dated to this.
      startedAt: at(12),
      settings: { mode: 'grammar' as const, focus: '', agentRole: '동료', learnerGoal: '연습' },
      turns: [
        { user: null, reply },
        { user: '안녕하세요', reply },
        { user: '반가워요', reply, at: at(19) },
        { user: '또 만나요', reply, at: at(19, 22) },
      ],
    }
    const week = weekActivity({ ...none, tutorSessions: [session] }, friday)
    expect(week.map((d) => d.aiReplies)).toEqual([0, 0, 0, 2, 0, 0, 0])
    expect(weekTotals(week).studyDays).toBe(1)
  })

  it('counts several kinds on the same day as one study day, and duplicates only once', () => {
    const attempt = makeAttempt({ questionId: 'q1', isCorrect: true, answeredAt: at(20, 9) })
    const review = { id: 'w1', cardId: 'ch11:빨래하다', chapterId: 'ch11', result: 'again' as const, reviewedAt: at(20, 23) }
    const week = weekActivity(
      // As if a backup were imported twice: the same facts, saved again under another attempt id.
      { ...none, attempts: [attempt, { ...attempt, id: 'copy' }], wordReviews: [review, review] },
      friday,
    )
    expect(week[4]).toMatchObject({ questions: 1, words: 1, studied: true })
    expect(weekTotals(week)).toMatchObject({ questions: 1, words: 1, studyDays: 1 })
  })

  it('splits days at local midnight and starts a new week on Monday', () => {
    const week = weekActivity(
      { ...none, attempts: [
        makeAttempt({ questionId: 'late', isCorrect: true, answeredAt: new Date(2026, 10, 17, 23, 59).toISOString() }),
        makeAttempt({ questionId: 'early', isCorrect: true, answeredAt: new Date(2026, 10, 18, 0, 1).toISOString() }),
        makeAttempt({ questionId: 'last-sunday', isCorrect: true, answeredAt: new Date(2026, 10, 15, 23, 59).toISOString() }),
      ] },
      friday,
    )
    expect(week.map((d) => d.questions)).toEqual([0, 1, 1, 0, 0, 0, 0])
  })

  it('shows an empty week for a new learner', () => {
    expect(weekTotals(weekActivity(none, friday))).toEqual({ questions: 0, words: 0, forms: 0, listening: 0, aiReplies: 0, studyDays: 0 })
  })

  it('treats Sunday as the end of the week', () => {
    const sunday = new Date(2026, 10, 22, 21, 0)
    expect(weekActivity(none, sunday)[0].date).toBe('2026-11-16')
    expect(localDateKey(sunday)).toBe('2026-11-22')
  })
})

describe('learner data', () => {
  it('starts empty for a new learner, and the empty state is valid', () => {
    const empty = emptyLearnerData()
    expect(empty).toEqual({
      schemaVersion: 17,
      visitRecords: [],
      tutorSessions: [],
      savedCorrections: [],
      problemReports: [],
      listeningAnswers: [],
      cardRecords: [],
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
      lastBackupAt: null,
    })
    expect(learnerDataSchema.safeParse(empty).success).toBe(true)
  })

  it('rejects malformed attempts', () => {
    const bad = { ...emptyLearnerData(), attempts: [{ questionId: 'ch11-q001', isCorrect: 'yes' }] }
    expect(learnerDataSchema.safeParse(bad).success).toBe(false)
  })
})
