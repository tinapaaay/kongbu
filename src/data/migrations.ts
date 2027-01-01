import { cardRecordId } from '../domain/words/ownCards'

/**
 * Saved data carries a schemaVersion. When the format changes, add a step here that upgrades version N to N + 1,
 * so old saved progress keeps working. When a change needs a new version, and the checklist: docs/ADR-004-saved-data-versions.md.
 */
export const CURRENT_SCHEMA_VERSION = 17

type Migration = (data: Record<string, unknown>) => Record<string, unknown>

/**
 * Version 1 → 2: Chapter 11's "household chore words" concept was split into laundry,
 * cleaning, and cooking words, so a right answer about brooms no longer fixes a laundry mistake.
 * The question → concept list is copied here on purpose: a migration must keep working
 * the same way forever, even after the study content changes again.
 */
const SPLIT_HOUSEHOLD_CHORES: Record<string, string> = {
  'ch11-q001': 'vocabulary.cleaning',
  'ch11-q002': 'vocabulary.laundry',
  'ch11-q010': 'vocabulary.cooking',
  'ch11-q011': 'vocabulary.cleaning',
  'ch11-q015': 'vocabulary.cooking',
  'ch11-q016': 'vocabulary.cleaning',
  'ch11-q018': 'vocabulary.laundry',
}

function splitHouseholdChores(data: Record<string, unknown>): Record<string, unknown> {
  if (!Array.isArray(data.attempts)) return data
  return {
    ...data,
    attempts: data.attempts.map((attempt: unknown) => {
      if (typeof attempt !== 'object' || attempt === null) return attempt
      const a = attempt as Record<string, unknown>
      const next = typeof a.questionId === 'string' ? SPLIT_HOUSEHOLD_CHORES[a.questionId] : undefined
      return a.conceptId === 'vocabulary.household-chores' && next ? { ...a, conceptId: next } : a
    }),
  }
}

/**
 * Version 2 → 3: flashcard reviews arrived. Older progress simply has none yet.
 * The version goes up (instead of quietly adding an optional field) so an older copy of the app,
 * still open in another tab, refuses to save over data it doesn't understand and can't erase reviews.
 */
function addWordReviews(data: Record<string, unknown>): Record<string, unknown> {
  return Array.isArray(data.wordReviews) ? data : { ...data, wordReviews: [] }
}

/** Version 3 → 4: form drills arrived. Older progress has no drill answers yet. Same reason for a new version as above. */
function addDrillReviews(data: Record<string, unknown>): Record<string, unknown> {
  return Array.isArray(data.drillReviews) ? data : { ...data, drillReviews: [] }
}

/**
 * Version 4 → 5: old reviews can be folded into summaries, so saved progress stops growing without limit.
 * Upgrading only adds the empty summaries; the folding itself happens on the next save.
 */
function addReviewSummaries(data: Record<string, unknown>): Record<string, unknown> {
  return {
    ...data,
    wordSummaries: data.wordSummaries ?? {},
    drillSummaries: data.drillSummaries ?? {},
  }
}

/**
 * Version 7 → 8: an unfinished exam and unfinished practice get separate slots, so practicing never
 * blocks or replaces a saved exam. A saved guided study or concept review moves, unchanged, to the
 * new practice slot; a practice exam stays where it is.
 */
function splitSessionSlots(data: Record<string, unknown>): Record<string, unknown> {
  const active = data.activeSession
  const isPractice =
    typeof active === 'object' && active !== null && (active as Record<string, unknown>).type !== 'chapter-practice'
  return isPractice
    ? { ...data, activeSession: null, practiceSession: active }
    : { ...data, practiceSession: data.practiceSession ?? null }
}

/**
 * Version 13 → 14: your own flashcards become a list of cards added and removed, so account sync can combine devices
 * (docs/ADR-002). Record ids come from each card's text and date, so upgrading the same data again gives the same records.
 * The version goes up because an older app tab would drop the list when it saves; now that tab becomes read-only instead.
 * A damaged entry is passed on unchanged, so the check after upgrading reports it instead of it quietly disappearing.
 */
function cardsToRecords({ ownCards, ...data }: Record<string, unknown>): Record<string, unknown> {
  if (!Array.isArray(ownCards)) return { ...data, cardRecords: ownCards ?? [] }
  return {
    ...data,
    cardRecords: ownCards.map((card: unknown, position) => {
      if (typeof card !== 'object' || card === null) return card
      const { ko, en, addedAt } = card as { ko: string; en: string; addedAt: string }
      return { kind: 'added', id: cardRecordId({ ko, en, addedAt }), ko, en, addedAt, position }
    }),
  }
}

/** Upgrades keyed by the version they upgrade FROM. */
const migrations: Record<number, Migration> = {
  // Version 11 → 12: durable visit IDs and receipts protect the sync queue from older tabs.
  11: (data) => ({ ...data, visitRecords: data.visitRecords ?? Object.entries((data.chapterVisits ?? {}) as Record<string, { firstAt: string; lastAt: string }>).map(([chapterId, visit]) => visit && typeof visit === 'object' ? { id: `legacy-visit:${chapterId}:${visit.firstAt}:${visit.lastAt}`, chapterId, ...visit } : visit) }),
  1: splitHouseholdChores,
  2: addWordReviews,
  3: addDrillReviews,
  4: addReviewSummaries,
  // Version 5 → 6 adds guided-study sessions ("Study with tutor"). Saved data needs no changes:
  // the version goes up only so an older app tab, which doesn't know guided study, refuses to save over it.
  5: (data) => data,
  // Version 6 → 7 adds AI tutor conversations; preserve all existing progress.
  6: (data) => ({ ...data, tutorSessions: [] }),
  7: splitSessionSlots,
  // Version 8 → 9: AI tutor replies save when they were sent (turn.at), so the Dashboard can count them as
  // study. Older replies are left without a date rather than guessed. The version goes up so an older app
  // tab, which would drop the new field when it saves a conversation, refuses to save over it.
  8: (data) => data,
  // Version 9 → 10: timed mock tests (issue #24) get their own slot and results list. Older progress has none.
  // The version goes up because an older app tab would drop both when it saves, losing a test in progress and
  // its results; the higher version makes that tab read-only instead.
  9: (data) => ({ ...data, mockSession: data.mockSession ?? null, mockResults: Array.isArray(data.mockResults) ? data.mockResults : [] }),
  // Version 10 → 11: AI corrections saved for practice (issue #22). Nothing is saved from older conversations: saving is
  // the learner's choice. The version goes up because an older app tab would drop the list, with the learner's own edits,
  // when it saves; the higher version makes that tab read-only instead.
  10: (data) => ({ ...data, savedCorrections: Array.isArray(data.savedCorrections) ? data.savedCorrections : [] }),
  // Version 12 → 13: flashcards the learner imports (issue #51). The version goes up because an older app tab would drop
  // the cards when it saves, and would call reviews of them damaged; the higher version makes that tab read-only instead.
  12: (data) => ({ ...data, ownCards: Array.isArray(data.ownCards) ? data.ownCards : [] }),
  13: cardsToRecords,
  // Version 14 → 15: flashcard and drill reviews sync, so each can carry a server receipt. Saved data needs no changes. The
  // version goes up because an older app tab would fold reviews that haven't been sent yet, and they would never reach the
  // account; the higher version makes that tab read-only instead.
  14: (data) => data,
  // Version 15 → 16: problems reported in questions. The version goes up because an older app tab would drop the reports,
  // with the learner's notes, when it saves; the higher version makes that tab read-only instead.
  15: (data) => ({ ...data, problemReports: Array.isArray(data.problemReports) ? data.problemReports : [] }),
  // Version 16 → 17: listening answers. The version goes up because an older app tab would drop them when it saves; the
  // higher version makes that tab read-only instead.
  16: (data) => ({ ...data, listeningAnswers: Array.isArray(data.listeningAnswers) ? data.listeningAnswers : [] }),
}

export type MigrationResult =
  | { ok: true; data: unknown }
  | { ok: false; reason: 'not-an-object' | 'missing-version' | 'newer-version'; version?: number }

export function migrate(raw: unknown): MigrationResult {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return { ok: false, reason: 'not-an-object' }
  let data = raw as Record<string, unknown>
  let version = data.schemaVersion
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) {
    return { ok: false, reason: 'missing-version' }
  }
  // Data from a newer app version must not be downgraded or overwritten.
  if (version > CURRENT_SCHEMA_VERSION) return { ok: false, reason: 'newer-version', version }

  while (version < CURRENT_SCHEMA_VERSION) {
    const step = migrations[version]
    if (!step) return { ok: false, reason: 'missing-version', version }
    data = step(data)
    version += 1
    data = { ...data, schemaVersion: version }
  }
  return { ok: true, data }
}
