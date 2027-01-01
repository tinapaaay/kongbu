import type { SavedCorrection } from '../domain/savedCorrections'
import type { ProblemReport } from '../domain/problemReports'
import type { OwnCard } from '../domain/words/ownCards'
import type { TutorSession } from '../domain/tutor'
import type { ActiveSession, Attempt, CompletedSession, DrillReview, LearnerData, ListeningAnswer, MockResult, MockSession, WordReview } from '../domain/learnerData'

/**
 * Every way the app is allowed to read or change saved learner data.
 * Screens never touch storage directly. Phase 2 can add a Supabase version of this
 * interface without changing any screen.
 *
 * Methods are async (they return Promises) even though localStorage is instant,
 * because a database is not. Each change returns the full updated data.
 */
export interface LearnerRepository {
  load(): Promise<LoadResult>
  /**
   * Calls `onChange` with the new data whenever progress changes somewhere else,
   * such as another open tab. Returns a function that stops watching.
   */
  watch(onChange: (data: LearnerData) => void): () => void
  recordChapterVisit(chapterId: string, now: Date): Promise<LearnerData>
  /**
   * Saves a quiz in progress in its slot (exam or practice). Changes nothing if that quiz was already
   * submitted, or if a different unfinished quiz holds the slot: check the returned data for which one is there.
   */
  saveActiveSession(session: ActiveSession): Promise<LearnerData>
  /**
   * Throws away an unfinished quiz without scoring it, from whichever slot holds it.
   * A late save of that quiz from this tab can't bring it back afterwards.
   */
  discardSession(sessionId: string): Promise<LearnerData>
  /** Saves a submitted quiz and its attempts together. Submitting the same quiz twice changes nothing. */
  submitSession(session: CompletedSession, attempts: Attempt[]): Promise<LearnerData>
  /**
   * Saves a mock test in progress in its own slot. Like saveActiveSession, it changes nothing if that test was already
   * submitted or discarded, or if a different unfinished mock test holds the slot.
   */
  saveMockSession(session: MockSession): Promise<LearnerData>
  /** Throws away an unfinished mock test unscored. A late save of it can't bring it back. */
  discardMockSession(sessionId: string): Promise<LearnerData>
  /** Saves a finished mock test and its answers together. Submitting the same test twice (by hand and by the clock) changes nothing. */
  submitMock(result: MockResult, attempts: Attempt[]): Promise<LearnerData>
  /** Saves one flashcard answer. Saving the same review twice changes nothing. */
  recordWordReview(review: WordReview): Promise<LearnerData>
  /** Saves one form-drill answer. Saving the same answer twice changes nothing. */
  recordDrillReview(review: DrillReview): Promise<LearnerData>
  /** Saves one listening answer. Saving the same answer twice changes nothing. */
  recordListeningAnswer(answer: ListeningAnswer): Promise<LearnerData>
  saveTutorSession(session: TutorSession): Promise<LearnerData>
  /** Keeps one AI correction for practice. Saving it again, from any tab, changes nothing, so an edit is never undone. */
  saveCorrection(item: SavedCorrection): Promise<LearnerData>
  /** Saves the learner's wording for a kept correction. Changes nothing if it was removed meanwhile. */
  editSavedCorrection(id: string, wording: { corrected: string; explanationEn: string }, now: Date): Promise<LearnerData>
  removeSavedCorrection(id: string): Promise<LearnerData>
  /** Keeps a reported problem. A second report on the same item replaces the first. */
  saveProblemReport(report: ProblemReport): Promise<LearnerData>
  removeProblemReport(id: string): Promise<LearnerData>
  /** Adds imported flashcards. A word that is already here is kept as it is, never replaced. */
  addOwnCards(cards: Omit<OwnCard, 'id'>[]): Promise<LearnerData>
  /** Removes one imported card. Its past reviews stay saved, and count again if it is imported again. */
  removeOwnCard(id: string): Promise<LearnerData>
  /** Combines records from this learner's account with the ones here. */
  mergeRecords(data: LearnerData): Promise<LearnerData>
  /** Adds what is missing here from a checked backup file. Nothing here is replaced or removed. */
  restoreBackup(data: LearnerData): Promise<LearnerData>
  forgetAll(): Promise<LearnerData>
  markBackedUp(now: Date): Promise<LearnerData>
  /** Hides the Dashboard's backup reminder until the given time. */
  snoozeBackupReminder(until: Date): Promise<LearnerData>
  /** Replaces all progress, e.g. from a checked backup. */
  replaceAll(data: LearnerData): Promise<LearnerData>
}

export type LoadProblem =
  /** Saved progress existed but couldn't be read. A raw copy was kept. */
  | { kind: 'damaged'; copyKey: string | null }
  /** Saved by a newer version of the app. Not overwritten. */
  | { kind: 'newer-version' }
  /** The browser blocks storage. Progress lasts only until the page closes. */
  | { kind: 'unavailable' }

export interface LoadResult {
  data: LearnerData
  problem: LoadProblem | null
}

/** Thrown when a change can't be saved. The change is still kept in memory for this visit. */
export class SaveError extends Error {
  readonly kind: 'full' | 'unavailable' | 'read-only'
  /** The data including the change, so the screen can still show it. */
  readonly data: LearnerData

  constructor(kind: SaveError['kind'], data: LearnerData) {
    super(`Progress could not be saved (${kind})`)
    this.name = 'SaveError'
    this.kind = kind
    this.data = data
  }
}
