import type { DrillReview, LearnerData, WordReview } from '../learnerData'
import { cardStates, factsFromDrills, type ReviewFact, type ReviewSummary } from './spacedReview'

/*
  Compaction: keeping saved progress small however long you study.

  Every flashcard and drill answer is saved as a fact, which adds about 20 KB a day of steady use,
  and browsers allow a site only about 5 MB. Scheduling never needs old answers one by one, only
  where each item stands. So facts older than KEEP_DAYS are folded into one summary per item
  (its box, how many reviews, and when the newest folded review was) and then dropped.
  The schedule comes out exactly the same.
*/

/** Facts newer than this many days stay as they are; older ones are folded into summaries. */
export const KEEP_DAYS = 60

function fold<T>(
  facts: readonly T[],
  summaries: Readonly<Record<string, ReviewSummary>>,
  toFact: (item: T) => ReviewFact,
  cutoff: string,
): { facts: T[]; summaries: Record<string, ReviewSummary> } {
  const old = facts.filter((f) => toFact(f).reviewedAt < cutoff)
  if (old.length === 0) return { facts: [...facts], summaries: { ...summaries } }

  const states = cardStates({ facts: old.map(toFact), summaries })
  const next: Record<string, ReviewSummary> = { ...summaries }
  for (const [id, state] of states) {
    next[id] = { chapterId: state.chapterId, box: state.box, reviewCount: state.reviewCount, lastReviewedAt: state.lastReviewedAt }
  }
  return { facts: facts.filter((f) => toFact(f).reviewedAt >= cutoff), summaries: next }
}

const wordFact = (r: WordReview): ReviewFact => r
const drillFact = (r: DrillReview): ReviewFact => factsFromDrills([r])[0]

/**
 * Folds flashcard and drill facts older than `keepDays` into summaries. Returns the same object
 * when there is nothing to fold, so callers can skip a save.
 */
export function compactReviews(data: LearnerData, now: Date, keepDays: number = KEEP_DAYS): LearnerData {
  const cutoff = new Date(now.getTime() - keepDays * 86_400_000).toISOString()
  const hasOld = (list: readonly { reviewedAt: string }[]) => list.some((r) => r.reviewedAt < cutoff)
  if (!hasOld(data.wordReviews) && !hasOld(data.drillReviews)) return data

  const words = fold(data.wordReviews, data.wordSummaries, wordFact, cutoff)
  const drills = fold(data.drillReviews, data.drillSummaries, drillFact, cutoff)
  return {
    ...data,
    wordReviews: words.facts,
    wordSummaries: words.summaries,
    drillReviews: drills.facts,
    drillSummaries: drills.summaries,
  }
}
