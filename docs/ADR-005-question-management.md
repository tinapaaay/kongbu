# ADR-005: Question management

Status: accepted, 31 December 2026 ([#49](https://github.com/tinapaaay/kongbu/issues/49))

## Decision

**Questions are managed in the repository, not in the app.** The app has no screen for creating, editing or deleting official questions.

- **What can be managed:** every chapter's questions, drills and listening items, edited in `src/content/chapter-NN/` (see [Adding a chapter](content/adding-a-chapter.md)). Their review status (`draft`, `ai-reviewed`, `approved`) is edited in the same files, and a teacher's checks are recorded as described in [Teacher review](content/teacher-review.md).
- **By whom:** the product owner and chapter authors, through a branch and a pull request. Nobody else can change a question, because the site is static (GitHub Pages) and has no server that could tell an owner from a visitor.
- **What a learner can manage:** only their own material, which already exists: flashcards they import ([format](FLASHCARD-IMPORT.md)) and AI corrections they save and edit. These never become exam questions and never affect scores, mistakes or mastery.

## Why not edit questions in the app

- The app is personal and local-first ([ADR-002](ADR-002-local-first-sync.md)). Supabase syncs one learner's own progress. A shared, editable question bank would need accounts with roles and a server that enforces them, which is a different product.
- An in-app editor would put the content rules (four different choices, a key that matches a choice, a real concept, no ①–④ in explanations) outside `npm test`, which is what enforces them today. Questions edited in the repository cannot be merged unless `npm run verify` passes.
- Questions are checked against the textbook before they are marked `ai-reviewed` or `approved`. A pull request leaves a record of who changed what; a local edit would not.

## Rules that keep edits safe

1. **Validation:** an edited question must pass `src/content/validate.ts` and the schemas in `schemas.ts`. `npm test` and `npm run verify` fail otherwise.
2. **Past results keep their key:** a submitted quiz stores the answer key and choices it was scored with. Editing or removing a question later does not rescore it, and Results shows the key saved at submission. Edited questions are flagged there.
3. **Keep the id when the meaning is the same.** A fixed typo or better explanation keeps the id, so history and mistakes follow the question. If the question now tests something else, or its answer changes, give it a **new id**, so old mistakes and "fixed" evidence don't count for a different question.
4. **Never reuse a removed id.**
5. If saved data would change shape, follow [ADR-004](ADR-004-saved-data-versions.md).

## Revisit when

There is more than one author who isn't comfortable with Git, or more than one learner who needs the same edited bank. Then add a separate authoring tool that writes to these files and runs the same validation, rather than editing questions inside the study app.
