import type { LearnerData } from '../domain/learnerData'
import { restoreCards } from '../domain/words/ownCards'

/** Payloads are immutable. Only a server receipt may be attached to an existing record. */
function union<T extends { id: string; serverReceivedAt?: string }>(local: T[], incoming: T[]): T[] {
  const records = new Map(local.map((record) => [record.id, record]))
  for (const record of incoming) {
    const existing = records.get(record.id)
    if (!existing) records.set(record.id, record)
    else if (!existing.serverReceivedAt && record.serverReceivedAt) {
      records.set(record.id, { ...existing, serverReceivedAt: record.serverReceivedAt })
    }
  }
  return [...records.values()]
}

export function mergeLearnerData(local: LearnerData, incoming: LearnerData): LearnerData {
  const sessions = union(local.sessions, incoming.sessions)
  const chapterVisits = { ...local.chapterVisits }
  for (const [id, visit] of Object.entries(incoming.chapterVisits)) {
    const previous = chapterVisits[id]
    chapterVisits[id] = previous ? {
      firstAt: previous.firstAt < visit.firstAt ? previous.firstAt : visit.firstAt,
      lastAt: previous.lastAt > visit.lastAt ? previous.lastAt : visit.lastAt,
    } : visit
  }
  const active = local.activeSession ?? incoming.activeSession
  const practice = local.practiceSession ?? incoming.practiceSession
  const mockResults = union(local.mockResults, incoming.mockResults)
  const mock = local.mockSession ?? incoming.mockSession
  // Summaries are lossy snapshots, not additive counters. Keep the newer snapshot.
  const summaries = (a: LearnerData['wordSummaries'], b: LearnerData['wordSummaries']) => {
    const merged = { ...a }
    for (const [id, item] of Object.entries(b)) {
      if (!merged[id] || item.lastReviewedAt > merged[id].lastReviewedAt) merged[id] = item
    }
    return merged
  }
  return {
    ...local,
    chapterVisits,
    practiceSession: practice && !sessions.some((s) => s.id === practice.id) ? practice : null,
    mockSession: mock && !mockResults.some((s) => s.id === mock.id) ? mock : null,
    mockResults,
    wordReviews: union(local.wordReviews, incoming.wordReviews),
    drillReviews: union(local.drillReviews, incoming.drillReviews),
    wordSummaries: summaries(local.wordSummaries, incoming.wordSummaries),
    drillSummaries: summaries(local.drillSummaries, incoming.drillSummaries),
    // These editable records are device-local. An existing local copy wins on backup import.
    tutorSessions: union(local.tutorSessions, incoming.tutorSessions),
    savedCorrections: union(local.savedCorrections, incoming.savedCorrections),
    problemReports: union(local.problemReports, incoming.problemReports),
    listeningAnswers: union(local.listeningAnswers, incoming.listeningAnswers),
    cardRecords: union(local.cardRecords, incoming.cardRecords),
    visitRecords: union(local.visitRecords, incoming.visitRecords),
    sessions,
    attempts: union(local.attempts, incoming.attempts),
    activeSession: active && !sessions.some((session) => session.id === active.id) ? active : null,
  }
}

/** The same progress as if no server had received it yet, so the next account's sync sends all of it. */
export function withoutReceipts(data: LearnerData): LearnerData {
  const unsent = <T extends { serverReceivedAt?: string }>(records: T[]) => records.map(({ serverReceivedAt: _receipt, ...record }) => record as T)
  return {
    ...data, sessions: unsent(data.sessions), attempts: unsent(data.attempts),
    visitRecords: unsent(data.visitRecords), cardRecords: unsent(data.cardRecords),
    wordReviews: unsent(data.wordReviews), drillReviews: unsent(data.drillReviews),
    listeningAnswers: unsent(data.listeningAnswers),
  }
}

/**
 * Adds what is missing from a backup file. The backup may come from another account, so its server receipts prove
 * nothing here: without them, sync sends the records again, and the server keeps the first copy of any it has.
 */
export function restoreLearnerData(local: LearnerData, backup: LearnerData): LearnerData {
  return {
    ...mergeLearnerData(local, { ...withoutReceipts(backup), cardRecords: [] }),
    cardRecords: restoreCards(local.cardRecords, backup.cardRecords),
  }
}
