import { BACKUP_SNOOZE_DAYS } from '../domain/backupReminder'
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { LearnerData } from '../domain/learnerData'
import { backupFileName, createBackup } from './backup'
import { LearnerDataContext, type LearnerDataContextValue } from './learnerDataContext'
import { SaveError, type LearnerRepository, type LoadProblem } from './LearnerRepository'
import { requestPersistentStorage } from './storageSafety'

const systemNow = () => new Date()

interface LearnerDataProviderProps {
  repository: LearnerRepository
  /** The current time. Tests pass a fixed clock. */
  now?: () => Date
  children: ReactNode
}

/**
 * Loads saved progress once, then shares it with every screen.
 * All changes go through here, so a failed save always becomes a visible warning.
 */
export function LearnerDataProvider({ repository, now = systemNow, children }: LearnerDataProviderProps) {
  const [data, setData] = useState<LearnerData | null>(null)
  const [loadProblem, setLoadProblem] = useState<LoadProblem | null>(null)
  const [saveProblem, setSaveProblem] = useState<SaveError['kind'] | null>(null)

  useEffect(() => {
    let cancelled = false
    repository.load().then((result) => {
      if (cancelled) return
      setData(result.data)
      setLoadProblem(result.problem)
    })
    return () => {
      cancelled = true
    }
  }, [repository])

  // When another tab saves, show its changes here too, so this tab never works from an old copy.
  useEffect(() => repository.watch(setData), [repository])

  /** Runs one change, keeps the result on screen, and records whether it was saved. */
  const run = useCallback(async (change: () => Promise<LearnerData>): Promise<LearnerData> => {
    try {
      const next = await change()
      setData(next)
      setSaveProblem(null)
      return next
    } catch (error) {
      if (error instanceof SaveError) {
        setData(error.data)
        setSaveProblem(error.kind)
        return error.data
      }
      throw error
    }
  }, [])

  // The actions never change, so screens can safely list them in effect dependencies.
  const actions = useMemo(
    () => ({
      recordChapterVisit: async (chapterId: string) => {
        await run(() => repository.recordChapterVisit(chapterId, now()))
      },
      saveActiveSession: async (session: Parameters<LearnerRepository['saveActiveSession']>[0]) => {
        return run(() => repository.saveActiveSession(session))
      },
      discardSession: async (sessionId: string) => {
        await run(() => repository.discardSession(sessionId))
      },
      submitSession: async (...args: Parameters<LearnerRepository['submitSession']>) => {
        await run(() => repository.submitSession(...args))
        // Now there is progress worth keeping, ask the browser not to clear it. Fine if it says no.
        void requestPersistentStorage()
      },
      saveMockSession: async (session: Parameters<LearnerRepository['saveMockSession']>[0]) => {
        return run(() => repository.saveMockSession(session))
      },
      discardMockSession: async (sessionId: string) => {
        await run(() => repository.discardMockSession(sessionId))
      },
      submitMock: async (...args: Parameters<LearnerRepository['submitMock']>) => {
        await run(() => repository.submitMock(...args))
        void requestPersistentStorage()
      },
      recordWordReview: async (review: Parameters<LearnerRepository['recordWordReview']>[0]) => {
        await run(() => repository.recordWordReview(review))
        void requestPersistentStorage()
      },
      recordListeningAnswer: async (answer: Parameters<LearnerRepository['recordListeningAnswer']>[0]) => {
        await run(() => repository.recordListeningAnswer(answer))
      },
      recordDrillReview: async (review: Parameters<LearnerRepository['recordDrillReview']>[0]) => {
        await run(() => repository.recordDrillReview(review))
        void requestPersistentStorage()
      },
      saveTutorSession: async (session: Parameters<LearnerRepository['saveTutorSession']>[0]) => {
        await run(() => repository.saveTutorSession(session))
      },
      saveCorrection: async (item: Parameters<LearnerRepository['saveCorrection']>[0]) => {
        await run(() => repository.saveCorrection(item))
        void requestPersistentStorage()
      },
      editSavedCorrection: async (id: string, wording: { corrected: string; explanationEn: string }) => {
        await run(() => repository.editSavedCorrection(id, wording, now()))
      },
      removeSavedCorrection: async (id: string) => {
        await run(() => repository.removeSavedCorrection(id))
      },
      saveProblemReport: async (report: Parameters<LearnerRepository['saveProblemReport']>[0]) => {
        await run(() => repository.saveProblemReport(report))
      },
      removeProblemReport: async (id: string) => {
        await run(() => repository.removeProblemReport(id))
      },
      addOwnCards: async (cards: Parameters<LearnerRepository['addOwnCards']>[0]) => {
        let saved = true
        await run(async () => {
          try { return await repository.addOwnCards(cards) }
          catch (error) { saved = false; throw error }
        })
        if (saved) void requestPersistentStorage()
        return saved
      },
      removeOwnCard: async (id: string) => {
        await run(() => repository.removeOwnCard(id))
      },
      exportBackup: async () => {
        const at = now()
        const updated = await run(() => repository.markBackedUp(at))
        return { fileName: backupFileName(at), text: createBackup(updated, at) }
      },
      restoreBackup: async (next: LearnerData) => {
        let saved = true
        await run(async () => {
          try { return await repository.restoreBackup(next) }
          catch (error) { saved = false; throw error }
        })
        if (saved) setLoadProblem(null)
        return saved
      },
      snoozeBackupReminder: async () => {
        const until = new Date(now().getTime() + BACKUP_SNOOZE_DAYS * 86_400_000)
        await run(() => repository.snoozeBackupReminder(until))
      },
      replaceAll: async (next: LearnerData) => {
        await run(() => repository.replaceAll(next))
        setLoadProblem(null)
      },
    }),
    [repository, now, run],
  )

  const value = useMemo<LearnerDataContextValue | null>(
    () => (data ? { data, loadProblem, saveProblem, ...actions } : null),
    [data, loadProblem, saveProblem, actions],
  )

  if (!value) {
    return (
      <p role="status" style={{ padding: 'var(--spacing-lg)' }}>
        Loading your progress…
      </p>
    )
  }

  return <LearnerDataContext.Provider value={value}>{children}</LearnerDataContext.Provider>
}
