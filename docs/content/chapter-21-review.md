# Chapter 21 · 병원 · draft authoring review

Source: the owner’s local Book 1.pdf, printed/PDF pages 250–259. Read the complete chapter, including the exercises, conversations, reading questions and listening scripts, to avoid copying its compositions. Visually checked pages 251, 252, 254 and 255. No textbook files, extracts, pictures or audio are committed.

Every question, drill and listening item is `draft`. No human teacher has approved this chapter.

## Scope

- Five new permanent concept IDs: `vocabulary.hospital-visit`, `grammar.eu-myeon-condition`, `vocabulary.body-symptoms`, `grammar.ji-maseyo-prohibition`, `culture.medical-system`. No existing ID or saved-data structure changed.
- Vocabulary pairs and English meanings follow pp.251/254, including paired verbs (놓다/맞다, 하다/받다) and the extra words under each list. The page 254 list is split into body parts and symptoms for easier study; its order follows the body from head to foot.
- 26 original questions, 16 form drills (8 per pattern), 8 listening items and one role-play preset.

## Answer rationale and coverage

| Questions | Concept | What they check |
| --- | --- | --- |
| q001–q006 | Hospital visit | Registering, getting versus giving an injection, taking a temperature, prescription, a visit in order |
| q007–q012 | -(으)면 | Vowel, consonant and ㄹ stems, ㅂ change (추우면), a condition answered with a plan, picking the correct form |
| q013–q018 | Body and symptoms | Knee, waist, tooth, 감기에 걸리다, 을/를 다치다, where it hurts |
| q019–q024 | -지 마세요 | 하다 verb, the full stem 만지-, ㄹ stem, forbidding, advice, a notice |
| q025–q026 | Medical system | Neighborhood clinic, choosing 안과 |

Answer positions are balanced 7/7/6/6, and listening keys are b d a c d b c a (two each). Questions test Korean, not health knowledge. In d008 and d012, 들면 and 들지 마세요 are real words from 들다 (to lift), so the explanations say so; the base word shown is 듣다.

## Checked against the book

The book’s own conditions (being tired, payday, arriving, wind, first hospital visit, Jeju, rain), its prohibitions (cold drinks, exercise, spicy food, television, cooking, showering, driving, walking, coffee) and its listening items (an injection in the shoulder, booking by phone, many patients, where does it hurt, red eyes) are not reused as questions or scripts.

## Doubtful items for the teacher

- `ch21-q003`: is 환자에게 주사를 놓았어요 natural at this level?
- `ch21-q016`: getting wet in the rain is used as the reason for a cold. Is that fine as everyday Korean?
- `ch21-q017`: 발목이 is not offered, so only the verb is tested. Is 을 다치다 clear enough from the lesson?
- `ch21-l002`: the book gives 허리 as “waist,” but here it means the lower back. The explanation says both. Is that helpful or confusing?
- `ch21-l004`: are the short choices 회의 후 and 회의 전 clear to a beginner?
- `ch21-l007`: 소아청소년과 appears only in the culture note. Is it fair to listen for?
- Culture note: the ID rule (since 20 May 2024), referral and cost statements are the textbook’s, and were not checked against another source.

## Validation

Checked on 22 December 2026, with every part of `npm run verify` run separately:

- Lint, typecheck, design checks, production build, chapter download limits, secret scan and tutor dry run passed. The main file is 163.5 KB of its 165 KB budget.
- 520 unit/component tests passed.
- Browser tests: 163 passed and 16 platform-specific skips in the full run. The Chrome accessibility test timed out in that run while the Mac was overloaded (no violation was reported), then passed when rerun on its own.
- After catching up with `main` (Chapter 20 listening), the build and content checks passed again. Unit tests timed out in varying places while the Mac was overloaded; each test passed in at least one run. The pull request’s GitHub check runs the full `npm run verify` on a clean machine.
- Safari/iPhone projects are emulation. Sound on a real iPhone remains unchecked.

The lesson page repeated a React key when two word groups shared the title 함께 익힐 말 (Chapters 20 and 21). `LessonContent.tsx` now includes the concept ID in the key.

## Questions added 31 December 2026

2 more questions, `ch21-q027` to `ch21-q028`, two each for `culture.medical-system`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
