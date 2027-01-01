import { describe, expect, it } from 'vitest'
import { backupReminder, backupReminderText, dashboardBackupReminder } from './backupReminder'
import { emptyLearnerData, type LearnerData } from './learnerData'
import { makeAttempt } from './testFixtures'

const NOW = new Date('2026-12-04T12:00:00.000Z')
const daysAgo = (n: number) => new Date(NOW.getTime() - n * 86_400_000).toISOString()
const withAnswer = (extra: Partial<LearnerData> = {}): LearnerData => ({
  ...emptyLearnerData(),
  attempts: [makeAttempt({ questionId: 'ch11-q001', isCorrect: true })],
  ...extra,
})

describe('backup reminder', () => {
  it('stays quiet for a new learner with nothing to lose, even after visiting chapters', () => {
    const visited: LearnerData = { ...emptyLearnerData(), chapterVisits: { ch11: { firstAt: daysAgo(30), lastAt: daysAgo(30) } } }
    expect(backupReminder(visited, NOW)).toBeNull()
  })

  it('says when there has never been a backup', () => {
    const r = backupReminder(withAnswer(), NOW)
    expect(r).toEqual({ kind: 'never' })
    expect(backupReminderText(r!)).toBe("You haven't downloaded a backup yet. Download one to keep your progress safe.")
  })

  it('stays quiet for a recent backup and speaks up at 7 days', () => {
    expect(backupReminder(withAnswer({ lastBackupAt: daysAgo(6) }), NOW)).toBeNull()
    const r = backupReminder(withAnswer({ lastBackupAt: daysAgo(10) }), NOW)
    expect(r).toEqual({ kind: 'stale', days: 10 })
    expect(backupReminderText(r!)).toBe('Your last backup was 10 days ago. Download a new one.')
  })

  it('counts flashcards, drills, listening and AI replies as progress too', () => {
    const base = emptyLearnerData()
    const word = { ...base, wordReviews: [{ id: 'w', cardId: 'c', result: 'got-it', at: daysAgo(1) }] } as unknown as LearnerData
    expect(backupReminder(word, NOW)).toEqual({ kind: 'never' })
    const heard = { ...base, listeningAnswers: [{ id: 'l', itemId: 'i', chapterId: 'ch16', correct: true, by: 'listening', answeredAt: daysAgo(1) }] } as LearnerData
    expect(backupReminder(heard, NOW)).toEqual({ kind: 'never' })
  })

  it('"Remind me later" hides it on the Dashboard until the date passes, but never in Settings', () => {
    const snoozed = withAnswer({ backupReminderSnoozedUntil: new Date(NOW.getTime() + 86_400_000).toISOString() })
    expect(dashboardBackupReminder(snoozed, NOW)).toBeNull()
    expect(backupReminder(snoozed, NOW)).toEqual({ kind: 'never' })
    const expired = withAnswer({ backupReminderSnoozedUntil: daysAgo(1) })
    expect(dashboardBackupReminder(expired, NOW)).toEqual({ kind: 'never' })
  })
})
