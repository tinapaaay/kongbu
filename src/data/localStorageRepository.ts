import { mergeLearnerData, restoreLearnerData } from './mergeLearnerData'
import { addCards, removeCard } from '../domain/words/ownCards'
import { savedCorrectionSchema, withEdit } from '../domain/savedCorrections'
import { problemReportSchema } from '../domain/problemReports'
import { tutorSessionSchema } from '../domain/tutor'
import { emptyLearnerData, learnerDataSchema, slotFor, type LearnerData } from '../domain/learnerData'
import { compactReviews } from '../domain/words/compaction'
import { SaveError, type LearnerRepository, type LoadResult } from './LearnerRepository'
import { migrate } from './migrations'
import { MemoryStorage, type StorageLike } from './storage'

// These keys keep the app's old name (Hangul Lab) on purpose: changing them would make
// existing saved progress look empty. Visitors never see them.
export const STORAGE_KEY = 'hangul-lab:learner-data'
export const DAMAGED_COPY_PREFIX = 'hangul-lab:damaged-copy:'

/** Calls `onChange` when another tab changes the saved value of `key`. Returns a function that stops listening. */
export type ListenForChanges = (key: string, onChange: () => void) => () => void

/** The browser fires a `storage` event in every *other* tab of this site when one tab writes. */
export const listenToOtherTabs: ListenForChanges = (key, onChange) => {
  const handle = (event: StorageEvent) => {
    if (event.key === key || event.key === null) onChange()
  }
  window.addEventListener('storage', handle)
  return () => window.removeEventListener('storage', handle)
}

const listenNowhere: ListenForChanges = () => () => {}

/**
 * Saves all learner data as one JSON value under one key.
 * One key means every change is a single write: it either fully happens or not at all.
 *
 * Several tabs can be open at once. So every change starts from the latest saved copy
 * (read, then change, then write), never from this tab's older copy in memory.
 * Otherwise a forgotten tab could erase a quiz finished in another tab (a "lost update").
 *
 * Pass `null` as storage when the browser blocks storage; data then lives in memory only.
 */
export function createLocalStorageRepository(
  storage: StorageLike | null,
  { listen = typeof window === 'undefined' ? listenNowhere : listenToOtherTabs }: { listen?: ListenForChanges } = {},
): LearnerRepository {
  const target = storage ?? new MemoryStorage()
  const persistent = storage !== null
  let current: LearnerData = emptyLearnerData()
  /** True when saved data is from a newer app version and must not be overwritten. */
  let readOnly = false
  /**
   * Quizzes discarded in this tab. The quiz screen saves after every change, so a save can still be on its
   * way after Discard; this keeps it from bringing the quiz back. Kept in memory only, so saved data is unchanged.
   */
  const discarded = new Set<string>()

  /**
   * The newest saved copy, which another tab may have changed since this tab loaded.
   * Falls back to this tab's copy if storage is blocked or what's saved can't be read.
   */
  function latest(): LearnerData {
    if (!persistent || readOnly) return current
    const raw = target.getItem(STORAGE_KEY)
    if (raw === null) return current
    try {
      const migrated = migrate(JSON.parse(raw))
      if (!migrated.ok) {
        // A newer version of the app saved in another tab: stop writing, so its data stays safe.
        if (migrated.reason === 'newer-version') readOnly = true
        return current
      }
      const result = learnerDataSchema.safeParse(migrated.data)
      if (result.success) current = result.data
    } catch {
      // Unreadable: keep this tab's copy.
    }
    return current
  }

  function write(next: LearnerData): LearnerData {
    current = next
    if (readOnly) throw new SaveError('read-only', next)
    if (!persistent) throw new SaveError('unavailable', next)
    try {
      target.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Most often the browser's storage quota is full.
      throw new SaveError('full', next)
    }
    return next
  }

  return {
    async load(): Promise<LoadResult> {
      if (!persistent) {
        current = emptyLearnerData()
        return { data: current, problem: { kind: 'unavailable' } }
      }

      const raw = target.getItem(STORAGE_KEY)
      if (raw === null) {
        current = emptyLearnerData()
        return { data: current, problem: null }
      }

      let parsed: unknown
      try {
        parsed = JSON.parse(raw)
      } catch {
        return damaged(raw)
      }

      const migrated = migrate(parsed)
      if (!migrated.ok) {
        if (migrated.reason === 'newer-version') {
          readOnly = true
          current = emptyLearnerData()
          return { data: current, problem: { kind: 'newer-version' } }
        }
        return damaged(raw)
      }

      const result = learnerDataSchema.safeParse(migrated.data)
      if (!result.success) return damaged(raw)

      current = result.data
      return { data: current, problem: null }
    },

    watch(onChange) {
      if (!persistent) return () => {}
      return listen(STORAGE_KEY, () => {
        const before = current
        const next = latest()
        if (next !== before) onChange(next)
      })
    },

    async recordChapterVisit(chapterId, now) {
      const current = latest()
      const at = now.toISOString()
      const previous = current.chapterVisits[chapterId]
      // One record per chapter per day (UTC), not one per visit, so the synced history stays small.
      // The ID is the same on every device, so two devices visiting on the same day share one cloud row.
      const id = `visit:${chapterId}:${at.slice(0, 10)}`
      const today = current.visitRecords.find((record) => record.id === id)
      const visitRecords = !today
        ? [...current.visitRecords, { id, chapterId, firstAt: at, lastAt: at }]
        : today.serverReceivedAt
          ? current.visitRecords // Already sent: cloud rows never change. chapterVisits below still updates.
          : current.visitRecords.map((record) => (record.id === id ? { ...record, lastAt: at } : record))
      return write({
        ...current,
        chapterVisits: { ...current.chapterVisits, [chapterId]: { firstAt: previous?.firstAt ?? at, lastAt: at } },
        visitRecords,
      })
    },

    async saveActiveSession(session) {
      const current = latest()
      // A late save must never bring back a quiz that was already submitted, here or in another tab.
      if (current.sessions.some((s) => s.id === session.id)) return current
      if (discarded.has(session.id)) return current
      const slot = slotFor(session.type)
      // A different unfinished quiz already in this slot is never replaced (another tab may have started it).
      const holding = current[slot]
      if (holding && holding.id !== session.id) return current
      return write({ ...current, [slot]: session } as LearnerData)
    },

    async discardSession(sessionId) {
      discarded.add(sessionId)
      const current = latest()
      const inExam = current.activeSession?.id === sessionId
      const inPractice = current.practiceSession?.id === sessionId
      if (!inExam && !inPractice) return current
      return write({
        ...current,
        activeSession: inExam ? null : current.activeSession,
        practiceSession: inPractice ? null : current.practiceSession,
      })
    },

    async submitSession(session, attempts) {
      const current = latest()
      // Idempotent: a double click, a retry, or the same quiz submitted in two tabs is recorded once.
      if (current.sessions.some((s) => s.id === session.id)) return current
      return write({
        ...current,
        sessions: [...current.sessions, session],
        attempts: [...current.attempts, ...attempts],
        activeSession: current.activeSession?.id === session.id ? null : current.activeSession,
        practiceSession: current.practiceSession?.id === session.id ? null : current.practiceSession,
      })
    },

    async saveMockSession(session) {
      const current = latest()
      if (current.mockResults.some((r) => r.id === session.id)) return current
      if (discarded.has(session.id)) return current
      if (current.mockSession && current.mockSession.id !== session.id) return current
      return write({ ...current, mockSession: session })
    },

    async discardMockSession(sessionId) {
      discarded.add(sessionId)
      const current = latest()
      if (current.mockSession?.id !== sessionId) return current
      return write({ ...current, mockSession: null })
    },

    async submitMock(result, attempts) {
      const current = latest()
      // Idempotent: the clock and the Submit button can fire together, or two tabs can both submit.
      if (current.mockResults.some((r) => r.id === result.id)) return current
      return write({
        ...current,
        mockResults: [...current.mockResults, result],
        attempts: [...current.attempts, ...attempts],
        mockSession: current.mockSession?.id === result.id ? null : current.mockSession,
      })
    },

    async recordWordReview(review) {
      const current = latest()
      // Idempotent, like submitSession: a double tap or a retry is recorded once.
      if (current.wordReviews.some((r) => r.id === review.id)) return current
      // Each new answer also folds any answers older than two months into summaries (domain/words/compaction.ts).
      return write(compactReviews({ ...current, wordReviews: [...current.wordReviews, review] }, new Date(review.reviewedAt)))
    },

    async recordDrillReview(review) {
      const current = latest()
      if (current.drillReviews.some((r) => r.id === review.id)) return current
      return write(compactReviews({ ...current, drillReviews: [...current.drillReviews, review] }, new Date(review.reviewedAt)))
    },

    async recordListeningAnswer(answer) {
      const current = latest()
      if (current.listeningAnswers.some((a) => a.id === answer.id)) return current
      return write({ ...current, listeningAnswers: [...current.listeningAnswers, answer] })
    },

    async saveTutorSession(session) {
      const checked = tutorSessionSchema.parse(session)
      const current = latest()
      const previous = current.tutorSessions.find((s) => s.id === checked.id)
      // A delayed save from an older tab must not replace a longer conversation.
      if (previous && previous.turns.length >= checked.turns.length) return current
      return write({ ...current, tutorSessions: [...current.tutorSessions.filter((s) => s.id !== checked.id), checked] })
    },

    async saveCorrection(item) {
      const checked = savedCorrectionSchema.parse(item)
      const current = latest()
      if (current.savedCorrections.some((c) => c.id === checked.id)) return current
      return write({ ...current, savedCorrections: [...current.savedCorrections, checked] })
    },

    async editSavedCorrection(id, wording, now) {
      const current = latest()
      // Removed in another tab while this one was editing: a late edit must not bring it back.
      const item = current.savedCorrections.find((c) => c.id === id)
      if (!item) return current
      const edited = savedCorrectionSchema.parse(withEdit(item, wording, now))
      return write({ ...current, savedCorrections: current.savedCorrections.map((c) => (c.id === id ? edited : c)) })
    },

    async removeSavedCorrection(id) {
      const current = latest()
      if (!current.savedCorrections.some((c) => c.id === id)) return current
      return write({ ...current, savedCorrections: current.savedCorrections.filter((c) => c.id !== id) })
    },

    async saveProblemReport(report) {
      const checked = problemReportSchema.parse(report)
      const current = latest()
      return write({ ...current, problemReports: [...current.problemReports.filter((r) => r.id !== checked.id), checked] })
    },

    async removeProblemReport(id) {
      const current = latest()
      return write({ ...current, problemReports: current.problemReports.filter((r) => r.id !== id) })
    },

    async addOwnCards(cards) {
      const current = latest()
      const cardRecords = addCards(current.cardRecords, cards)
      return cardRecords.length === current.cardRecords.length ? current : write({ ...current, cardRecords })
    },

    async removeOwnCard(id) {
      const current = latest()
      const cardRecords = removeCard(current.cardRecords, id)
      return cardRecords.length === current.cardRecords.length ? current : write({ ...current, cardRecords })
    },

    async markBackedUp(now) {
      const current = latest()
      return write({ ...current, lastBackupAt: now.toISOString() })
    },

    async snoozeBackupReminder(until) {
      const current = latest()
      return write({ ...current, backupReminderSnoozedUntil: until.toISOString() })
    },

    async forgetAll() {
      latest()
      return write(emptyLearnerData())
    },

    async mergeRecords(data) {
      const checked = learnerDataSchema.parse(data)
      const current = latest()
      // A new device downloads every review ever made, so fold the old ones here too, before they fill the storage.
      const merged = compactReviews(mergeLearnerData(current, checked), new Date())
      if (JSON.stringify(merged) === JSON.stringify(current)) return current
      return write(merged)
    },

    async restoreBackup(data) {
      const checked = learnerDataSchema.parse(data)
      const current = latest()
      const restored = restoreLearnerData(current, checked)
      if (JSON.stringify(restored) === JSON.stringify(current)) return current
      return write(restored)
    },

    async replaceAll(data) {
      const checked = learnerDataSchema.parse(data)
      readOnly = false
      return write(checked)
    },
  }

  /** Keeps the unreadable text under a separate key, so nothing is silently lost. */
  function damaged(raw: string): LoadResult {
    current = emptyLearnerData()
    const copyKey = `${DAMAGED_COPY_PREFIX}${new Date().toISOString()}`
    try {
      target.setItem(copyKey, raw)
      return { data: current, problem: { kind: 'damaged', copyKey } }
    } catch {
      return { data: current, problem: { kind: 'damaged', copyKey: null } }
    }
  }
}
