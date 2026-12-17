import { describe, expect, it } from 'vitest'
import { questions } from '../../content/allContent'
import type { ChoiceId, Question } from '../../content/schemas'
import { seededRandom, sequentialIds } from '../random'
import { buildMockSession, byChapterNumber, formatClock, MOCK_MINUTES, MOCK_SIZE, remainingMs, scoreMock, scoresByChapter } from './mockTest'

const NOW = new Date('2026-12-15T09:00:00.000Z')
const byId = new Map(questions.map((q) => [q.id, q]))

function build(chapterIds: `ch${number}`[], seed = 7, pool: Question[] = questions) {
  const result = buildMockSession({ chapterIds, questions: pool, now: NOW, random: seededRandom(seed), makeId: sequentialIds('mock') })
  if (!result.ok) throw new Error(`expected a mock test, got ${result.reason}`)
  return result.session
}

describe('mock test: picking questions', () => {
  it('picks 20 different questions, only from the chosen chapters, with 25 minutes on the clock', () => {
    const session = build(['ch9', 'ch10', 'ch11'])
    expect(session.questionIds).toHaveLength(MOCK_SIZE)
    expect(new Set(session.questionIds).size).toBe(MOCK_SIZE)
    for (const id of session.questionIds) expect(['ch9', 'ch10', 'ch11']).toContain(byId.get(id)!.chapterId)
    expect(session.chapterIds).toEqual(['ch9', 'ch10', 'ch11'])
    expect(Date.parse(session.deadline) - NOW.getTime()).toBe(MOCK_MINUTES * 60_000)
    expect(session.answers).toEqual({})
    for (const id of session.questionIds) expect([...session.choiceOrder[id]].sort()).toEqual(['a', 'b', 'c', 'd'])
  })

  it('shares questions evenly between chapters', () => {
    for (const seed of [1, 2, 3]) {
      const counts = countBy(build(['ch9', 'ch10', 'ch11', 'ch12'], seed).questionIds, (id) => byId.get(id)!.chapterId)
      expect([...counts.values()].sort()).toEqual([5, 5, 5, 5])
    }
    const three = countBy(build(['ch5', 'ch6', 'ch7']).questionIds, (id) => byId.get(id)!.chapterId)
    expect([...three.values()].sort()).toEqual([6, 7, 7])
  })

  it('covers every concept of a single chapter before repeating one', () => {
    const chapter = questions.filter((q) => q.chapterId === 'ch10')
    const concepts = new Set(chapter.map((q) => q.conceptId))
    const picked = new Set(build(['ch10']).questionIds.map((id) => byId.get(id)!.conceptId))
    expect(picked).toEqual(concepts)
  })

  it('explains a shortage instead of starting, and needs at least one chapter', () => {
    const few = questions.filter((q) => q.chapterId === 'ch10').slice(0, 12)
    expect(buildMockSession({ chapterIds: ['ch10'], questions: few, now: NOW })).toEqual({ ok: false, reason: 'not-enough-questions', available: 12, needed: 20 })
    expect(buildMockSession({ chapterIds: [], questions, now: NOW })).toEqual({ ok: false, reason: 'no-chapters' })
  })

  it('gives the same test for the same random seed', () => {
    expect(build(['ch9', 'ch10'], 5)).toEqual(build(['ch9', 'ch10'], 5))
  })
})

describe('mock test: the clock', () => {
  it('works out the time left from the saved deadline, never below zero', () => {
    const session = build(['ch10'])
    expect(remainingMs(session, NOW)).toBe(25 * 60_000)
    expect(remainingMs(session, new Date(NOW.getTime() + 24 * 60_000))).toBe(60_000)
    // A reload, or the app closed for an hour: the time is simply gone.
    expect(remainingMs(session, new Date(NOW.getTime() + 60 * 60_000))).toBe(0)
  })

  it('shows minutes and seconds, rounding up so 0:00 means time is really up', () => {
    expect(formatClock(25 * 60_000)).toBe('25:00')
    expect(formatClock(61_000)).toBe('1:01')
    expect(formatClock(500)).toBe('0:01')
    expect(formatClock(0)).toBe('0:00')
  })
})

describe('mock test: scoring', () => {
  it('scores answers against the key, counts unanswered as wrong, and keeps each question’s own chapter and concept', () => {
    const session = build(['ch9', 'ch10'])
    const [first, second] = session.questionIds
    const answers = { [first]: byId.get(first)!.correctChoiceId, [second]: other(byId.get(second)!.correctChoiceId) }
    const later = new Date(NOW.getTime() + 10 * 60_000)
    const { result, attempts } = scoreMock({ ...session, answers }, byId, later, sequentialIds('a'))

    expect(result).toMatchObject({ id: session.id, correctCount: 1, totalCount: 20, timedOut: false, submittedAt: later.toISOString() })
    expect(attempts).toHaveLength(20)
    expect(attempts.filter((a) => a.selectedChoiceId === null)).toHaveLength(18)
    for (const a of attempts) {
      expect(a.sessionId).toBe(session.id)
      expect(a.chapterId).toBe(byId.get(a.questionId)!.chapterId)
      expect(a.conceptId).toBe(byId.get(a.questionId)!.conceptId)
    }
  })

  it('a test submitted after its deadline counts as timed out and is dated at the deadline', () => {
    const session = build(['ch10'])
    const nextDay = new Date(NOW.getTime() + 24 * 3_600_000)
    const { result, attempts } = scoreMock(session, byId, nextDay)
    expect(result.timedOut).toBe(true)
    expect(result.submittedAt).toBe(session.deadline)
    expect(new Set(attempts.map((a) => a.answeredAt))).toEqual(new Set([session.deadline]))
  })

  it('breaks the score down by chapter, in chapter order', () => {
    const session = build(['ch9', 'ch10'])
    const { attempts } = scoreMock(session, byId, NOW)
    const rows = scoresByChapter(attempts)
    expect(rows.map((r) => r.chapterId)).toEqual(['ch9', 'ch10'])
    expect(rows.reduce((sum, r) => sum + r.total, 0)).toBe(20)
    expect(['ch10', 'ch9', 'ch11'].sort(byChapterNumber)).toEqual(['ch9', 'ch10', 'ch11'])
  })
})

function other(id: ChoiceId): ChoiceId {
  return id === 'a' ? 'b' : 'a'
}

function countBy<T>(items: T[], key: (item: T) => string): Map<string, number> {
  const counts = new Map<string, number>()
  for (const item of items) counts.set(key(item), (counts.get(key(item)) ?? 0) + 1)
  return counts
}
