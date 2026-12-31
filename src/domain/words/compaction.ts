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
/** On a device that syncs, an answer not sent yet is kept this long even after folding, so it can still be sent. */
export const KEEP_UNSENT_DAYS = 180

type Sendable = { reviewedAt: string; serverReceivedAt?: string }

/**
 * Old answers that stay in the list although the summary already counts them (scheduling skips those, so nothing counts twice):
 * - the one the server received last. Sync downloads only what is newer; without it, every sync would download everything again.
 * - on a device that syncs, those not sent yet, up to KEEP_UNSENT_DAYS, so saved progress still can't grow without end.
 */
function keptForSync<T extends Sendable>(facts: readonly T[], unsentCutoff: string): Set<T> {
  let newest: T | undefined
  for (const f of facts) if (f.serverReceivedAt && f.serverReceivedAt > (newest?.serverReceivedAt ?? '')) newest = f
  if (!newest) return new Set()
  return new Set([newest, ...facts.filter((f) => !f.serverReceivedAt && f.reviewedAt >= unsentCutoff)])
}

function fold<T extends Sendable>(
  facts: readonly T[],
  summaries: Readonly<Record<string, ReviewSummary>>,
  toFact: (item: T) => ReviewFact,
  cutoff: string,
  unsentCutoff: string,
): { facts: T[]; summaries: Record<string, ReviewSummary> } {
  const old = facts.filter((f) => toFact(f).reviewedAt < cutoff)
  if (old.length === 0) return { facts: [...facts], summaries: { ...summaries } }

  const states = cardStates({ facts: old.map(toFact), summaries })
  const next: Record<string, ReviewSummary> = { ...summaries }
  for (const [id, state] of states) {
    next[id] = { chapterId: state.chapterId, box: state.box, reviewCount: state.reviewCount, lastReviewedAt: state.lastReviewedAt }
  }
  const kept = keptForSync(facts, unsentCutoff)
  return { facts: facts.filter((f) => toFact(f).reviewedAt >= cutoff || kept.has(f)), summaries: next }
}

const wordFact = (r: WordReview): ReviewFact => r
const drillFact = (r: DrillReview): ReviewFact => factsFromDrills([r])[0]

/**
 * Folds flashcard and drill facts older than `keepDays` into summaries. Returns the same object
 * when there is nothing to fold, so callers can skip a save.
 */
export function compactReviews(data: LearnerData, now: Date, keepDays: number = KEEP_DAYS): LearnerData {
  const daysAgo = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString()
  const cutoff = daysAgo(keepDays)
  const unsentCutoff = daysAgo(KEEP_UNSENT_DAYS)
  const hasOld = (list: readonly { reviewedAt: string }[]) => list.some((r) => r.reviewedAt < cutoff)
  if (!hasOld(data.wordReviews) && !hasOld(data.drillReviews)) return data

  const words = fold(data.wordReviews, data.wordSummaries, wordFact, cutoff, unsentCutoff)
  const drills = fold(data.drillReviews, data.drillSummaries, drillFact, cutoff, unsentCutoff)
  return {
    ...data,
    wordReviews: words.facts,
    wordSummaries: words.summaries,
    drillReviews: drills.facts,
    drillSummaries: drills.summaries,
  }
}
