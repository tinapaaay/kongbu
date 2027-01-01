import type { SavedCorrection } from '../domain/savedCorrections'
import type { ProblemReport } from '../domain/problemReports'
import type { OwnCard } from '../domain/words/ownCards'
import type { TutorSession } from '../domain/tutor'
import { createContext, useContext } from 'react'
import type { ActiveSession, Attempt, CompletedSession, DrillReview, LearnerData, ListeningAnswer, MockResult, MockSession, WordReview } from '../domain/learnerData'
import type { LoadProblem, SaveError } from './LearnerRepository'

export interface LearnerDataContextValue {
  data: LearnerData
  /** Set when saved progress couldn't be loaded normally. */
  loadProblem: LoadProblem | null
  /** Set when the latest change couldn't be saved. Cleared by the next successful save. */
  saveProblem: SaveError['kind'] | null
  recordChapterVisit(chapterId: string): Promise<void>
  /** Returns the saved data, so a caller can see which quiz holds the slot. */
  saveActiveSession(session: ActiveSession): Promise<LearnerData>
  /** Throws away an unfinished quiz unscored, so another of its kind can start. */
  discardSession(sessionId: string): Promise<void>
  submitSession(session: CompletedSession, attempts: Attempt[]): Promise<void>
  saveMockSession(session: MockSession): Promise<LearnerData>
  discardMockSession(sessionId: string): Promise<void>
  submitMock(result: MockResult, attempts: Attempt[]): Promise<void>
  recordWordReview(review: WordReview): Promise<void>
  recordDrillReview(review: DrillReview): Promise<void>
  recordListeningAnswer(answer: ListeningAnswer): Promise<void>
  saveTutorSession(session: TutorSession): Promise<void>
  /** Keeps one AI correction for practice. Saving it twice changes nothing. */
  saveCorrection(item: SavedCorrection): Promise<void>
  editSavedCorrection(id: string, wording: { corrected: string; explanationEn: string }): Promise<void>
  removeSavedCorrection(id: string): Promise<void>
  /** Keeps a reported problem. A second report on the same item replaces the first. */
  saveProblemReport(report: ProblemReport): Promise<void>
  removeProblemReport(id: string): Promise<void>
  /** Adds imported flashcards, keeping any already saved. Returns false if they couldn't be saved. */
  addOwnCards(cards: Omit<OwnCard, 'id'>[]): Promise<boolean>
  removeOwnCard(id: string): Promise<void>
  /** Marks the backup time and returns the backup file's name and contents. */
  restoreBackup(data: LearnerData): Promise<boolean>
  exportBackup(): Promise<{ fileName: string; text: string }>
  /** "Remind me later": hides the Dashboard's backup reminder for a few days. */
  snoozeBackupReminder(): Promise<void>
  replaceAll(data: LearnerData): Promise<void>
}

export const LearnerDataContext = createContext<LearnerDataContextValue | null>(null)

/** Read learner data and its actions from any screen inside <LearnerDataProvider>. */
export function useLearnerData(): LearnerDataContextValue {
  const value = useContext(LearnerDataContext)
  if (!value) throw new Error('useLearnerData must be used inside <LearnerDataProvider>')
  return value
}
