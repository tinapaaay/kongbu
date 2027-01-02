import type { LearnerData, ListeningAnswer } from './learnerData'
import { defaultRandom, shuffle, type Random } from './random'

/** One mixed session: short enough for one sitting. */
export const MIXED_LISTENING_SIZE = 10
/** With nothing studied yet, mixed listening starts at the beginning of the book. */
const FIRST_CHAPTERS = 3

/** The latest answer by ear for each item. Answers with the script, or without the sound, are not listening. */
function latestByEar(answers: readonly ListeningAnswer[]): Map<string, ListeningAnswer> {
  const latest = new Map<string, ListeningAnswer>()
  for (const a of answers) {
    if (a.by !== 'listening') continue
    const known = latest.get(a.itemId)
    if (!known || a.answeredAt >= known.answeredAt) latest.set(a.itemId, a)
  }
  return latest
}

/** How many of these items were right by ear, going by the latest answer for each. null when none has been answered by ear. */
export function listeningScore(items: readonly { id: string }[], answers: readonly ListeningAnswer[]): number | null {
  const latest = latestByEar(answers)
  const heard = items.flatMap((item) => latest.get(item.id) ?? [])
  return heard.length === 0 ? null : heard.filter((a) => a.correct).length
}

/** Items whose latest answer by ear was wrong, the longest-waiting first. */
export function toHearAgain(answers: readonly ListeningAnswer[]): ListeningAnswer[] {
  return [...latestByEar(answers).values()].filter((a) => !a.correct).sort((x, y) => x.answeredAt.localeCompare(y.answeredAt))
}

/** The chapters a mixed session draws from: every one you have opened or answered something in. */
export function mixedListeningChapterIds(data: Pick<LearnerData, 'chapterVisits' | 'attempts' | 'listeningAnswers'>, available: readonly string[]): string[] {
  const seen = new Set([...Object.keys(data.chapterVisits), ...data.attempts.map((a) => a.chapterId), ...data.listeningAnswers.map((a) => a.chapterId)])
  const studied = available.filter((id) => seen.has(id))
  return studied.length > 0 ? studied : available.slice(0, FIRST_CHAPTERS)
}

/**
 * Items for one session: missed by ear first, then not heard yet (chapters take turns), then the ones heard longest ago.
 * The chosen items are shuffled, so their place doesn't tell which were missed.
 */
export function buildMixedListening<T extends { id: string; chapterId: string }>(
  items: readonly T[],
  answers: readonly ListeningAnswer[],
  size = MIXED_LISTENING_SIZE,
  random: Random = defaultRandom,
): T[] {
  const latest = latestByEar(answers)
  const byId = new Map(items.map((i) => [i.id, i]))
  const missed = toHearAgain(answers).flatMap((a) => byId.get(a.itemId) ?? [])
  const byChapter = new Map<string, T[]>()
  for (const item of shuffle([...items], random)) {
    if (!latest.has(item.id)) byChapter.set(item.chapterId, [...(byChapter.get(item.chapterId) ?? []), item])
  }
  const queues = [...byChapter.values()]
  const rounds = Math.max(0, ...queues.map((q) => q.length))
  const fresh = Array.from({ length: rounds }, (_, round) => queues.flatMap((q) => q.slice(round, round + 1))).flat()
  const known = items.filter((i) => latest.get(i.id)?.correct).sort((x, y) => latest.get(x.id)!.answeredAt.localeCompare(latest.get(y.id)!.answeredAt))
  return shuffle([...missed, ...fresh, ...known].slice(0, size), random)
}
