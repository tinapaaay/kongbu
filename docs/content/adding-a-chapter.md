# Adding a chapter

Chapters are found by folder. To add Chapter 7, create `src/content/chapter-07/`, copying the shape of an existing chapter. Nothing else in the app needs to change: the chapter becomes "available," gets its own on-demand download, and joins the tests (including the phone-width check) and the offline cache automatically.

| File | What it holds |
| --- | --- |
| `concepts.ts` | `export const concepts: Concept[]`: what the chapter teaches, each with a stable ID |
| `lesson.ts` | vocabulary, grammar, and culture. Word lists use the book's words and the book's English meanings (cited by page); objectives, explanations, examples, and culture notes are written in our own words |
| `questions.ts` | original questions built with `questionMaker('ch7')` and `PROMPTS` from `../questionBuilder` |
| `drills.ts` | form drills built with `drillMaker('ch7')`: at least 8 per grammar point with more than one form, including particles like 을/를 and (으)로; none for particles that never change, like 에서. Leave the file out if the chapter has no such grammar |
| `roleplays.ts` | at least one ready-made AI role-play (`ch7-r01`): an original situation, with its focus set to one of this chapter's grammar patterns |
| `index.ts` | `export const chapterContent = { lesson, questions, drills, roleplays }` |

Use two digits in the folder name (`chapter-07`) so folders sort in chapter order. Then:

1. Write `docs/content/chapter-07-review.md` after the review. Update the README's existing chapter list and counts (the "Status" list, `src/content` list and drill total), not a new line at the bottom.
2. Run `npm run verify`. It fails if a concept has fewer than two questions (write at least three: a mistake can be fixed by two other questions on the same concept), a chapter has fewer than 20, a drilled grammar point has fewer than 8 drills, a lesson has no role-play, or the chapter ended up in the main app file.

## Workflow: one chapter per branch, always from the latest main

More than one author (people and AI assistants) writes chapters. `main` keeps moving while a chapter is drafted: Chapter 2 was written on an older `main` and then needed the role-play preset, the width check and the newer saved-data version before it could be released. To avoid that round trip:

1. **Start from the latest `main`.** Run `git fetch`, then create the branch from `origin/main` (for example `git switch -c content/chapter-07 origin/main`).
2. **One chapter per branch, one author per folder at a time.** Two authors never edit the same chapter or the same working folder at once.
3. **Catch up just before asking for review.** Run `git fetch` and `git rebase origin/main`, then `npm run verify`. A rebase replays your commits on top of the newest `main`, so the review sees exactly what would be released.
4. **Check what `main` added since you started.** Most of this is enforced: `npm run verify` fails until it is done. The rest is on you:

| Since you started, main may have added… | Enforced by |
| --- | --- |
| A new required file or rule for chapters (like `roleplays.ts`) | `npm run verify` (content validation) |
| A newer saved-data version | `src/data/schemaVersion.test.ts`; see [ADR-004](../ADR-004-saved-data-versions.md). Chapters never change saved data |
| The phone-width check | Automatic: it finds chapter folders itself |
| Download size budgets | `npm run check:content-split` |
| README chapter list and counts | **You**: update them by hand in the same change |

5. **Release only with the owner's go-ahead.** Pushing to `main` deploys the site.

## Concept IDs are permanent

Every saved answer records its concept ID, so an ID that has shipped can never be renamed or removed: learners' mistakes and mastery would lose their link. Concept IDs are shared across all 60 chapters, and the tests reject duplicates.

- **Name an ID after this chapter's own topic,** not a general word another chapter will want. Chapter 19 (요리, Cooking) can't use `vocabulary.cooking`, because Chapter 11 took it for kitchen chores, so it uses something like `vocabulary.recipes` or `vocabulary.cooking-methods`.
- **Name grammar after its form and meaning** when a form has more than one use: `grammar.a-eoseo-reason` (because), leaving room for a later `grammar.a-eoseo-sequence` (and then).
- **Use lowercase romanization with hyphens**, starting with the kind: `grammar.`, `vocabulary.`, or `culture.`.
- **Once shipped, never change it.** Change the `label` or `labelEn` (what learners see) instead.
