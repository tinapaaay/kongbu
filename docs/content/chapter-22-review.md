# Chapter 22 draft review — Pharmacy

Source: the owner’s local Book 1.pdf, printed/PDF pages 260–269. Read the text of the complete chapter, including exercises, conversations, reading questions, and listening scripts, to avoid reproducing its compositions. Visually checked pages 261, 262, 264, and 265. Textbook files, extracts, images, and audio are not committed.

## Scope and status

- Five new permanent concept IDs cover symptoms, reason -(으)니까, medicines and treatments, -(으)ㄴ 후에, and buying medicine. Existing IDs and saved-data structures are unchanged.
- Vocabulary and English meanings follow pp.261/264: 12 symptoms, 4 supplementary words, and 16 medicines and treatments.
- Original objectives, explanations, examples, 26 questions, 16 form drills (8 per pattern), and a role-play preset.
- Every question and drill remains draft. This authoring check is not independent AI approval or teacher approval.

## Answer rationale and coverage

| Questions | Concept | Explanation checks |
| --- | --- | --- |
| q001–q006 | Symptoms | Runny nose, indigestion, itching, coughing, emergency medicine, 열이 나다 = 열이 있다 |
| q007–q012 | -(으)니까 | ㅂ-irregular, consonant stem, ㄹ drop, reasons before requests, commands, and suggestions |
| q013–q018 | Medicines and treatments | Ointment, bandage, disinfectant, supplements, applying a patch and a band-aid |
| q019–q024 | -(으)ㄴ 후에 | Vowel and consonant stems, ㄹ drop, time noun + 후에, order of actions, asking for a later call |
| q025–q026 | Buying medicine | Taking a prescription to a pharmacy; buying a pain reliever at a convenience store |

Correct answer positions rotate a–d; explanations name content, not positions, because choices shuffle. In q010–q012, -아서/어서 choices are wrong because a request, command, or suggestion follows, as p.262 teaches. No textbook compositions or audio are reused.

## Teacher follow-up

- Check naturalness and beginner difficulty of all examples, contexts, and distractors.
- The book glosses 목이 붓다 as “to have a sore throat”; literally the throat is swollen. The word list keeps the book’s meaning, and drill d008 uses “swollen.”
- Confirm the contrast between -(으)니까 and -아서/어서. The lesson does not cover -(으)니까 for discovering a result, although one p.262 example uses it that way.
- The culture note summarizes the book’s description of prescriptions, closed pharmacies, and convenience-store medicine. It is not medical advice, and it was not checked against current rules.

## Validation

All `npm run verify` steps passed, run in parallel rather than as one command: lint, typecheck and production build, 520 unit tests, design checks, content splitting/size budgets, secrets scan, tutor build, and browser tests (164 passed, 16 skipped by the existing browser-specific configuration). Chapter 22 passed the phone-width check in all three browser projects. The main file is 163.5 KB of its 165 KB budget; no budgets were raised.

After merging the Chapter 20 listening change from `main`, every step was run again. Two unit runs had failures in unrelated Settings, Study tile, and Mock test files (three tests in total) while other work overloaded the computer. Those files passed on their own, and the full suite then passed with three workers (`npx vitest run --maxWorkers=3`, 520 tests).

After merging Chapter 21 from `main`, every step passed again: 522 unit tests, 167 browser tests (16 skipped), and a 163.7 KB main file.

## Listening (added 29 December 2026)

8 draft items (keys c a b a d d c b), covering every concept in the chapter, read by the device’s Korean voice. The scripts are original and were compared with the book’s p.269 listening items and dialogues so as not to repeat them. They use only grammar taught through Chapter 22. Written by Claude; no human Korean teacher has checked them.

For the teacher: l002 uses 약을 먹으면 졸리니까. Check that it sounds natural for a pharmacist. l003 says 손을 베였어요; the word list prints 손이 베이다.

## Questions added 31 December 2026

2 more questions, `ch22-q027` to `ch22-q028`, two each for `culture.buying-medicine`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
