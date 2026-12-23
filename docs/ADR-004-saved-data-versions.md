# ADR-004: When saved data needs a new version

**Status:** Accepted · **Date:** 5 December 2026 · **Issue:** #26

## Context

Progress is saved in the browser under `hangul-lab:learner-data`, with a `schemaVersion` (now 12). `src/data/migrations.ts` upgrades older data one step at a time (version N to N + 1). Every step must keep working forever, because a learner can restore a backup from any earlier version.

Two facts shape every change:

1. **An older copy of the app can still be open.** A tab left open, or a Home Screen app that hasn't reloaded, runs the old code against the same saved data.
2. **The old code drops fields it doesn't know.** Zod, which checks saved data, removes unknown fields when it reads. So when an old tab saves, it writes the data back *without* any field added since. That is silent data loss.

A higher version number protects against this: old code refuses to save over data from a newer version (it becomes read-only and says so). That is why most bumps so far were right, even ones that only added a field (3: flashcards, 4: drills, 9: tutor reply times).

## Decision

### No new version: add an optional field

Add the field with `.optional()`, and don't bump the version, **only if all three are true**:

- Data without the field is still valid, and "missing" means a safe default.
- Code reads it that way everywhere (for example `data.x ?? default`), including backups and restore.
- **Losing it is harmless.** If an old tab saves over it, the learner loses nothing they would miss.

Example: `backupReminderSnoozedUntil` (the Dashboard's "Remind me later", #25). If an old tab drops it, the reminder just appears again a little early.

### New version and a migration step

Bump the version when any of these is true:

- The field holds **study the learner would mind losing**: answers, reviews, conversations, dates that drive progress. (This is why 9 was right: an old tab would have erased AI reply dates, which the Dashboard counts.)
- Data is **renamed, moved or split** (2: concept split; 8: separate exam and practice slots).
- A field's **meaning changes**, or it becomes **required**.

When unsure, bump. A bump costs a small migration step; a wrong "no bump" costs a learner's progress.

## Checklist for every saved-data change

For people and AI authors alike:

1. Decide: optional field (all three conditions above) or new version. Write the reason in a comment beside the field or the migration step.
2. **Never rename** `hangul-lab:learner-data`. **Never reuse** a version number, even one that was never released.
3. For a new version:
   - Raise `CURRENT_SCHEMA_VERSION` in `src/data/migrations.ts`, the `schemaVersion` literal in `learnerDataSchema`, and `emptyLearnerData()`.
   - Add the step `N: (data) => …` keyed by the version it upgrades **from**.
   - Add a test in `src/data/data.test.ts` named `version N → N + 1 …` that starts from realistic older data and checks nothing was lost.
   - Update tests that hard-code the current version.
4. Keep the guarantees, and their tests:
   - Data from a newer version is never overwritten (the tab becomes read-only).
   - Unreadable data is copied aside, never deleted.
   - A backup from any earlier version still restores.
5. Mention the change in the README's data section.

`src/data/schemaVersion.test.ts` checks step 3: every version has an upgrade step, a test for the latest step exists, and the version number can't change without someone looking at this list.

## Consequences

- Fewer needless bumps for small settings, without risking study data.
- Older open tabs stay safe: anything that matters still makes them read-only.

**Revisit:** if the schema used "loose" objects that keep unknown fields, future old tabs would preserve new fields instead of dropping them. That would make more changes safe without a bump. It only helps tabs running code written after that switch, and nested objects need the same treatment, so it is not worth doing yet.
