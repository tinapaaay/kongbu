import { ownCards } from '../domain/words/ownCards'
import { describe, expect, it } from 'vitest'
import { activeSessionSchema, emptyLearnerData, learnerDataSchema, type LearnerData } from '../domain/learnerData'
import { makeAttempt, makeSession } from '../domain/testFixtures'
import { dueCountsByChapter, wordHistory } from '../domain/words/spacedReview'
import { backupFileName, createBackup, parseBackup } from './backup'
import { SaveError } from './LearnerRepository'
import { createLocalStorageRepository, DAMAGED_COPY_PREFIX, STORAGE_KEY } from './localStorageRepository'
import { migrate } from './migrations'
import { MemoryStorage, type StorageLike } from './storage'

const NOW = new Date('2026-11-20T09:00:00.000Z')

function sampleData(): LearnerData {
  return {
    ...emptyLearnerData(),
    chapterVisits: { ch11: { firstAt: NOW.toISOString(), lastAt: NOW.toISOString() } },
    sessions: [makeSession({ correctCount: 7, totalCount: 10 })],
    attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: false })],
  }
}

/** A storage that can be told to fail, to simulate a full or broken browser store. */
class FailingStorage extends MemoryStorage {
  failWrites = false
  setItem(key: string, value: string) {
    if (this.failWrites) throw new DOMException('Quota exceeded', 'QuotaExceededError')
    super.setItem(key, value)
  }
}

describe('localStorage repository: loading', () => {
  it('starts a new learner with empty data and no problem', async () => {
    const result = await createLocalStorageRepository(new MemoryStorage()).load()
    expect(result).toEqual({ data: emptyLearnerData(), problem: null })
  })

  it('reloads exactly what was saved, as after a page refresh', async () => {
    const storage = new MemoryStorage()
    const first = createLocalStorageRepository(storage)
    await first.load()
    await first.recordChapterVisit('ch11', NOW)

    const afterRefresh = await createLocalStorageRepository(storage).load()
    expect(afterRefresh.data.chapterVisits.ch11).toEqual({ firstAt: NOW.toISOString(), lastAt: NOW.toISOString() })
    expect(afterRefresh.problem).toBeNull()
  })

  it.each([
    ['not JSON', '{ this is broken'],
    ['the wrong shape', JSON.stringify({ schemaVersion: 1, attempts: 'lots' })],
    ['missing a version', JSON.stringify({ attempts: [] })],
  ])('keeps a copy of damaged data (%s) instead of deleting it', async (_label, raw) => {
    const storage = new MemoryStorage()
    storage.setItem(STORAGE_KEY, raw)
    const result = await createLocalStorageRepository(storage).load()

    expect(result.data).toEqual(emptyLearnerData())
    expect(result.problem?.kind).toBe('damaged')
    const copyKey = storage.keys().find((k) => k.startsWith(DAMAGED_COPY_PREFIX))!
    expect(storage.getItem(copyKey)).toBe(raw)
    expect(storage.getItem(STORAGE_KEY)).toBe(raw)
  })

  it('refuses to overwrite data saved by a newer version', async () => {
    const storage = new MemoryStorage()
    const newer = JSON.stringify({ schemaVersion: 18, everything: 'new' })
    storage.setItem(STORAGE_KEY, newer)
    const repository = createLocalStorageRepository(storage)

    expect((await repository.load()).problem).toEqual({ kind: 'newer-version' })
    await expect(repository.recordChapterVisit('ch11', NOW)).rejects.toMatchObject({ kind: 'read-only' })
    expect(storage.getItem(STORAGE_KEY)).toBe(newer)
  })

  it('reports blocked storage and keeps working in memory', async () => {
    const repository = createLocalStorageRepository(null)
    expect((await repository.load()).problem).toEqual({ kind: 'unavailable' })
    const error = await repository.recordChapterVisit('ch11', NOW).catch((e) => e)
    expect(error).toBeInstanceOf(SaveError)
    expect(error.data.chapterVisits.ch11).toBeDefined()
  })
})

describe('localStorage repository: saving', () => {
  async function ready(storage: StorageLike = new MemoryStorage()) {
    const repository = createLocalStorageRepository(storage)
    await repository.load()
    return repository
  }

  it('keeps the first visit time and updates the latest', async () => {
    const repository = await ready()
    await repository.recordChapterVisit('ch11', new Date('2026-11-18T00:00:00.000Z'))
    const data = await repository.recordChapterVisit('ch11', NOW)
    expect(data.chapterVisits.ch11).toEqual({ firstAt: '2026-11-18T00:00:00.000Z', lastAt: NOW.toISOString() })
  })

  it('saves a submitted quiz and clears it as the active quiz', async () => {
    const repository = await ready()
    const session = makeSession({ id: 'quiz-1', correctCount: 1, totalCount: 1 })
    await repository.saveActiveSession({
      id: 'quiz-1',
      type: 'chapter-practice',
      chapterId: 'ch11',
      startedAt: session.startedAt,
      questionIds: ['ch11-q001'],
      choiceOrder: { 'ch11-q001': ['a', 'b', 'c', 'd'] },
      answers: { 'ch11-q001': 'a' },
      durationsMs: {},
      currentIndex: 0,
    })
    const data = await repository.submitSession(session, [makeAttempt({ questionId: 'ch11-q001', isCorrect: true, sessionId: 'quiz-1' })])
    expect(data.sessions).toHaveLength(1)
    expect(data.attempts).toHaveLength(1)
    expect(data.activeSession).toBeNull()
  })

  it('never brings back a submitted quiz as unfinished', async () => {
    const repository = await ready()
    const session = makeSession({ id: 'quiz-1', correctCount: 0, totalCount: 1 })
    await repository.submitSession(session, [])
    const data = await repository.saveActiveSession({
      id: 'quiz-1',
      type: 'chapter-practice',
      chapterId: 'ch11',
      startedAt: session.startedAt,
      questionIds: ['ch11-q001'],
      choiceOrder: { 'ch11-q001': ['a', 'b', 'c', 'd'] },
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    })
    expect(data.activeSession).toBeNull()
  })

  it('keeps an unfinished exam and unfinished practice in separate slots, and never lets one replace another', async () => {
    const repository = await ready()
    const quiz = (id: string, type: 'chapter-practice' | 'guided-study' | 'concept-review', chapterId = 'ch11') => ({
      id,
      type,
      chapterId,
      startedAt: NOW.toISOString(),
      questionIds: [`${chapterId}-q001`],
      choiceOrder: { [`${chapterId}-q001`]: ['a', 'b', 'c', 'd'] as ('a' | 'b' | 'c' | 'd')[] },
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    })
    const exam = { ...quiz('exam-1', 'chapter-practice'), answers: { 'ch11-q001': 'c' as const }, durationsMs: { 'ch11-q001': 900 } }
    await repository.saveActiveSession(exam)
    let data = await repository.saveActiveSession(quiz('study-1', 'guided-study', 'ch18'))
    expect(data.activeSession).toEqual(exam)
    expect(data.practiceSession?.id).toBe('study-1')
    // A second practice quiz (or a delayed save of another exam) is refused, not swapped in.
    data = await repository.saveActiveSession(quiz('review-1', 'concept-review', 'ch18'))
    expect(data.practiceSession?.id).toBe('study-1')
    data = await repository.saveActiveSession(quiz('exam-2', 'chapter-practice', 'ch18'))
    expect(data.activeSession).toEqual(exam)
    // Submitting practice clears only its own slot; the exam is still exactly as it was.
    data = await repository.submitSession(makeSession({ id: 'study-1', type: 'guided-study', chapterId: 'ch18', correctCount: 0, totalCount: 1 }), [])
    expect(data.practiceSession).toBeNull()
    expect(data.activeSession).toEqual(exam)
  })

  it('discards an unfinished quiz from its own slot only, and a late save of it never brings it back', async () => {
    const repository = await ready()
    const quiz = (id: string, type: 'chapter-practice' | 'guided-study', chapterId: string) => ({
      id,
      type,
      chapterId,
      startedAt: NOW.toISOString(),
      questionIds: [`${chapterId}-q001`],
      choiceOrder: { [`${chapterId}-q001`]: ['a', 'b', 'c', 'd'] as ('a' | 'b' | 'c' | 'd')[] },
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    })
    const exam = quiz('exam-1', 'chapter-practice', 'ch11')
    await repository.saveActiveSession(exam)
    await repository.saveActiveSession(quiz('study-1', 'guided-study', 'ch18'))

    let data = await repository.discardSession('exam-1')
    expect(data.activeSession).toBeNull()
    expect(data.practiceSession?.id).toBe('study-1')
    expect(data.sessions).toHaveLength(0)
    expect(data.attempts).toHaveLength(0)

    // The quiz screen saves after every answer; one still on its way must not undo the discard.
    data = await repository.saveActiveSession({ ...exam, answers: { 'ch11-q001': 'b' } })
    expect(data.activeSession).toBeNull()
    // The slot is free for a new exam.
    data = await repository.saveActiveSession(quiz('exam-2', 'chapter-practice', 'ch12'))
    expect(data.activeSession?.id).toBe('exam-2')
  })

  it('records a quiz only once, even if submitted twice', async () => {
    const repository = await ready()
    const session = makeSession({ id: 'quiz-1', correctCount: 1, totalCount: 1 })
    const attempts = [makeAttempt({ questionId: 'ch11-q001', isCorrect: true })]
    await repository.submitSession(session, attempts)
    const data = await repository.submitSession(session, attempts)
    expect(data.sessions).toHaveLength(1)
    expect(data.attempts).toHaveLength(1)
  })

  it('reports a full storage and keeps the change for this visit', async () => {
    const storage = new FailingStorage()
    const repository = await ready(storage)
    storage.failWrites = true
    const error = await repository.recordChapterVisit('ch11', NOW).catch((e) => e)
    expect(error).toMatchObject({ kind: 'full' })
    expect(error.data.chapterVisits.ch11).toBeDefined()
  })

  it('replaces everything with checked data', async () => {
    const repository = await ready()
    const data = await repository.replaceAll(sampleData())
    expect(data.attempts).toHaveLength(1)
  })

  it('keeps a mock test in its own slot: it never replaces a chapter quiz, another mock test, or comes back once finished', async () => {
    const repository = await ready()
    const mock = (id: string) => ({
      id,
      chapterIds: ['ch9', 'ch10'] as `ch${number}`[],
      startedAt: NOW.toISOString(),
      deadline: new Date(NOW.getTime() + 25 * 60_000).toISOString(),
      questionIds: ['ch9-q001', 'ch10-q001'],
      choiceOrder: { 'ch9-q001': ['a', 'b', 'c', 'd'], 'ch10-q001': ['d', 'c', 'b', 'a'] } as Record<string, ('a' | 'b' | 'c' | 'd')[]>,
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    })
    const exam = activeSessionSchema.parse({ ...makeSession({ id: 'exam-1', correctCount: 0, totalCount: 1 }), answers: {}, durationsMs: {}, currentIndex: 0 })
    await repository.saveActiveSession(exam)

    let data = await repository.saveMockSession(mock('mock-1'))
    expect(data.mockSession?.id).toBe('mock-1')
    expect(data.activeSession?.id).toBe('exam-1')
    // Another tab's mock test can't take the slot while this one is unfinished.
    data = await repository.saveMockSession(mock('mock-2'))
    expect(data.mockSession?.id).toBe('mock-1')

    const result = {
      ...mock('mock-1'),
      submittedAt: NOW.toISOString(),
      timedOut: true,
      correctCount: 1,
      totalCount: 2,
    }
    const { answers: _a, durationsMs: _d, currentIndex: _c, ...finished } = result
    const attempts = [
      makeAttempt({ sessionId: 'mock-1', questionId: 'ch9-q001', chapterId: 'ch9', conceptId: 'vocabulary.korean-dishes', isCorrect: true }),
      makeAttempt({ sessionId: 'mock-1', questionId: 'ch10-q001', chapterId: 'ch10', conceptId: 'vocabulary.item-descriptions', isCorrect: false }),
    ]
    // The clock and the Submit button can both fire: it is recorded once.
    await repository.submitMock(finished, attempts)
    data = await repository.submitMock(finished, attempts)
    expect(data.mockResults).toHaveLength(1)
    expect(data.attempts).toHaveLength(2)
    expect(data.mockSession).toBeNull()
    expect(data.activeSession?.id).toBe('exam-1')
    expect(data.sessions).toHaveLength(0)
    // A save still on its way from the test screen must not bring the finished test back.
    data = await repository.saveMockSession({ ...mock('mock-1'), answers: { 'ch9-q001': 'a' } })
    expect(data.mockSession).toBeNull()
    expect(learnerDataSchema.safeParse(data).success).toBe(true)

    // Discarding works the same way: a late save can't undo it.
    await repository.saveMockSession(mock('mock-3'))
    data = await repository.discardMockSession('mock-3')
    expect(data.mockSession).toBeNull()
    data = await repository.saveMockSession({ ...mock('mock-3'), currentIndex: 1 })
    expect(data.mockSession).toBeNull()
  })

  it('refuses to replace with invalid data', async () => {
    const repository = await ready()
    await expect(repository.replaceAll({ ...sampleData(), attempts: [{}] } as unknown as LearnerData)).rejects.toThrow()
  })
})

describe('localStorage repository: several open tabs', () => {
  /** Two tabs of the same site share one storage but each keeps its own copy in memory. */
  async function twoTabs() {
    const storage = new MemoryStorage()
    let notifyA = () => {}
    const tabA = createLocalStorageRepository(storage, {
      listen: (_key, onChange) => {
        notifyA = onChange
        return () => {}
      },
    })
    const tabB = createLocalStorageRepository(storage)
    await tabA.load()
    await tabB.load()
    return { storage, tabA, tabB, otherTabSaved: () => notifyA() }
  }

  it('an old tab does not erase a quiz finished in another tab', async () => {
    const { storage, tabA, tabB } = await twoTabs()
    await tabB.submitSession(makeSession({ id: 'quiz-b', correctCount: 1, totalCount: 1 }), [makeAttempt({ sessionId: 'quiz-b', questionId: 'ch11-q001', isCorrect: true })])

    // Tab A loaded before the quiz existed, then the learner opens a chapter there.
    const data = await tabA.recordChapterVisit('ch11', NOW)

    expect(data.sessions.map((s) => s.id)).toEqual(['quiz-b'])
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!).attempts).toHaveLength(1)
    expect(data.chapterVisits.ch11).toBeDefined()
  })

  it('records a quiz once when it is submitted in two tabs', async () => {
    const { tabA, tabB } = await twoTabs()
    const session = makeSession({ id: 'quiz-1', correctCount: 1, totalCount: 1 })
    const attempt = () => makeAttempt({ sessionId: 'quiz-1', questionId: 'ch11-q001', isCorrect: true })
    await tabA.submitSession(session, [attempt()])
    const data = await tabB.submitSession(session, [attempt()])
    expect(data.sessions).toHaveLength(1)
    expect(data.attempts).toHaveLength(1)
  })

  it('tells the screen when another tab saves', async () => {
    const { tabA, tabB, otherTabSaved } = await twoTabs()
    const seen: LearnerData[] = []
    tabA.watch((data) => seen.push(data))
    await tabB.recordChapterVisit('ch11', NOW)
    otherTabSaved()
    expect(seen).toHaveLength(1)
    expect(seen[0].chapterVisits.ch11).toBeDefined()
  })

  it('stops writing when a newer app version saved in another tab', async () => {
    const { storage, tabA } = await twoTabs()
    storage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyLearnerData(), schemaVersion: 999 }))
    await expect(tabA.recordChapterVisit('ch11', NOW)).rejects.toMatchObject({ kind: 'read-only' })
    expect(JSON.parse(storage.getItem(STORAGE_KEY)!).schemaVersion).toBe(999)
  })
})

describe('backups', () => {
  it('round-trips: a downloaded backup restores to the same data', () => {
    const original = sampleData()
    const result = parseBackup(createBackup(original, NOW))
    expect(result).toEqual({
      ok: true,
      data: original,
      summary: { exportedAt: NOW.toISOString(), quizzes: 1, answers: 1, chaptersVisited: 1, hasUnfinishedQuiz: false, savedCorrections: 0, ownCards: 0 },
    })
  })

  it('names files by local date', () => {
    expect(backupFileName(new Date(2026, 10, 20, 23, 30))).toBe('kongbu-backup-2026-11-20.json')
  })

  it.each([
    ['plain text', 'hello', /couldn't be read/],
    ['another JSON file', JSON.stringify({ name: 'shopping list' }), /isn't a Kongbu backup/],
    ['damaged data', JSON.stringify({ app: 'kongbu', kind: 'backup', data: { schemaVersion: 1, attempts: 5 } }), /damaged/],
    ['a newer version', JSON.stringify({ app: 'kongbu', kind: 'backup', data: { schemaVersion: 18 } }), /newer version/],
  ])('rejects %s with a clear message', (_label, text, message) => {
    const result = parseBackup(text)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.message).toMatch(message)
  })
})

describe('migrations', () => {
  it('version 11 → 12 preserves all study data and creates stable visit IDs', () => {
    const { visitRecords: _unused, ...old } = { ...emptyLearnerData(), schemaVersion: 11, chapterVisits: { ch11: { firstAt: NOW.toISOString(), lastAt: NOW.toISOString() } }, attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: true })] }
    const result = migrate(old)
    const data = learnerDataSchema.parse(result.ok && result.data)
    expect(data).toEqual({ ...old, schemaVersion: 17, visitRecords: [{ id: `legacy-visit:ch11:${NOW.toISOString()}:${NOW.toISOString()}`, chapterId: 'ch11', ...old.chapterVisits.ch11 }] })
    expect(migrate(old)).toEqual(result)
  })

  it('accepts the current version unchanged', () => {
    expect(migrate({ schemaVersion: 17, a: 1 })).toEqual({ ok: true, data: { schemaVersion: 17, a: 1 } })
  })

  it('version 2 → 11 keeps all progress and starts with no flashcard or drill reviews', () => {
    const saved = { ...emptyLearnerData(), schemaVersion: 2, attempts: [makeAttempt({ questionId: 'ch11-q004', isCorrect: true })] }
    // Version 2 data had neither field at all.
    const v2 = Object.fromEntries(Object.entries(saved).filter(([key]) => !['wordReviews', 'drillReviews', 'wordSummaries', 'drillSummaries'].includes(key)))
    const result = migrate(v2)
    expect(result.ok).toBe(true)
    const data = learnerDataSchema.parse(result.ok && result.data)
    expect(data.schemaVersion).toBe(17)
    expect(data.attempts).toHaveLength(1)
    expect(data.wordReviews).toEqual([])
    expect(data.drillReviews).toEqual([])
    expect(data.wordSummaries).toEqual({})
    expect(data.drillSummaries).toEqual({})
  })

  it('version 3 → 4 keeps flashcard reviews', () => {
    const review = { id: 'r1', cardId: 'ch11:개다', chapterId: 'ch11', result: 'got-it', reviewedAt: '2026-11-30T03:00:00.000Z' }
    const saved = { ...emptyLearnerData(), schemaVersion: 3, wordReviews: [review] }
    const v3 = Object.fromEntries(Object.entries(saved).filter(([key]) => !['drillReviews', 'wordSummaries', 'drillSummaries'].includes(key)))
    const data = learnerDataSchema.parse((migrate(v3) as { data: unknown }).data)
    expect(data.wordReviews).toEqual([review])
    expect(data.drillReviews).toEqual([])
  })

  it('version 5 → 6 (guided study) keeps an unfinished quiz exactly as it was', () => {
    const activeSession = activeSessionSchema.parse({
      ...makeSession({ id: 'unfinished', correctCount: 0, totalCount: 1 }),
      answers: { 'ch11-q001': 'b' },
      durationsMs: {},
      currentIndex: 0,
    })
    const old = { ...sampleData(), schemaVersion: 5, activeSession }
    const result = migrate(old)
    expect(result).toEqual({ ok: true, data: { ...old, schemaVersion: 17, tutorSessions: [] } })
    expect(learnerDataSchema.parse(result.ok && result.data).activeSession).toEqual(activeSession)
  })

  it('version 7 → 11 moves unfinished guided study to the practice slot, unchanged, and keeps an exam in place', () => {
    const base = activeSessionSchema.parse({
      ...makeSession({ id: 'unfinished', correctCount: 0, totalCount: 1 }),
      answers: { 'ch11-q001': 'b' },
      checkedQuestionIds: ['ch11-q001'],
      durationsMs: { 'ch11-q001': 4200 },
      currentIndex: 0,
    })
    const { practiceSession: _none, ...v7 } = { ...sampleData(), schemaVersion: 7 }
    const study = { ...base, type: 'guided-study' as const }
    const moved = migrate({ ...v7, activeSession: study })
    expect(moved).toEqual({ ok: true, data: { ...v7, schemaVersion: 17, activeSession: null, practiceSession: study } })
    expect(learnerDataSchema.parse(moved.ok && moved.data).practiceSession).toEqual(study)

    const exam = { ...base, type: 'chapter-practice' as const }
    const kept = migrate({ ...v7, activeSession: exam })
    expect(kept).toEqual({ ok: true, data: { ...v7, schemaVersion: 17, activeSession: exam, practiceSession: null } })
    expect(learnerDataSchema.safeParse(kept.ok && kept.data).success).toBe(true)
  })

  it('version 8 → 9 keeps AI conversations as they are, without inventing reply dates', () => {
    const reply = { replyKo: '네', explanationEn: null, correction: null }
    const tutor = { id: 'ai-1', chapterId: 'ch11', startedAt: NOW.toISOString(), settings: { mode: 'grammar', focus: '', agentRole: '동료', learnerGoal: '연습' }, turns: [{ user: null, reply }, { user: '안녕', reply }] }
    const v8 = { ...emptyLearnerData(), schemaVersion: 8, tutorSessions: [tutor] }
    const result = migrate(v8)
    expect(result).toEqual({ ok: true, data: { ...v8, schemaVersion: 17 } })
    expect(learnerDataSchema.parse(result.ok && result.data).tutorSessions[0].turns[1]).not.toHaveProperty('at')
  })

  it('version 9 → 10 keeps every quiz, answer and unfinished exam, and starts with no mock tests', () => {
    const exam = activeSessionSchema.parse({
      ...makeSession({ id: 'unfinished', correctCount: 0, totalCount: 1 }),
      answers: { 'ch11-q001': 'b' },
      durationsMs: {},
      currentIndex: 0,
    })
    const { mockSession: _s, mockResults: _r, ...v9 } = { ...sampleData(), schemaVersion: 9, activeSession: exam }
    const result = migrate(v9)
    expect(result).toEqual({ ok: true, data: { ...v9, schemaVersion: 17, mockSession: null, mockResults: [] } })
    const data = learnerDataSchema.parse(result.ok && result.data)
    expect(data.activeSession).toEqual(exam)
    expect(data.attempts).toEqual(v9.attempts)
    expect(data.sessions).toEqual(v9.sessions)
  })

  it('version 10 → 11 keeps every answer and AI conversation, and saves no corrections by itself', () => {
    const correction = { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use 에서.', conceptId: 'other', pattern: 'Location particle' }
    const tutor = {
      id: 'ai-1', chapterId: 'ch16', startedAt: NOW.toISOString(),
      settings: { mode: 'roleplay', focus: '', agentRole: '직원', learnerGoal: '원룸 찾기' },
      turns: [{ user: null, reply: { replyKo: '네', explanationEn: null, correction: null } }, { user: '회사 가까워요', reply: { replyKo: '네', explanationEn: null, correction } }],
    }
    const { savedCorrections: _none, ...v10 } = { ...sampleData(), schemaVersion: 10, tutorSessions: [tutor] }
    const result = migrate(v10)
    expect(result).toEqual({ ok: true, data: { ...v10, schemaVersion: 17, savedCorrections: [] } })
    expect(learnerDataSchema.parse(result.ok && result.data).tutorSessions).toEqual([tutor])

    const restored = parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', exportedAt: NOW.toISOString(), data: v10 }))
    expect(restored).toMatchObject({ ok: true, data: { savedCorrections: [], attempts: v10.attempts }, summary: { savedCorrections: 0 } })
  })

  it('version 12 → 13 keeps every review, and starts with no cards of your own', () => {
    const review = { id: 'r1', cardId: 'ch11:개다', chapterId: 'ch11', result: 'got-it', reviewedAt: NOW.toISOString() }
    const { cardRecords: _none, ...v12 } = { ...sampleData(), schemaVersion: 12, wordReviews: [review] }
    const result = migrate(v12)
    expect(result).toEqual({ ok: true, data: { ...v12, schemaVersion: 17, cardRecords: [] } })
    expect(learnerDataSchema.parse(result.ok && result.data).wordReviews).toEqual([review])
    const restored = parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', exportedAt: NOW.toISOString(), data: v12 }))
    expect(restored).toMatchObject({ ok: true, summary: { ownCards: 0 } })
  })

  it('version 13 → 14 keeps every card of your own, in order, with the same record ids each time', () => {
    const cards = [
      { id: 'mine:톱', ko: '톱', en: 'saw', addedAt: NOW.toISOString() },
      { id: 'mine:망치', ko: '망치', en: 'hammer', addedAt: NOW.toISOString() },
    ]
    const review = { id: 'r1', cardId: 'mine:톱', chapterId: 'mine', result: 'got-it', reviewedAt: NOW.toISOString() }
    const { cardRecords: _none, ...rest } = sampleData()
    const v13 = { ...rest, schemaVersion: 13, ownCards: cards, wordReviews: [review] }
    const result = migrate(v13)
    const data = learnerDataSchema.parse(result.ok && result.data)
    expect(ownCards(data)).toEqual(cards)
    expect(data.wordReviews).toEqual([review])
    expect(data.attempts).toEqual(v13.attempts)
    expect(data).not.toHaveProperty('ownCards')
    // Loading upgrades again until something is saved, so the ids must not change between loads.
    expect(migrate(v13)).toEqual(result)
    expect(parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', exportedAt: NOW.toISOString(), data: v13 }))).toMatchObject({ ok: true, summary: { ownCards: 2 } })
  })

  it('version 14 → 15 keeps every flashcard and drill review, as not sent yet', () => {
    const wordReviews = [{ id: 'r1', cardId: 'ch11:개다', chapterId: 'ch11', result: 'got-it', reviewedAt: NOW.toISOString() }]
    const drillReviews = [{ id: 'd1', drillId: 'ch11-d001', chapterId: 'ch11', conceptId: 'grammar.eul-geyo', chosen: 'x', correct: true, reviewedAt: NOW.toISOString() }]
    const wordSummaries = { 'ch11:널다': { chapterId: 'ch11', box: 3, reviewCount: 5, lastReviewedAt: '2026-09-01T00:00:00.000Z' } }
    const v14 = { ...sampleData(), schemaVersion: 14, wordReviews, drillReviews, wordSummaries }
    const result = migrate(v14)
    expect(result).toEqual({ ok: true, data: { ...v14, schemaVersion: 17 } })
    expect(learnerDataSchema.parse(result.ok && result.data)).toMatchObject({ wordReviews, drillReviews, wordSummaries })
    expect(parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', exportedAt: NOW.toISOString(), data: v14 }))).toMatchObject({ ok: true, data: { wordReviews, drillReviews } })
  })

  it('version 15 → 16 starts with no reported problems and keeps everything else', () => {
    const { problemReports: _none, ...rest } = sampleData()
    const v15 = { ...rest, schemaVersion: 15 }
    const result = migrate(v15)
    expect(result).toEqual({ ok: true, data: { ...v15, schemaVersion: 17, problemReports: [] } })
    expect(learnerDataSchema.safeParse(result.ok && result.data).success).toBe(true)
  })

  it('version 16 → 17 starts with no listening answers and keeps everything else', () => {
    const { listeningAnswers: _none, ...rest } = sampleData()
    const v16 = { ...rest, schemaVersion: 16 }
    const result = migrate(v16)
    expect(result).toEqual({ ok: true, data: { ...v16, schemaVersion: 17, listeningAnswers: [] } })
    expect(learnerDataSchema.safeParse(result.ok && result.data).success).toBe(true)
  })

  it('saves a listening answer once, and a restore adds only the ones missing here', async () => {
    const answer = { id: 'a1', itemId: 'ch16-l001', chapterId: 'ch16' as const, correct: true, by: 'listening' as const, answeredAt: NOW.toISOString() }
    const repo = createLocalStorageRepository(new MemoryStorage())
    await repo.load()
    await repo.recordListeningAnswer(answer)
    const data = await repo.recordListeningAnswer(answer)
    expect(data.listeningAnswers).toEqual([answer])
    const parsed = parseBackup(createBackup({ ...data, listeningAnswers: [answer, { ...answer, id: 'a2' }] }, NOW))
    if (!parsed.ok) throw new Error('expected a backup')
    expect((await repo.restoreBackup(parsed.data)).listeningAnswers.map((a) => a.id)).toEqual(['a1', 'a2'])
  })

  it('keeps reported problems in a backup, and a restore never replaces one that is here', async () => {
    const report = { id: 'ch11-q001', chapterId: 'ch11' as const, reason: 'other' as const, note: 'here', wording: '문제', reportedAt: NOW.toISOString() }
    const repo = createLocalStorageRepository(new MemoryStorage())
    await repo.load()
    const data = await repo.saveProblemReport(report)
    const parsed = parseBackup(createBackup({ ...data, problemReports: [{ ...report, note: 'backup' }, { ...report, id: 'ch11-d001', note: 'backup' }] }, NOW))
    if (!parsed.ok) throw new Error('expected a backup')
    expect((await repo.restoreBackup(parsed.data)).problemReports.map((r) => [r.id, r.note])).toEqual([['ch11-q001', 'here'], ['ch11-d001', 'backup']])
  })

  it('reports a damaged card from version 13 instead of quietly dropping it', () => {
    const { cardRecords: _none, ...rest } = sampleData()
    for (const damaged of [null, { id: 'mine:톱' }]) {
      expect(parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', data: { ...rest, schemaVersion: 13, ownCards: [damaged] } }))).toMatchObject({ ok: false })
    }
  })

  it('a version 7 backup with an unfinished concept review still restores, into the practice slot', () => {
    const review = activeSessionSchema.parse({
      ...makeSession({ id: 'review-1', correctCount: 0, totalCount: 1 }),
      type: 'concept-review',
      conceptId: 'grammar.eul-geyo',
      answers: {},
      durationsMs: {},
      currentIndex: 0,
    })
    const { practiceSession: _none, ...v7 } = { ...emptyLearnerData(), schemaVersion: 7, activeSession: review }
    const parsed = parseBackup(JSON.stringify({ app: 'kongbu', kind: 'backup', exportedAt: NOW.toISOString(), data: v7 }))
    expect(parsed).toMatchObject({ ok: true, summary: { hasUnfinishedQuiz: true } })
    expect(parsed.ok && parsed.data.practiceSession).toEqual(review)
    expect(parsed.ok && parsed.data.activeSession).toBeNull()
  })

  it('version 1 → 2 moves old "household chores" answers to laundry, cleaning, or cooking', () => {
    const v1 = {
      ...emptyLearnerData(),
      schemaVersion: 1,
      attempts: [
        makeAttempt({ questionId: 'ch11-q001', conceptId: 'vocabulary.household-chores', isCorrect: true }),
        makeAttempt({ questionId: 'ch11-q002', conceptId: 'vocabulary.household-chores', isCorrect: false }),
        makeAttempt({ questionId: 'ch11-q010', conceptId: 'vocabulary.household-chores', isCorrect: true }),
        makeAttempt({ questionId: 'ch11-q004', conceptId: 'grammar.eul-geyo', isCorrect: true }),
      ],
    }
    const result = migrate(v1)
    expect(result.ok).toBe(true)
    const data = learnerDataSchema.parse(result.ok && result.data)
    expect(data.schemaVersion).toBe(17)
    expect(data.attempts.map((a) => a.conceptId)).toEqual([
      'vocabulary.cleaning',
      'vocabulary.laundry',
      'vocabulary.cooking',
      'grammar.eul-geyo',
    ])
  })

  it.each(['hangul-lab', 'gongbu'])('a backup made under an old name (%s) still restores', (app) => {
    const old = JSON.stringify({ app, kind: 'backup', exportedAt: NOW.toISOString(), data: emptyLearnerData() })
    expect(parseBackup(old)).toMatchObject({ ok: true })
  })

  it('a saved version 1 backup still restores', () => {
    const v1 = { ...emptyLearnerData(), schemaVersion: 1 }
    const text = JSON.stringify({ app: 'hangul-lab', kind: 'backup', exportedAt: NOW.toISOString(), data: v1 })
    const result = parseBackup(text)
    expect(result).toMatchObject({ ok: true })
  })

  it('rejects non-objects and unknown versions', () => {
    expect(migrate([])).toMatchObject({ ok: false, reason: 'not-an-object' })
    expect(migrate({ schemaVersion: 0 })).toMatchObject({ ok: false, reason: 'missing-version' })
    expect(migrate({ schemaVersion: 18 })).toMatchObject({ ok: false, reason: 'newer-version' })
  })
})

describe('own flashcards', () => {
  const card = { id: 'mine:연장', ko: '연장', en: 'tool', addedAt: NOW.toISOString() }

  it('adds new cards, keeps ones already saved, and survives a reload and a backup', async () => {
    const storage = new MemoryStorage()
    const repo = createLocalStorageRepository(storage)
    await repo.load()
    await repo.addOwnCards([card])
    await repo.addOwnCards([{ ...card, en: 'changed' }, { ...card, id: 'mine:망치', ko: '망치', en: 'hammer' }])
    const { data } = await createLocalStorageRepository(storage).load()
    expect(ownCards(data).map((c) => [c.ko, c.en])).toEqual([['연장', 'tool'], ['망치', 'hammer']])
    expect(parseBackup(createBackup(data, NOW))).toMatchObject({ ok: true, data: { cardRecords: data.cardRecords }, summary: { ownCards: 2 } })
  })

  it('removes a card but keeps its reviews, which never count as due without it', async () => {
    const repo = createLocalStorageRepository(new MemoryStorage())
    await repo.load()
    await repo.addOwnCards([card])
    await repo.recordWordReview({ id: 'r', cardId: card.id, chapterId: 'mine', result: 'got-it', reviewedAt: NOW.toISOString() })
    const later = new Date('2026-12-20T09:00:00.000Z')
    const due = (d: LearnerData) => dueCountsByChapter(wordHistory(d), later).get('mine') ?? 0
    const removed = await repo.removeOwnCard(card.id)
    expect(ownCards(removed)).toEqual([])
    expect(removed.wordReviews).toHaveLength(1)
    expect(due(removed)).toBe(0)
    expect(due(await repo.addOwnCards([card]))).toBe(1)
  })

  const backupOf = async (...cards: { ko: string; en: string }[]) => {
    const other = createLocalStorageRepository(new MemoryStorage())
    return other.addOwnCards(cards.map((c) => ({ ...c, addedAt: '2026-10-01T09:00:00.000Z' })))
  }

  it('a restore adds missing cards and keeps the ones here', async () => {
    const repo = createLocalStorageRepository(new MemoryStorage())
    await repo.load()
    await repo.addOwnCards([card])
    const restored = await repo.restoreBackup(await backupOf({ ko: '연장', en: 'other' }, { ko: '못', en: 'nail' }))
    expect(ownCards(restored).map((c) => c.en).sort()).toEqual(['nail', 'tool'])
  })

  it('a restore brings back a card removed here, and never removes one that is here', async () => {
    const repo = createLocalStorageRepository(new MemoryStorage())
    await repo.load()
    const backup = await repo.addOwnCards([card])
    await repo.removeOwnCard('mine:연장')
    const back = await repo.restoreBackup(backup)
    expect(ownCards(back).map((c) => c.en)).toEqual(['tool'])
    // The same file again changes nothing.
    expect(await repo.restoreBackup(backup)).toEqual(back)

    const removedThere = createLocalStorageRepository(new MemoryStorage())
    await removedThere.restoreBackup(back)
    expect(ownCards(await repo.restoreBackup(await removedThere.removeOwnCard('mine:연장')))).toHaveLength(1)
  })

  it('reports a failed save instead of pretending the cards are kept', async () => {
    const storage = new FailingStorage()
    const repo = createLocalStorageRepository(storage)
    await repo.load()
    storage.failWrites = true
    await expect(repo.addOwnCards([card])).rejects.toBeInstanceOf(SaveError)
  })
})
