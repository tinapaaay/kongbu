/**
 * Takes turns between a chapter's grammar points: the first drill of each, then the second of each, and so on.
 * Chapter files list one grammar point's drills after another, so without this the ten new drills of a session
 * could all practice the same one.
 */
export function mixGrammar<T extends { conceptId: string }>(drills: readonly T[]): T[] {
  const groups = new Map<string, T[]>()
  for (const drill of drills) groups.set(drill.conceptId, [...(groups.get(drill.conceptId) ?? []), drill])
  const longest = Math.max(0, ...[...groups.values()].map((group) => group.length))
  return Array.from({ length: longest }, (_, turn) => [...groups.values()].flatMap((group) => group.slice(turn, turn + 1))).flat()
}
