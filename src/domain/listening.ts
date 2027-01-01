import type { ListeningAnswer } from './learnerData'

/**
 * How many of these items were right by ear, going by the latest answer for each.
 * null when none has been answered by ear. Answers with the script, or without the sound, are not listening.
 */
export function listeningScore(items: readonly { id: string }[], answers: readonly ListeningAnswer[]): number | null {
  const latest = new Map<string, ListeningAnswer>()
  for (const a of answers) {
    if (a.by !== 'listening') continue
    const known = latest.get(a.itemId)
    if (!known || a.answeredAt >= known.answeredAt) latest.set(a.itemId, a)
  }
  const heard = items.flatMap((item) => latest.get(item.id) ?? [])
  return heard.length === 0 ? null : heard.filter((a) => a.correct).length
}
