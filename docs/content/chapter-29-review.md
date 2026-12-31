# Chapter 29 · 한국의 예절 · draft authoring review

Source: the owner’s Book 1 PDF, printed/PDF pages 330–339. Read the text of the complete chapter, including the exercises, conversations, reading questions and listening scripts, to avoid copying its compositions. Visually checked the word-list pages, 331 and 334. No textbook files, extracts, pictures or audio are committed.

Every question, drill and listening item is `draft`. No human teacher has approved this chapter.

## Scope

- Five new permanent concept IDs: `vocabulary.public-place-etiquette`, `grammar.eul-su-itda`, `vocabulary.disrespectful-actions`, `grammar.eumyeon-an-doeda`, `culture.public-life-etiquette`. No existing ID or saved-data structure changed.
- 33 words with the book’s English meanings from pp.331/334, in seven groups. The groups 공공장소에서, 길에서 and 장소 are ours; the two “don’t do this” groups follow the book.
- The book’s tip on -고 for a continuing action (p.334) is a note under -(으)면 안 되다.
- The pronunciation tip (p.333) and useful expression (그동안 잘 지내셨어요?, p.336) are not included.
- 26 original questions, 16 form drills (8 per pattern), 8 listening items and one role-play preset.

## Answer rationale and coverage

| Questions | Concept | What they check |
| --- | --- | --- |
| q001–q006 | Public places | Cutting in line, non-smoking area, traffic signals, parking, touching, reading a museum notice |
| q007–q012 | -(으)ㄹ 수 있다, 없다 | Consonant, vowel and ㄹ stems, ㄷ change, declining an invitation, picking the correct sentence |
| q013–q018 | Disrespectful actions | Casual speech, mistake, waving, following rules, a seat, using both hands |
| q019–q024 | -(으)면 안 되다 | Vowel, consonant and ㄹ stems, answering a permission question, picking the correct sentence |
| q025–q026 | Public etiquette | Noise late at night; priority seats on the subway |

Answer positions are balanced 7/7/6/6, and listening keys are c b a d b c d a (two each).

## Checked against the book

The book’s own -(으)ㄹ 수 있다 examples (photos in a museum, a sore throat, cooking in the dormitory, a bicycle), its -(으)면 안 되다 examples (photos, shoes indoors, phones at work, borrowing a phone) and its conversations, reading questions and listening items (a smoking area, holding a rice bowl, noise in a library, coffee in a library, jaywalking, blowing one’s nose at a meal) are not reused as questions or scripts.

## Doubtful items for the teacher

- `ch29-q015`: 손을 흔들다 is listed by the book as rude to elders; here it is used with a friend, where it is fine.
- `ch29-q016`: is 안전 규칙 familiar enough at this level?
- `ch29-q024`: 닫면 is marked wrong because 닫다 takes 으면.
- `ch29-q026`: 노약자석 is not in the book’s word list. The passage explains it.
- `ch29-l007`: is 상자를 같이 드는 것 a natural answer to “What does the man want?”
- Culture note: that you may have to pay a fine for smoking in a non-smoking area is our addition.

## Quiz keyboard fix included

A quiz started listening for the 1–4 and arrow keys slightly after it appeared, so a very fast first key press could be lost. It now starts listening before the screen appears, in chapter quizzes and the mock test. The browser test “a quiz can be taken with the keyboard alone” failed about one time in three before this (5 of 15 runs on `main`), and passed 30 of 30 after it.

## Validation

Checked on 23 December 2026 on Linux, with the parts of `npm run verify` run separately:

- Lint, typecheck, design checks, production build, chapter download limits, secret scan and tutor dry run passed. The main file is 161.3 KB of its 165 KB budget.
- 537 unit/component tests passed.
- Browser tests ran in Chromium only: the full Chrome set, plus the phone-width, accessibility and listening files at iPhone size. 103 passed and 2 were skipped.
- WebKit was not available, so the Safari and iPhone Safari projects have not been run on this chapter. A pull request’s GitHub check runs them.
- Sound on a real iPhone remains unchecked.

## Questions added 31 December 2026

2 more questions, `ch29-q027` to `ch29-q028`, two each for `culture.public-life-etiquette`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
