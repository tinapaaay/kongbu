import { describe, expect, it } from 'vitest'
import { learnerReplies, summarizeTutor, tutorRequestSchema, type TutorTurn } from './tutor'
import { emptyLearnerData, learnerDataSchema } from './learnerData'
import { migrate } from '../data/migrations'
import { createBackup, parseBackup } from '../data/backup'
import { createLocalStorageRepository, STORAGE_KEY } from '../data/localStorageRepository'
import { MemoryStorage } from '../data/storage'

const reply = { replyKo: '어서 오세요. 원룸을 찾으세요?', explanationEn: null, correction: null }
const settings = { mode: 'roleplay' as const, focus: '', agentRole: '부동산 직원', learnerGoal: '저렴한 원룸 찾기' }
const opening: TutorTurn = { user: null, reply }
const corrected: TutorTurn = { user: '회사 가까워요.', reply: { ...reply, correction: { original: '회사 가까워요', corrected: '회사에서 가까워요.', explanationEn: 'Use 에서 for the reference location here.', conceptId: 'other', pattern: 'Location particle' } } }

export const requestFixture = { settings, context: { chapterNumber: 16, title: '집 구하기', vocabulary: ['월세', '원룸'], grammar: [] }, turns: [], message: null }

describe('tutor history', () => {
  it('counts learner replies, not the tutor opening, and summarizes only actual corrections', () => {
    expect(learnerReplies([opening, corrected, corrected])).toBe(2)
    expect(summarizeTutor([opening])).toEqual([])
    expect(summarizeTutor([opening, corrected, corrected])).toEqual([{ pattern: 'Location particle', count: 2, example: '회사에서 가까워요.', tip: 'Use 에서 for the reference location here.', turnIndex: 2 }])
  })

  it('keeps distinct general patterns separate and returns the three most frequent', () => {
    const pattern = (label: string): TutorTurn => ({ ...corrected, reply: { ...corrected.reply, correction: { ...corrected.reply.correction!, pattern: label } } })
    const turns = [opening, pattern('A'), pattern('B'), pattern('B'), pattern('C'), pattern('C'), pattern('C'), pattern('D')]
    expect(summarizeTutor(turns).map(({ pattern: name, count }) => [name, count])).toEqual([['C', 3], ['B', 2], ['A', 1]])
  })

  it('accepts the eighth reply but prevents a ninth or extra opening', () => {
    expect(tutorRequestSchema.safeParse({ ...requestFixture, turns: [opening, ...Array.from({ length: 7 }, () => corrected)], message: '네.' }).success).toBe(true)
    expect(tutorRequestSchema.safeParse({ ...requestFixture, turns: [opening, ...Array.from({ length: 8 }, () => corrected)], message: '네.' }).success).toBe(false)
    expect(tutorRequestSchema.safeParse({ ...requestFixture, turns: [opening], message: null }).success).toBe(false)
  })

  it('migrates version 6 without changing quiz, word, or drill history', () => {
    const { tutorSessions: _unused, ...old } = { ...emptyLearnerData(), schemaVersion: 6 }
    const result = migrate(old)
    expect(result).toEqual({ ok: true, data: { ...old, schemaVersion: 12, tutorSessions: [] } })
    expect(learnerDataSchema.safeParse(result.ok && result.data).success).toBe(true)
  })

  it('saves and restores conversations without renaming the existing storage key or creating exam attempts', async () => {
    const storage = new MemoryStorage()
    const repo = createLocalStorageRepository(storage)
    await repo.load()
    const session = { id: 'tutor-1', chapterId: 'ch16', startedAt: '2026-11-30T06:00:00Z', settings, turns: [opening, corrected] }
    const data = await repo.saveTutorSession(session)
    expect(STORAGE_KEY).toBe('hangul-lab:learner-data')
    expect(data.attempts).toEqual([])
    expect(data.sessions).toEqual([])
    await repo.saveTutorSession({ ...session, turns: [opening] })
    expect((await createLocalStorageRepository(storage).load()).data.tutorSessions[0].turns).toHaveLength(2)
    const backup = parseBackup(createBackup(data, new Date()))
    expect(backup.ok && backup.data.tutorSessions[0]).toEqual(session)
  })
})
