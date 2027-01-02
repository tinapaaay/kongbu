# Kongbu (공부) · EPS-TOPIK Review

An unofficial EPS-TOPIK review app based on the Standard Korean Language Textbook (Books 1 and 2). It is not made by or affiliated with HRD Korea. Formerly called Hangul Lab. "Kongbu" is 공부 ("study"), spelled the way it sounds.

A personal Korean study workspace for EPS-TOPIK preparation, organized around the NEW EPS-TOPIK Standard Korean Textbook (Books 1 and 2).

Practice questions are original EPS-TOPIK-style questions, not real exam questions. Textbook PDFs and audio are private study material and are never committed to this repository.

**Live app:** https://tinapaaay.github.io/kongbu/ (deployed by GitHub Actions on every push to `main`, only after every check passes; progress is saved locally, with optional account sync)

## Status

**Phase 1 (Functional MVP): complete and verified.** The full core workflow works in Chrome and Safari, on desktop and iPhone: Dashboard → Chapter 11 → Quiz → Results → Mistake Review.

**Phases 2 to 5: partly built.** See [Completed and pending](#completed-and-pending) for what is done and what is left in each.

Milestone 11 acted on an outside review: progress is safe with several tabs open, "fixed" and "mastered" need real evidence, mistakes link straight to practice and to the right lesson section, and Settings fits a phone screen.

| Milestone | Status |
|---|---|
| 1. Project setup | Done |
| 2. App shell and tokens | Done |
| 3. Content foundation | Done |
| 4. Scoring and quiz rules | Done |
| 5. Local persistence and backup | Done |
| 6. Dashboard → Chapter 11 | Done |
| 7. Quiz Player | Done |
| 8. Results | Done |
| 9. Mistake Review | Done |
| 10. Final verification | Done |
| 11. Trust and polish (from an outside review) | Done |
| 12. Design critique fixes | Done |
| Polish: smaller critique items | Done |

The full plan, decisions, and acceptance checks are in [docs/PHASE-0-PLAN.md](docs/PHASE-0-PLAN.md). The accepted approach for Phase 2 (save locally first, then sync to Supabase) is in [docs/ADR-002-local-first-sync.md](docs/ADR-002-local-first-sync.md). How words are read aloud is in [docs/ADR-003-korean-playback.md](docs/ADR-003-korean-playback.md). When saved data needs a new version, with a checklist for every change, is in [docs/ADR-004-saved-data-versions.md](docs/ADR-004-saved-data-versions.md). Who can manage questions, and how, is in [docs/ADR-005-question-management.md](docs/ADR-005-question-management.md).

## Local setup

Requires Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.

To run the browser tests, download Playwright's test browsers once:

```bash
npx playwright install chromium webkit
```

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with live reload |
| `npm test` | Runs all tests once |
| `npm run test:watch` | Reruns tests whenever a file changes |
| `npm run typecheck` | Checks TypeScript types |
| `npm run lint` | Checks code for common mistakes |
| `npm run build` | Builds the production site into `dist/` |
| `npm run tokens` | Regenerates `src/styles/tokens.css` from `DESIGN.md` |
| `npm run design:lint` | Checks `DESIGN.md` against the design.md format |
| `npm run design:check-type` | Fails if any stylesheet uses a font size that isn't a typography level in `DESIGN.md` |
| `npm run test:e2e` | Runs browser tests against the production build in Chrome, Safari, and iPhone Safari |
| `npm run check:content-split` | Fails if a chapter's questions are in the main app file instead of their own file, or if a download is over its size budget (see [Download size](#download-size)) |
| `npm run check:secrets` | Fails if anything that looks like a key or token is in `dist/` |
| `npm run verify` | Runs everything above in order. Use it before every push |

## Testing

There are two kinds of tests.

- **Unit and component tests** (Vitest, `src/**/*.test.ts(x)`): rules, content validation, storage, and every screen, run in a simulated browser. They run in React StrictMode, like the dev server.
- **Browser tests** (Playwright, `tests/e2e/`): the real production build in three setups, Chrome on desktop, Safari on desktop, and Safari on iPhone. WebKit, Safari's engine, stands in for Safari.

| Browser test file | What it proves |
|---|---|
| `smart-review.spec.ts` | Smart review brings back missed questions, says why, saves each answer, passes accessibility checks and fits a phone |
| `progress.spec.ts` | Progress over time invents nothing for a new learner, charts saved exams, passes accessibility checks and fits a phone |
| `my-flashcards.spec.ts` | Importing a flashcard file shows what was left out and why, keeps the cards after a reload, passes accessibility checks and fits a phone |
| `definition-of-done.spec.ts` | The PRD's Definition of Done end to end, including a refresh mid-quiz and returning later. Also proves chapter filtering and double-submit safety |
| `offline-and-privacy.spec.ts` | Quizzes work with the network switched off, and ordinary study never contacts another website |
| `installable-offline.spec.ts` | The manifest and icons make the app installable; after one visit, every page and chapter opens with no internet, even after a reload, and listening plays offline with a stand-in voice (Chrome only: Playwright's service worker support is reliable only there) |
| `backup.spec.ts` | A backup made in one browser profile restores in a completely separate one, and wrong files are rejected |
| `accessibility.spec.ts` | Every screen passes automated WCAG 2.1 AA checks (axe), a quiz can be taken by keyboard alone, and focus is visible |
| `saved-corrections.spec.ts` | An AI correction is saved only by choice, practiced, edited and removed with no further AI request, passes WCAG 2.1 AA checks, fits a phone, and creates no exam answers |
| `listening.spec.ts` | Listening opens from Chapter 16, passes WCAG 2.1 AA checks before and after answering, fits a phone, and saves the answer |

**On GitHub:** pull requests run `npm run verify` (the Checks workflow), and the deploy to GitHub Pages runs it again before publishing. A failing check stops the deploy.

Keyboard note for Safari: Safari on a Mac moves Tab only between text fields by default. Press Option+Tab to reach links and buttons, or turn on **Settings → Advanced → Press Tab to highlight each item**.

## PRD acceptance criteria

| PRD check | Status | How it is verified |
|---|---|---|
| A fresh user has no false progress or resume state | ✅ Verified | Dashboard and library component tests; Definition of Done browser test |
| Questions show exactly four valid answer options | ✅ Verified | Content validation rejects anything else; quiz browser test counts four radios |
| Correct answers remain hidden until submission | ✅ Verified | The quiz screen receives questions without the key (`PlayableQuestion`); tests check no answer or explanation text appears |
| Submitted answers receive accurate scores | ✅ Verified | Scoring unit tests (all right, all wrong, mixed, skipped); quiz tests score 7/10 exactly |
| Explanations match the stored answer key | ✅ Verified | The correct answer shown comes from the key saved at submission; edited questions are flagged |
| Wrong answers appear in the mistake tracker | ✅ Verified | Mistake Review tests; Definition of Done browser test |
| Progress remains available after refresh | ✅ Verified | Storage tests; browser test refreshes mid-quiz and after submitting |
| Chapter filters prevent unrelated questions from appearing | ✅ Verified | Session-building unit test; browser test checks every question id is Chapter 11 |
| The interface works on mobile and desktop | ✅ Verified | Browser tests on desktop Chrome, desktop Safari, and iPhone Safari |
| Core quizzes function without AI connectivity | ✅ Verified | Offline browser test; ordinary quizzes make no AI requests |
| Flashcard imports reject malformed records without silently losing data | ✅ Verified | Every line of a file is either added or listed with its line number and reason, before anything is saved ([format](docs/FLASHCARD-IMPORT.md)); unit, screen and browser tests check it. Backup restore follows the same rule |
| AI secrets never appear in client-side code | ✅ Verified locally | Provider credentials stay in the server environment; backend tests and `npm run check:secrets` check the boundary |

### Definition of Done

All eight steps pass in the browser tests: open the dashboard, select Chapter 11, start a practice exam, answer ten original EPS-TOPIK-style questions, submit, review the score and explanations, see mistakes saved, and return later to continue.

### Completed and pending

**Completed in Phase 1:** dashboard, 60-chapter library, Chapter 11 lesson, 22 original questions, quiz player, automatic scoring, explanations, mistake tracking, local saving with backup and restore, responsive layout, and accessibility checks.

**Known limits:**

- The 22 Chapter 11 questions are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 150–159, authorized by the product owner. The quiz shows “Reviewed by AI · not teacher-checked”; `approved` is reserved for a subsequent human review. See the [per-question review](docs/content/chapter-11-review.md) for changes, answer rationales, and limits. 8 questions added on 31 December 2026 are `draft`.
- If the same quiz is open in two tabs, the tab that saves last keeps its answers for that quiz. Submitted quizzes are never lost.
- Progress is stored per browser. Optional Supabase sync shares completed chapter quizzes, answers, visits, your own flashcards, flashcard and drill reviews, and listening answers; see [setup](docs/SUPABASE-SETUP.md). Other study data moves through backups.
- The 26 Chapter 12 questions (Public Transportation) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 160–169. Ten were rewritten or edited, mostly so they no longer mirror the book's own test items. See the [Chapter 12 review](docs/content/chapter-12-review.md). 2 questions added on 31 December 2026 are `draft`.
- The 24 Chapter 1 questions (Self Introduction) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 50–59. They use only the grammar Chapter 1 teaches (입니다/입니까?, 은/는). Its 16 drills and 8 listening items are `draft`. See the [Chapter 1 review](docs/content/chapter-01-review.md). 2 questions added on 31 December 2026 are `draft`.
- The 30 Chapter 2 questions, 16 noun-predicate drills and 8 listening items (Daily Necessities) are marked `draft`. They were written by Codex and revised by Claude. Vocabulary pairs match Book 1 pp.61/64 exactly; teaching content is original. See the [Chapter 2 review](docs/content/chapter-02-review.md).
- The 28 Chapter 3 questions, 10 drills and 8 listening items (Locations and Places) are marked `draft`, written by Claude. Vocabulary pairs match Book 1 pp.71/74 exactly; teaching content is original. See the [Chapter 3 review](docs/content/chapter-03-review.md).
- The 28 Chapter 4 questions, 18 drills and 8 listening items (Actions and Objects) are marked `draft`, written by Claude. Vocabulary pairs match Book 1 pp.81/84 exactly; teaching content is original. See the [Chapter 4 review](docs/content/chapter-04-review.md).
- The 26 Chapter 13 questions (Weekend Activities) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 170–179. See the [Chapter 13 review](docs/content/chapter-13-review.md).
- The 26 Chapter 14 questions (Getting Directions) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 180–189. See the [Chapter 14 review](docs/content/chapter-14-review.md).
- The 27 Chapter 15 questions (Clothing) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 190–199. See the [Chapter 15 review](docs/content/chapter-15-review.md).
- The 26 Chapter 16 questions (Finding a House) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 200–209. See the [Chapter 16 review](docs/content/chapter-16-review.md). 2 questions added on 31 December 2026 are `draft`.
- The 26 Chapter 17 questions (Vacation) are marked `ai-reviewed` after an AI-assisted review against Book 1, pages 210–219. See the [Chapter 17 review](docs/content/chapter-17-review.md).
- The 28 Chapter 18 questions and 20 form drills (Hobbies) are still marked `draft`. They were written by Codex and revised by Claude against Book 1, pages 220–229. See the [Chapter 18 review](docs/content/chapter-18-review.md).
- The 28 Chapter 19 questions, 16 form drills and 8 listening items (Cooking) are marked `draft`, authored against Book 1, pages 230–239. See the [Chapter 19 review](docs/content/chapter-19-review.md).
- The 28 Chapter 20 questions, 16 form drills and 8 listening items (The Internet and Smartphones) are marked `draft`, authored against Book 1, pages 240–249. See the [Chapter 20 review](docs/content/chapter-20-review.md).
- The 28 Chapter 21 questions, 16 form drills and 8 listening items (Hospital) are marked `draft`, authored against Book 1, pages 250–259. See the [Chapter 21 review](docs/content/chapter-21-review.md).
- The 28 Chapter 22 questions, 16 form drills and 8 listening items (Pharmacy) are marked `draft`, authored against Book 1, pages 260–269. See the [Chapter 22 review](docs/content/chapter-22-review.md).
- The 28 Chapter 23 questions, 18 form drills and 8 listening items (Post Office) are marked `draft`, authored against Book 1, pages 270–279. See the [Chapter 23 review](docs/content/chapter-23-review.md).
- The 28 Chapter 24 questions, 16 form drills and 8 listening items (Bank) are marked `draft`, authored against Book 1, pages 280–289. See the [Chapter 24 review](docs/content/chapter-24-review.md).
- The 28 Chapter 25 questions, 16 form drills and 8 listening items (Foreign Workers Support Center) are marked `draft`, authored against Book 1, pages 290–299. See the [Chapter 25 review](docs/content/chapter-25-review.md).
- The 28 Chapter 26 questions, 16 form drills and 8 listening items (Korean Housing Culture and Food Culture) are marked `draft`, authored against Book 1, pages 300–309. See the [Chapter 26 review](docs/content/chapter-26-review.md).
- The 28 Chapter 27 questions, 16 form drills and 8 listening items (Korean Commemorative Days) are marked `draft`, authored against Book 1, pages 310–319. See the [Chapter 27 review](docs/content/chapter-27-review.md).
- The 28 Chapter 28 questions, 16 form drills and 8 listening items (Korean Traditional Holidays) are marked `draft`, authored against Book 1, pages 320–329. See the [Chapter 28 review](docs/content/chapter-28-review.md).
- The 28 Chapter 29 questions, 16 form drills and 8 listening items (Korean Etiquette) are marked `draft`, authored against Book 1, pages 330–339. See the [Chapter 29 review](docs/content/chapter-29-review.md).
- The 28 Chapter 30 questions, 16 form drills and 8 listening items (Korean Popular Culture) are marked `draft`, authored against Book 1, pages 340–349. See the [Chapter 30 review](docs/content/chapter-30-review.md).
- The 28 Chapter 31 questions, 16 form drills and 8 listening items (Attire and Work Attitude, the first chapter of Book 2) are marked `draft`, authored against Book 2, pages 16–25. See the [Chapter 31 review](docs/content/chapter-31-review.md).
- The 28 Chapter 32 questions, 16 form drills and 8 listening items (Use of Company Facilities) are marked `draft`, authored against Book 2, pages 26–35. See the [Chapter 32 review](docs/content/chapter-32-review.md).
- The 28 Chapter 33 questions, 16 form drills and 8 listening items (Colleague Relationships) are marked `draft`, authored against Book 2, pages 36–45. See the [Chapter 33 review](docs/content/chapter-33-review.md).
- The 28 Chapter 34 questions, 16 form drills and 8 listening items (Sexual Harassment and Assault Prevention) are marked `draft`, authored against Book 2, pages 46–55. See the [Chapter 34 review](docs/content/chapter-34-review.md).
- The 28 Chapter 35 questions, 16 form drills and 8 listening items (Workplace Management) are marked `draft`, authored against Book 2, pages 56–65. See the [Chapter 35 review](docs/content/chapter-35-review.md).
- The 28 Chapter 36 questions, 16 form drills and 8 listening items (Shipment Management) are marked `draft`, authored against Book 2, pages 66–75. See the [Chapter 36 review](docs/content/chapter-36-review.md).
- The 28 Chapter 37 questions, 16 form drills and 8 listening items (Machine Processing) are marked `draft`, authored against Book 2, pages 76–85. See the [Chapter 37 review](docs/content/chapter-37-review.md).
- The 28 Chapter 38 questions, 16 form drills and 8 listening items (Machine Assembly) are marked `draft`, authored against Book 2, pages 86–95. See the [Chapter 38 review](docs/content/chapter-38-review.md).
- The 28 Chapter 39 questions, 16 form drills and 8 listening items (Metal Processing) are marked `draft`, authored against Book 2, pages 96–105. See the [Chapter 39 review](docs/content/chapter-39-review.md).
- The 28 Chapter 40 questions, 16 form drills and 8 listening items (Plastic and Rubber Molding) are marked `draft`, authored against Book 2, pages 106–115. See the [Chapter 40 review](docs/content/chapter-40-review.md).
- The 28 Chapter 41 questions, 16 form drills and 8 listening items (Textile Manufacturing) are marked `draft`, authored against Book 2, pages 116–125. See the [Chapter 41 review](docs/content/chapter-41-review.md).
- The 28 Chapter 42 questions, 16 form drills and 8 listening items (Furniture Making) are marked `draft`, authored against Book 2, pages 126–135. See the [Chapter 42 review](docs/content/chapter-42-review.md).
- The 28 Chapter 43 questions, 16 form drills and 8 listening items (Building Construction) are marked `draft`, authored against Book 2, pages 136–145. See the [Chapter 43 review](docs/content/chapter-43-review.md).
- The 28 Chapter 44 questions, 16 form drills and 8 listening items (Civil Engineering) are marked `draft`, authored against Book 2, pages 146–155. See the [Chapter 44 review](docs/content/chapter-44-review.md).
- The 28 Chapter 45 questions, 16 form drills and 8 listening items (Crop Cultivation) are marked `draft`, authored against Book 2, pages 156–165. See the [Chapter 45 review](docs/content/chapter-45-review.md).
- The 28 Chapter 46 questions, 16 form drills and 8 listening items (Livestock Management) are marked `draft`, authored against Book 2, pages 166–175. See the [Chapter 46 review](docs/content/chapter-46-review.md).
- The 28 Chapter 47 questions, 16 form drills and 8 listening items (Coastal Fishery and Aquaculture) are marked `draft`, authored against Book 2, pages 176–185. See the [Chapter 47 review](docs/content/chapter-47-review.md).
- The 28 Chapter 48 questions, 16 form drills and 8 listening items (Ship Hull Construction) are marked `draft`, authored against Book 2, pages 186–195. See the [Chapter 48 review](docs/content/chapter-48-review.md).
- The 28 Chapter 49 questions, 16 form drills and 8 listening items (Mineral Resource Development and Production) are marked `draft`, authored against Book 2, pages 196–205. See the [Chapter 49 review](docs/content/chapter-49-review.md).
- The 28 Chapter 50 questions, 16 form drills and 8 listening items (Forest Resource Management) are marked `draft`, authored against Book 2, pages 206–215. See the [Chapter 50 review](docs/content/chapter-50-review.md).
- The 28 Chapter 51 questions, 16 form drills and 8 listening items (Accommodation Services) are marked `draft`, authored against Book 2, pages 216–225. See the [Chapter 51 review](docs/content/chapter-51-review.md).
- The 28 Chapter 52 questions, 16 form drills and 8 listening items (Food Preparation) are marked `draft`, authored against Book 2, pages 226–235. See the [Chapter 52 review](docs/content/chapter-52-review.md).
- The 28 Chapter 53 questions, 16 form drills and 8 listening items (Industrial Safety and Health Signs) are marked `draft`, authored against Book 2, pages 236–245. See the [Chapter 53 review](docs/content/chapter-53-review.md).
- The 28 Chapter 54 questions, 16 form drills and 8 listening items (Industrial Safety and Health Regulations) are marked `draft`, authored against Book 2, pages 246–255. See the [Chapter 54 review](docs/content/chapter-54-review.md).
- The 28 Chapter 55 questions, 16 form drills and 8 listening items (Industrial Safety and Hygiene Equipment) are marked `draft`, authored against Book 2, pages 256–265. See the [Chapter 55 review](docs/content/chapter-55-review.md).
- The 28 Chapter 56 questions, 16 form drills and 8 listening items (Industrial Accidents and First Aid) are marked `draft`, authored against Book 2, pages 266–275. See the [Chapter 56 review](docs/content/chapter-56-review.md).
- The 28 Chapter 57 questions, 16 form drills and 8 listening items (Employment Permit System) are marked `draft`, authored against Book 2, pages 276–285. See the [Chapter 57 review](docs/content/chapter-57-review.md).
- The 28 Chapter 58 questions, 16 form drills and 8 listening items (Labor Standards Act) are marked `draft`, authored against Book 2, pages 286–295. See the [Chapter 58 review](docs/content/chapter-58-review.md).
- The 28 Chapter 59 questions, 16 form drills and 8 listening items (Immigration Act) are marked `draft`, authored against Book 2, pages 296–305. See the [Chapter 59 review](docs/content/chapter-59-review.md).
- The 28 Chapter 60 questions, 16 form drills and 8 listening items (Employment Insurance) are marked `draft`, authored against Book 2, pages 306–315. See the [Chapter 60 review](docs/content/chapter-60-review.md).
- All 60 chapters have content.

**Later phases: done and left:**

- **Phase 2: Sync across devices.** Done: export and import of all progress as a backup file. Built and live: optional Supabase sync with password sign-in ([#12](https://github.com/tinapaaay/kongbu/pull/12)); its check on real devices is tracked in [#5](https://github.com/tinapaaay/kongbu/issues/5). Creating accounts for other learners is built but switched off until the owner sets up email or Google sign-in ([#103](https://github.com/tinapaaay/kongbu/issues/103)). Question management is decided: questions are edited in `src/content/` through pull requests, checked by `npm run verify`, and not edited in the app ([ADR-005](docs/ADR-005-question-management.md)).
- **Phase 3: Flashcards and smart review.** Done: flashcards with spaced repetition, Targeted Review (short reviews of one concept), timed exam mode (the mock test), Smart Review (open mistakes, weak concepts, and due words and forms from every chapter in one short session, each with the reason it was chosen), and importing your own flashcards from a CSV file ([format](docs/FLASHCARD-IMPORT.md)). Nothing left.
- **Phase 4: AI tutor.** Done: AI grammar practice and role-play, saved corrections, personal hosting behind a private code. It also opens from each grammar point and from grammar mistakes ([#53](https://github.com/tinapaaay/kongbu/issues/53)), and its Korean can be heard with the device's own voice ([#52](https://github.com/tinapaaay/kongbu/issues/52)). Speaking to the tutor is not planned: see [ADR-003](docs/ADR-003-korean-playback.md#ai-tutor-replies-issue-52-29-december-2026).
- **Phase 5: Listening and analytics.** Built: original listening practice read by the device's Korean voice, in Chapters 1–60 ([#21](https://github.com/tinapaaay/kongbu/issues/21)). Also Progress over time ([#55](https://github.com/tinapaaay/kongbu/issues/55)), opened from the Dashboard: exam scores, weak concepts and study days, week by week. The listening sound still needs a check by ear.

## Design system

All visual rules live in [DESIGN.md](DESIGN.md). Its colors, section system, and layout follow the textbook, adjusted where needed for on-screen readability.

Colors, spacing, and corner radii are design tokens. They are generated into `src/styles/tokens.css` and used through CSS variables such as `var(--color-primary)`. Don't type hex colors in components. Change `DESIGN.md`, then run `npm run tokens`.

Lint `DESIGN.md` after every change, and fix findings until there are 0 errors and 0 warnings:

```bash
npx -y @google/design.md@0.4.0 lint --format json DESIGN.md
```

Visual references:

- [docs/design/design-preview.html](docs/design/design-preview.html): colors, type, and components
- [docs/design/wireframes.html](docs/design/wireframes.html): the seven Phase 1 screens

## Project structure

```text
src/
  main.tsx        Starts React, the router, fonts, and global styles
  app/            Routes, layouts, and navigation
  components/     Shared UI pieces (PageHeader, SectionHeader, StatusBadge, ConfirmDialog, buttons,
                  NotFoundPage, ContentBoundary for loading and retry)
  content/        Chapters, lessons, concepts, questions, and their validation.
                  Each chapter's lesson and questions download on demand as their own file
  data/           Saving progress in the browser, backups, and the data provider
  domain/         Pure rules with no UI: learner data, quiz building, scoring, progress
  features/       One folder per screen (dashboard, chapters, quiz, ...). Screens never import each other
  practice/       Starting practice exams and concept reviews, shared by several screens
  styles/         tokens.css (generated) and global.css
  test/           Shared test setup
tests/e2e/        Playwright browser tests
scripts/          Build checks (secrets, type scale, content split)
docs/             Plan, decision records (ADR-002 to ADR-004), and design references
```


`src/architecture.test.ts` keeps these boundaries in place. It fails if a rule in `domain/` loads study content, if a screen imports another screen's folder, or if anything but `content/index.ts` imports a chapter's files directly.

## Study content

All study material lives in `src/content/`, and screens read it only through `src/content/index.ts`.

- `chapters.ts`: all 60 chapters from both books' contents pages.
- `chapter-01/`: the lesson, 6 concepts, 26 original practice questions that use only Chapter 1 grammar, 16 draft drills and 8 draft listening items.
- `chapter-02/`: the draft lesson, 7 concepts, 30 original questions, 16 noun-predicate drills and 8 listening items using grammar taught through Chapter 2.
- `chapter-03/`: the draft lesson, 7 concepts, 28 original questions, 8 listening items and 10 drills for 이/가 있어요, 없어요, using grammar taught through Chapter 3.
- `chapter-04/`: the draft lesson, 6 concepts, 28 original questions, 8 listening items and 18 drills for -아요/어요 and 을/를, using grammar taught through Chapter 4.
- `chapter-11/`: the lesson (vocabulary, grammar, culture), 8 concepts, and 30 original practice questions. Household words are split into laundry, cleaning, and cooking, so one right answer about brooms can't fix a laundry mistake.
- `chapter-12/`: the lesson, 8 concepts, and 28 original practice questions, at least two per concept, so a mistake can be fixed by a different question. `(으)로` and `~에서 ~까지` are separate concepts, even though the book teaches them on one page.
- `chapter-19/`: the draft Cooking lesson, 5 concepts, 28 original questions, 16 form drills, and a role-play preset.
- `chapter-20/`: the draft Internet and Smartphones lesson, 5 concepts, 28 original questions, 16 form drills, and a role-play preset.
- `chapter-21/`: the draft Hospital lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-22/`: the draft Pharmacy lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-23/`: the draft Post Office lesson, 5 concepts, 28 original questions, 18 form drills, 8 listening items, and a role-play preset.
- `chapter-24/`: the draft Bank lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-25/`: the draft Foreign Workers Support Center lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-26/`: the draft Korean Housing and Food Culture lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-27/`: the draft Korean Commemorative Days lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-28/`: the draft Korean Traditional Holidays lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-29/`: the draft Korean Etiquette lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-30/`: the draft Korean Popular Culture lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-31/`: the draft Attire and Work Attitude lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-32/`: the draft Use of Company Facilities lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-33/`: the draft Colleague Relationships lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-34/`: the draft Sexual Harassment and Assault Prevention lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-35/`: the draft Workplace Management lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-36/`: the draft Shipment Management lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-37/`: the draft Machine Processing lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-38/`: the draft Machine Assembly lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-39/`: the draft Metal Processing lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-40/`: the draft Plastic and Rubber Molding lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-41/`: the draft Textile Manufacturing lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-42/`: the draft Furniture Making lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-43/`: the draft Building Construction lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-44/`: the draft Civil Engineering lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-45/`: the draft Crop Cultivation lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-46/`: the draft Livestock Management lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-47/`: the draft Coastal Fishery and Aquaculture lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-48/`: the draft Ship Hull Construction lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-49/`: the draft Mineral Resource Development and Production lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-50/`: the draft Forest Resource Management lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-51/`: the draft Accommodation Services lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-52/`: the draft Food Preparation lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-53/`: the draft Industrial Safety and Health Signs lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-54/`: the draft Industrial Safety and Health Regulations lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-55/`: the draft Industrial Safety and Hygiene Equipment lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-56/`: the draft Industrial Accidents and First Aid lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-57/`: the draft Employment Permit System lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-58/`: the draft Labor Standards Act lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-59/`: the draft Immigration Act lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `chapter-60/`: the draft Employment Insurance lesson, 5 concepts, 28 original questions, 16 form drills, 8 listening items, and a role-play preset.
- `schemas.ts`: the rules every chapter, concept, question, and lesson must follow.
- **What loads when:** chapter titles and concept names load with the app. Each chapter's lesson and questions (`chapter-11/index.ts`) are a separate file, downloaded the first time a screen needs them through `loadChapterContent()` or `useChapterContent()`. The app also downloads your current chapter in the background, so it keeps working if the connection drops after the app opens. `index.ts` finds chapters by their `chapter-NN/` folders, so adding a folder is all it takes: see [Adding a chapter](docs/content/adding-a-chapter.md), which also has the concept ID naming rule and the branch workflow for chapter authors.
- `questionBuilder.ts`: the shared `questionMaker()` and standard instructions that every chapter's `questions.ts` uses.
- `allContent.ts`: every chapter at once, for tests and validation only.
- `validate.ts`: cross-checks, such as every question pointing to a real concept and every answer key matching a choice.

**Word meanings follow the book.** Each word list uses the textbook's words and its English meanings exactly (for example 왜: why, 빨래를 걷다: to take down the laundry), so flashcards and the book agree. Objectives, explanations, example sentences, culture notes, questions, and drills are written in our own words.

`npm test` fails if any content breaks a rule. Questions are original EPS-TOPIK-style practice, default to `draft`; AI review sets `ai-reviewed`, while human approval sets `approved`, and must never mention ①–④ in explanations, because choices can be shuffled.

**Teacher review:** `npm run export:review -- 11` (or `-- --all`) writes a printable HTML sheet and a CSV of a chapter's questions to `exports/` (gitignored) for a Korean teacher to check. See [Teacher review](docs/content/teacher-review.md) for what they check and how to record approvals.

## Study rules

The rules in `src/domain/` are plain TypeScript functions with no screens or storage, so each one is tested on its own.

| Rule | File |
|---|---|
| A practice exam has 10 questions from one chapter. Missed questions come first, then other questions on concepts with open mistakes. Then every concept gets at least one question, then unseen questions, then the ones seen longest ago | `quiz/buildSession.ts` |
| A concept review is a short quiz (up to 5 questions) on one concept, started from Mistakes. It counts as practice and as evidence for fixing mistakes, but not toward mastery | `quiz/buildSession.ts` |
| Each question's four choices get a saved shuffled order | `quiz/buildSession.ts` |
| The quiz screen gets questions without the answer key or explanation | `quiz/playableQuestion.ts` |
| Scoring compares answers with the stored key. Skipped questions count as wrong | `quiz/scoreSession.ts` |
| A mistake is fixed when, in a later quiz, the same question is answered correctly, or two different questions on the same concept are | `progress/mistakes.ts` |
| A question missed several times is one mistake, everywhere mistakes are counted | `progress/mistakes.ts` |
| Mastered means the latest practice exam had at least 10 questions and at least 80% correct, every concept in the chapter has a right answer, and there are no open mistakes | `progress/chapterProgress.ts` |
| This week (Dashboard): a study day is any local calendar day, Monday to Sunday, with at least one quiz answer, flashcard, form drill, listening answer or AI reply you sent. Each kind keeps its own count; none is relabelled as another. Each saved fact counts once, even if a backup or second tab saved it twice. AI replies count from saved-data version 9, which records when each reply was sent; older replies have no date and aren't guessed. Opening a page or the tutor's first line doesn't count | `progress/activity.ts` |
| Chapter progress (Dashboard) counts only chapters that have content, found from the content folders, so it grows as chapters are added. The rest are listed as coming later, and all 60 stay on Learn. Exam scores and mastery are unchanged | `features/dashboard/DashboardPage.tsx` |
| The Dashboard's next step: an unfinished exam, then unfinished practice, then open mistakes, then the current chapter. If both an exam and practice are unfinished, it links to the other one too | `progress/nextStep.ts` |
| Flashcards use the Leitner system: each word sits in box 0–5. Got it moves it up one box, Again sends it to box 0. It comes back after 1, 1, 3, 7, 14, or 30 days (calendar days). Box 3 and up counts as learned. A session is every due word, then up to 10 new ones | `words/spacedReview.ts` (also schedules form drills: right = Got it, wrong = Again) |
| Smart review: up to 15 items across chapters. Questions on concepts with open mistakes (at most two per concept, missed ones first), due forms and due words take turns filling it, and each says why it was chosen. Each question is saved as a one-question concept review, so the rules above apply unchanged | `review/smartReview.ts` |
| Progress over time: scores come from practice exams and mock tests only; a concept counts as weak from the week it is missed until the week it is fixed; study days follow the Dashboard's rule. At most 8 weeks, none before the first saved study, and no chart until there are two points | `progress/trends.ts` |
| Imported flashcards: every line of the file becomes a card or is listed with the reason. A word already saved is never replaced. Adding and removing are separate saved records, so synced devices end with the same cards whatever order changes arrive in (`words/ownCards.ts`) | `words/importCards.ts` |

## Saved progress

Progress is saved in the browser's localStorage under one key, `hangul-lab:learner-data`, as a single JSON value. The key keeps the app's old name on purpose: renaming it would make existing progress look empty. Each change rewrites the whole value in one step, so it is never half-saved.

- **Reload safe:** chapter visits, unfinished quizzes, submitted quizzes, and answers survive refreshes.
- **Saved-data versions:** saved progress is now version 17. Before changing what is saved, read [ADR-004](docs/ADR-004-saved-data-versions.md): it says when a change needs a new version (anything the learner would mind losing, or any rename or move) and when an optional field is enough, with a checklist. `src/data/schemaVersion.test.ts` fails if the version changes without an upgrade step and a test for it.
- **Unfinished quizzes:** there are two separate slots. One holds an unfinished practice exam; the other holds unfinished practice (Study with tutor or a short concept review). So you can leave an exam half done, practice any chapter, and come back to the exam exactly as you left it: same questions, order, answers, position and timing. A slot never replaces its quiz with a new one; you finish or resume it first. Form drills and flashcards never use a slot. (Saved data version 8 split the old single slot; older progress and backups upgrade automatically.) A mock test has a third slot of its own, so it never replaces or is replaced by an exam or practice (version 10).
- **Several tabs:** every change starts from the latest saved copy, not the tab's own older copy, so a forgotten tab can't erase work from another tab. Tabs also update when another tab saves.
- **Format versions:** saved data has a `schemaVersion` (now 17). Older saved data and backups are upgraded when loaded. Version 1 → 2 moved old household-word answers to the new laundry, cleaning, and cooking concepts. Version 2 → 3 added flashcard reviews (`wordReviews`), one saved fact per Again or Got it; when each word is due is calculated from them. Version 3 → 4 added form-drill answers (`drillReviews`). Version 4 → 5 added `wordSummaries` and `drillSummaries` for compaction. Version 5 → 6 allows guided-study sessions. Version 6 → 7 adds AI tutor conversations without changing earlier progress. Version 7 → 8 split the unfinished-quiz slot in two. Version 8 → 9 dates AI replies. Version 9 → 10 adds the mock-test slot (`mockSession`) and finished mock tests (`mockResults`), starting empty. Version 10 → 11 adds AI corrections saved for practice (`savedCorrections`), starting empty: nothing is taken from older conversations. Version 11 → 12 adds stable chapter-visit records and server receipts for optional sync without changing earlier migrations. Version 12 → 13 adds flashcards you import (`ownCards`), starting empty. Version 13 → 14 keeps those cards as a list of cards added and removed (`cardRecords`), so sync can combine devices; every card, its order and its reviews stay. Version 14 → 15 lets each flashcard and drill review record when your account received it, so they can sync; no saved data changes. Version 15 → 16 adds problems you report in questions (`problemReports`), starting empty. Version 16 → 17 adds listening answers (`listeningAnswers`), starting empty.
- **Staying small (compaction):** each new flashcard or drill answer also folds answers older than 60 days into one summary per word or drill (its box, review count, and last review time), then drops them. The schedule comes out exactly the same (`domain/words/compaction.ts`, tested against the full history). Without this, steady daily use would fill the browser's ~5 MB within a year.
- **Storage use:** Settings shows how much room saved progress takes, and asks for a backup from 70% full.
- **Damaged data:** if saved data can't be read, a copy is kept under `hangul-lab:damaged-copy:<time>` and every page shows a warning. Nothing is silently deleted.
- **Newer data:** data saved by a newer app version is never overwritten.
- **Blocked or full storage:** the app keeps working for the current visit and shows a warning.
- **Backups:** Settings downloads a `kongbu-backup-YYYY-MM-DD.json` file and restores one (backups made under the app's earlier names, `hangul-lab-backup-…` and `gongbu-backup-…`, still restore). A restore file is fully checked and summarized, and missing records are added only after confirmation. Existing records and unfinished work stay on this device; duplicate IDs are not counted twice. A flashcard of your own that you removed comes back if the backup has it. When there is real progress and no backup in 7 days, the Dashboard and Settings both remind you (one rule, in `src/domain/backupReminder.ts`); "Remind me later" hides the Dashboard's reminder for 3 days. That postpone date is an optional saved field, so it did not need a new saved-data version.

## Installable and offline

Kongbu is a **Progressive Web App**: on Android and desktop Chrome, use **Install app**; on iPhone, Safari's **Share → Add to Home Screen**. It then opens full screen with its own icon.

A **service worker** (`vite-plugin-pwa`) saves every built file the first time the app opens, including each chapter, so after one visit lesson and practice pages open offline. AI practice still needs the local backend and an internet connection. The update notice appears when a new version has been downloaded. The new version loads only when you tap Reload, so a deploy never interrupts a quiz. Browser tests turn the service worker off (`serviceWorkers: 'block'` in `playwright.config.ts`) except in `installable-offline.spec.ts`, because it would answer requests that tests block on purpose.

**Listening.** The speaker buttons on words, grammar examples and flashcards read the Korean aloud with the device's own Korean voice (the browser's Web Speech API). Only voices that run on the device are used, so no text is sent anywhere and it works offline; network voices such as Chrome's "Google 한국의" are ignored. If a device has no Korean voice, the button says so and studying carries on as text. On iPhone, Korean voices can be added in Settings → Accessibility → Spoken Content → Voices. Chapters 1–60 also have [listening practice](#listening-practice) built on the same voices. Why this approach, and what is still to check by hand: [docs/ADR-003-korean-playback.md](docs/ADR-003-korean-playback.md).

The icons in `public/` are drawn by `swift scripts/make-icons.swift` (macOS, with the system Korean font). Run it again only if the icon design changes.

Screens use progress only through `useLearnerData()`. Storage details stay in `src/data/`, so Phase 2 can switch to a database by adding a new `LearnerRepository`.

## Download size

The first visit downloads the main JavaScript file and the few files it shares with on-demand screens; the check adds them all up. Mistakes, Settings, Smart review, My flashcards, Progress over time, Listening, the AI tutor, flashcards, form drills, saved corrections and the mock test are downloaded when they are opened. Each chapter is its own file, downloaded only when that chapter is opened. `npm run check:content-split`, part of `npm run verify`, measures them compressed (gzip, roughly what a phone downloads) and fails over budget. The budgets are in `scripts/check-content-split.mjs`.

| File | 5 Dec 2026 | Budget |
| --- | --- | --- |
| First download | 148 KB | 165 KB |
| Each chapter | 5–8 KB | 15 KB |

What the first download held then (before compression, 487 KB): React's page rendering (`react-dom`) 42%, Zod (checks saved data and content) 18%, all screens 15%, React Router 8%, study rules 3%, and every chapter's concept names about 1 KB per chapter. So 60 chapters add only about 60 KB before compression, and chapters are not the main growth risk. New screens and libraries are.

On 29 December 2026 it had reached 164.4 KB. Loading flashcards, form drills, saved corrections and the mock test on demand brought it down to 154.7 KB. Each new chapter adds about 0.25 KB, so there is room for all 60.

On 31 December 2026 the published app, which has sync turned on, reached 165.3 KB and its deploy stopped, although the pull request's own build without sync had passed. Mistakes and Settings now load on demand too (161.0 KB with sync), and `npm run test:e2e:sync` checks the size of the build with sync before a merge.

If the check fails, find what grew before raising the budget:

```bash
npx vite build --sourcemap --outDir /tmp/kongbu-size
```

Then compare the main file's source map with a source-map viewer. Usual fixes: load a rarely used screen only when it is opened (`screenLoader` in `src/components/`, which the AI tutor screen uses), or keep new content in the chapter's own folder.

## Study with tutor (no AI required)

Open a chapter and choose **Study with tutor**. It uses ten questions from the existing chapter bank, prioritizing missed material. Choose an answer, press **Submit answer**, read the result and stored explanation, then move to the next question. A checked answer is locked; previous questions remain available for review. You can return directly to the relevant lesson section.

Answers and checked state save after every change, including across refreshes and backups. Finish all ten questions to save a first-answer study score and add mistakes to the existing tracker. Leaving early keeps the session resumable. A study session does not create or replace a practice-exam score; chapter mastery still requires a practice exam. The ordinary exam mode continues to hide explanations until submission.

Implementation: `guided-study` is a session type in `src/domain/learnerData.ts`. `checkedQuestionIds` records which answers have been committed. The quiz reducer locks them and prevents skipping ahead; the scoring function refuses an unfinished guided session. `QuizPlayer` displays the stored answer key and explanation only after checking. No API calls, generated questions, or chatbot are included. Guided study raised the saved-data format to version 6; older data upgrades without losing answers, and older app tabs treat the newer format as read-only.

## Taking a quiz

- Start a practice exam from a chapter page, or a concept review: "Practice this grammar" at the end of each grammar box, or "Practice" beside a concept on Mistakes. A concept review has up to 5 questions, missed ones first, and counts as practice but not toward mastery. A quiz in progress is resumed rather than replaced.
- Choose with the mouse, by tapping, or with keys 1–4. Move with Previous and Next, the question numbers, or ← and →.
- Every answer and move is saved immediately, so a refresh returns to the same question.
- Submit at any time. The confirmation lists unanswered questions, which count as incorrect.
- Exit asks first and keeps the quiz to resume later.
- In a practice exam or concept review, answers and explanations are never shown before submission. Study with tutor is the deliberate exception: it shows each one right after you submit that answer, and submitted answers are locked.

## Mock test

A timed practice test across several chapters (issue #24), at `/mock`, from **Practice** in the navigation or the Dashboard's **Mock test** box. It is practice in the style of a reading test, not an official EPS-TOPIK exam, and its questions are the app's own original ones.

- **Choosing:** tick any chapters that have content (your studied chapters are ticked to start with). The test has 20 reading questions, shared evenly between the chosen chapters and, within each chapter, between its topics, with no question twice. If the chosen chapters have fewer than 20 questions, the screen says how many there are and starts nothing.
- **Fixed once started:** the questions, their order and the order of each question's choices are saved when the test starts, so a reload shows exactly the same test.
- **The clock:** 25 minutes, with no pause. The saved thing is the deadline, not a countdown, so after a reload, a locked phone or a closed tab the time left is worked out again from the deadline. The timer turns red and a screen-reader message speaks at five minutes and at one minute. The clock runs on your device, so it is a study aid, not a tamper-proof exam timer.
- **Time running out** submits the test once, by itself. If you come back after the deadline, it is submitted as soon as it opens, dated at the deadline. Pressing Submit as time runs out still records one result, because both the screen and the saved data ignore a second submit of the same test.
- **Scoring:** unanswered questions count as wrong. No right or wrong is shown until you submit. Results show the score, the score per chapter and the topics you missed, then every answer with its explanation.
- **What it changes:** missed questions appear in Mistakes (linked back to the mock test). It never changes a chapter's mastery or exam results: mastery still needs a chapter practice exam, and mock answers don't count toward a chapter's "every topic answered correctly".
- **Its own slot:** one unfinished mock test at a time, kept apart from an unfinished exam or practice. Exit offers **Save and leave** (the clock keeps running) or **Discard test**. The Dashboard and `/mock` show **Resume mock test** while one is open; a new one can start only after it is submitted or discarded.
- **Offline:** questions come from chapter files the app has already saved, so a test of chapters you've opened works offline. If a chapter file isn't saved yet, starting fails with a message and nothing is started. The clock keeps running offline.
- Listening questions are not in mock tests yet.

## Studying words

- Each chapter ends with a practice area: **Word practice** and (where a chapter has drills) **Form drills** tiles, then the practice exam. The Dashboard's **Due for review** box lists words and forms due by chapter once you've used them.
- **Report a problem** under a marked answer saves a reason, a note and the question's wording on the device. Settings lists the reports to copy as text. They are in backups but don't sync, and they never change a score.
- A quiet **How it works** button on flashcards, form drills, listening and quizzes lists the steps and keys (keys are hidden on touch screens). It stays closed until you press it.
- Cards show the Korean (or the English, if you switch), then the meaning. Answer **Again** or **Got it**; each answer is saved the moment you give it.
- A missed word goes to the back of the line and comes round again before you finish.
- Each chapter's tiles show a progress meter (learned, practicing, not started). A session ends with a summary: how many you practiced, the meter growing, what was right the first time, what moved up a level, anything learned today, and when the next review is.
- Keys: Space or Enter shows the meaning, 1 is Again, 2 is Got it. L plays the Korean word, or stops it, whenever the Korean is showing. Taps and clicks in the first 300 ms after the meaning appears are ignored, so a double tap can't grade a card by accident; keys are never delayed.

## Form drills

- All 60 chapters have drills (991 in all). They show a **Form drills** tile next to Word practice, and each grammar box with more than one form to choose from has **Drill the forms**, including particles that change with the noun (은/는, 을/를, (으)로). Six grammar points never change (의, 에 for place and for time, 에서, 하고, 에서/까지), so they have no drills.
- A drill shows a dictionary form plus an ending (닦다 + -아야/어야 되다) and four forms. Choosing only selects, so you can change your mind until you press **Submit answer** (or Enter). Then you see the result, the right form with its English meaning (닦아야 돼요 have to wipe), and the rule; a missed drill comes round again before you finish. Every drill must have a `meaning`, and `npm test` checks it.
- A session takes turns between the chapter's grammar points, so ten new drills never practice only one when there are more (`domain/drills/mixGrammar.ts`).
- Drills use the same spaced review as flashcards, and the Dashboard's **Due for review** box lists both words and forms.
- **Typing the form (Chapters 1–20, issue #23).** A **Choose / Type** switch at the top of Form drills lets you type the form in Korean instead of picking it. The choice is remembered on this device (not in saved progress or backups). Drills with more than one fair answer, and those not typeable yet, are always shown as choices, and the switch only appears in chapters with typeable drills.
  - **What counts as right:** only the forms the drill lists: its answer plus `typed.also`, written by hand for each drill (for example 닦아야 되어요 beside 닦아야 돼요, or 마시어야 beside 마셔야). Nothing is guessed: no general rule can safely tell a harmless difference from a real mistake in Korean. A drill is typeable only once its alternatives have been decided, even when the list is empty (-(으)ㄹ게요 accepts only 게요).
  - **Tidied before checking:** Unicode NFC (so Hangul pasted as separate letters still matches), spaces at the ends, repeated spaces, and one final full stop. A question (회사원입니까?) may also leave out its question mark. Nothing else.
  - **Spacing counts.** 닦아야돼요 is wrong, and the feedback says the letters are right but the spacing differs. Copulas, particles and 게요/께요 are checked exactly.
  - **The Korean keyboard:** Enter while a syllable is still being built never submits, and Submit answer reads the box's final text. A blank answer can't be submitted.
  - **Saving:** one review per drill shown, like a chosen answer, with `mode: 'typed'` and the tidied text. It feeds the same review schedule and never affects exam mastery. `mode` is an optional field, not a new saved-data version (ADR-004): if an older tab drops it, only the label "typed" is lost.
- Drills live in `src/content/chapter-NN/drills.ts`, built with `drillMaker('chN')`. `npm test` checks them: four different forms, a grammar concept from the same chapter, and at least 8 drills per grammar point. Typed forms must be tidy Hangul, listed once, and never also listed as wrong.

## Listening practice

- **Chapters 1–60, 8 draft items each (480 in all)** (issue #21). Each of those chapter pages shows a **듣기 Listening** tile; the screen is at `/learn/16/listening` and so on. Scripts are original and avoid the book's own listening items.
- Press **Play** to hear an original Korean script read by your device's own Korean voice, then choose one of four answers and press **Submit answer**; you can change your choice until then. Speech starts only when you press it, only one clip plays at a time, and pressing Stop, moving on or leaving the screen stops it. In dialogues the man and the woman get two different Korean voices when the device has them (Macs and iPhones usually do); with only one voice, a slightly lower and higher pitch tells them apart.
- **Slow / Normal** beside Play sets the reading speed. Slow is for learning; Normal is closer to the exam. The choice is remembered on this device (not in your saved data or backups).
- The script and its English stay hidden until you submit your answer. **Read the script instead** is there for anyone who can't listen (no sound, hearing, a noisy place); those answers are reported separately at the end and never added to the listening score. The same goes for answers you give without hearing the sound (you never pressed Play, or it failed).
- With no Korean voice on the device, or if the voice fails partway, the screen says so and answers nothing for you; you can try again or read the script.
- **Each answer is saved** on this device and in backups (`listeningAnswers`, version 17), and syncs when you are signed in. The chapter tile shows how many you last got right by ear, and **This week** counts the answers. Listening never changes mastery, Mistakes or exam results.
- **Mixed listening** (**Practice → Listening**) plays 10 items from the chapters you've studied: ones you last missed by ear first, then ones you haven't heard, then the ones heard longest ago. With nothing studied yet, it uses Chapters 1–3. Any listening session with wrong answers ends with **Repeat N missed**.
- **Offline and privacy:** items are part of their chapter's file. After one full visit to the app, every chapter's listening opens offline, even one you haven't opened yet (tested in Chromium with a stand-in voice). The sound also works offline if the device has a Korean voice installed; if not, you can still read the script. Sound comes from the device's own voice (ADR-003), so no text leaves the device and nothing is recorded or redistributed. Each item records this in `audio.source` and `audio.licence`.
- Items live in `src/content/chapter-NN/listening.ts`, built with `listeningMaker('chN')`. `npm test` checks them: a concept from the same chapter, four different choices, a prompt with no Korean in it (so it can't give the script away) and an audio-source record. Browser tests use a stand-in voice to check that sound plays only on request, the script stays hidden, and going back stops it.

## Screens and URLs

| URL | Screen |
|---|---|
| `/` | Dashboard |
| `/learn` | Chapter Library |
| `/learn/11` | One chapter (1–60). `#study-grammar-eul-geyo` and similar open the section that teaches a concept |
| `/practice` | Redirects to `/practice/mistakes` |
| `/practice/mistakes` | Mistake Review. Filters are in the address: `?chapter=ch11&concept=grammar.eul-geyo&range=7&status=all`. Without `status`, only open mistakes are listed |
| `/practice/listening` | Mixed listening: 10 items from the chapters you've studied. `/practice/listening/session` is the session (no main navigation) |
| `/practice/corrections` | AI corrections you saved: try again, compare, edit, remove |
| `/learn/16/tutor` | AI grammar practice or eight-reply role-play, with locally saved conversations |
| `/learn/11/words` | Flashcards for a chapter's words (no main navigation) |
| `/learn/11/drills` | Form drills for a chapter's grammar. `?concept=grammar.eul-geyo` drills one grammar point |
| `/learn/16/listening` | Listening practice, for chapters that have it (no main navigation) |
| `/quiz/:sessionId` | Quiz (no main navigation) |
| `/quiz/:sessionId/results` | Results |
| `/mock` | Mock test: choose chapters, or resume the unfinished one |
| `/mock/:sessionId` | Mock test in progress (no main navigation) |
| `/mock/:sessionId/results` | Mock test results |
| `/settings` | Settings |

## Local AI grammar and role-play

During a session it reads as a chat: the tutor on the left, you on the right, a correction under your own message, a thinking bubble while the tutor answers, and a slim reply bar (Enter sends, Shift+Enter adds a line, never mid-syllable while composing Korean).

Each available chapter has **AI grammar & role-play**. Grammar practice asks one original short exercise at a time and explains your answer. Role-play uses one or two short Korean sentences, continues naturally before an English correction, and stops after eight learner replies. Role-play starts with the chapter's first ready-made scenario. Roles and grammar focus are editable before starting.

**Practice with the AI tutor** appears in each grammar box and beside grammar concepts with open mistakes. It opens the setup in grammar mode with that point chosen. Nothing is sent until you press **Start AI practice**, your missed question and answer are never sent, and older conversations stay in the list. Word and culture mistakes don't have the link, because the tutor's focus is always a grammar point.

Role-play offers ready-made **scenarios** for each chapter (for example, joining a company photo club in Chapter 18). Choosing one shows the situation and fills in the tutor's role, your goal and a grammar focus from that chapter; nothing is sent until **Start AI practice**. You can edit them or choose **Write my own**. Scenarios are original, live in each chapter's folder (`src/content/chapter-NN/roleplays.ts`) so they download with that chapter, and content validation requires at least one for every chapter with a lesson, focused on one of its own grammar points. A saved session keeps the settings it started with.

The final summary counts up to three actual recorded correction patterns; it does not invent mistakes to fill three slots. AI corrections are suggestions, not teacher approval, and never modify exam scores or mastery. Conversations save under the existing browser key and are included in backups. Unsent replies survive request failures on the current page; refreshing discards an unsent draft but restores the last successfully saved conversation.

**Hearing the tutor.** Each reply and each better version of your sentence has a speaker button. It reads only the Korean, only when pressed, with the device's own Korean voice, so it costs nothing and sends nothing. Without a Korean voice the button says so and the text still works.

**Saved corrections.** Choose **Save for practice** under a correction or in the final summary to keep it. Nothing is saved automatically. **Saved corrections** (linked from AI practice and from Mistakes) hides each repair until you try again or choose **Show the suggestion**. Your try is not marked, because Korean often has several right answers and no tested rule can judge free text; you compare it yourself. You can edit a suggestion that looks wrong (the AI's wording stays beside yours) or remove it. This never changes exam answers, mistakes or mastery, and works without the AI. See [how saved corrections work](docs/AI-TUTOR.md#saved-corrections).

See [local AI setup and architecture](docs/AI-TUTOR.md). The public GitHub Pages site cannot run a Node server; the personal hosted API uses Cloudflare Workers Free. Nothing is sent to Google Gemini until you start AI practice; the existing quizzes, words, and drills keep working without it.

AI practice sends the chapter’s full grammar rules and side notes. Retries of the same turn use a 15-minute reply-recovery window to avoid duplicate AI calls; hosted replies are temporarily cached as described in the [tutor architecture](docs/AI-TUTOR.md#duplicate-sends-and-retry-recovery).

The tutor now uses Gemini (`gemini-3.5-flash-lite`) through a verified Free Tier project. There is no OpenAI fallback or automatic model switch. Google controls project billing: verify **Free Tier / no linked billing account** before enabling `GEMINI_FREE_TIER_CONFIRMED`. A free-eligible model does not make requests free on a paid project. Quota errors retain your draft and stop the request. See the setup guide for free-tier data-use terms.

For the public personal tutor, see [Cloudflare hosting setup](docs/AI-TUTOR.md#personal-hosting-on-cloudflare-workers-free). Only the API runs on Cloudflare; the website and browser progress stay on GitHub Pages. The hosted tutor asks for a private access code and shares a persistent 20/hour, 60/day request allowance.
