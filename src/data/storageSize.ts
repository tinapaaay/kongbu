import type { LearnerData } from '../domain/learnerData'

/**
 * How much room saved progress takes in this browser.
 *
 * localStorage keeps text as UTF-16, two bytes per character, and most browsers allow a site
 * about 5 MB. The exact limit isn't exposed, so 5 MB is used as a careful estimate.
 * Compaction (domain/words/compaction.ts) keeps flashcard and drill history small; quiz answers
 * still add up slowly, which is what this measures.
 */
export const STORAGE_BUDGET_BYTES = 5 * 1024 * 1024

export type StorageLevel = 'ok' | 'high' | 'nearly-full'

export function savedSizeBytes(data: LearnerData): number {
  return JSON.stringify(data).length * 2
}

/** "high" from 70%, "nearly-full" from 90%, so there is time to act before saves fail. */
export function storageLevel(bytes: number, budget: number = STORAGE_BUDGET_BYTES): StorageLevel {
  const share = bytes / budget
  if (share >= 0.9) return 'nearly-full'
  if (share >= 0.7) return 'high'
  return 'ok'
}

/** "0.6 MB" or "48 KB": short and readable. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
