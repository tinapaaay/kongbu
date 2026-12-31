# Chapter 26 · 한국의 주거 문화와 음식 문화 · draft authoring review

Source: the owner’s Book 1 PDF, printed/PDF pages 300–309. Read the text of the complete chapter, including the exercises, conversations, reading questions and listening scripts, to avoid copying its compositions. Visually checked the word-list pages, 301 and 304. No textbook files, extracts, pictures or audio are committed.

Every question, drill and listening item is `draft`. No human teacher has approved this chapter.

## Scope

- Five new permanent concept IDs: `vocabulary.hanok-and-apartment`, `grammar.a-eo-do-doeda`, `vocabulary.food-traditions`, `grammar.neunde-contrast`, `culture.dining-etiquette`. No existing ID or saved-data structure changed.
- 42 words with the book’s English meanings from pp.301/304, each page split into three groups for easier study. The group title 특별한 날과 음식 is ours. The book labels 반찬 twice on p.304; it is listed once.
- `grammar.neunde-contrast` is separate from Chapter 23’s `grammar.neunde-background`: same forms, different meaning.
- The book’s pronunciation tip (double final consonants, p.303) and useful expression (구경 좀 할게요, p.306) are not included.
- 26 original questions, 16 form drills (8 per pattern), 8 listening items and one role-play preset.

## Answer rationale and coverage

| Questions | Concept | What they check |
| --- | --- | --- |
| q001–q006 | Hanok and apartments | Yard, looking around, floor, floor heating, liking something, reading about a home |
| q007–q012 | -아도/어도 되다 | ㅡ stem (써도), ㅏ stem, adjective (작아도), ㄷ change (들어도), giving permission, picking the correct sentence |
| q013–q018 | Food traditions | Chopsticks, winter solstice, serving a guest, spoon, the day for samgyetang, “in the past” |
| q019–q024 | -는데/(으)ㄴ데 (contrast) | Adjective, action verb, ㄹ stem (긴데), past form, answering with a difference, picking the correct sentence |
| q025–q026 | Dining etiquette | What to say after a meal; the oldest or most senior person starts first |

Answer positions are balanced 7/7/6/6, and listening keys are b d a c a b d c (two each).

## Checked against the book

The book’s own permission situations (eating bread, sitting on a sofa, lights, windows, the yard, lying down, flowerpots, a delivery, tea on the maru, parking, smoking, photos), its contrasts (spicy food, busy weeks, weekend work, a wide maru and narrow room, chicken, fish, seaweed, chopsticks and forks, rice and bread, birthday food) and its reading and listening items (a new home, eating order, summer food, moving to a hanok, wedding noodles) are not reused as questions or scripts.

## Doubtful items for the teacher

- `ch26-q009`: is 방이 작아도 돼요 natural for “a small room is fine”?
- `ch26-q017`: 정월대보름 and 생일 are offered as wrong. Is 복날 clearly the only good answer?
- `ch26-q023`: the choice “네, 동생은 축구를 싫어해요” is wrong only because 네 does not fit the question.
- `ch26-d006`: 도와도 돼요 is a correct form, but may be uncommon in real use.
- `ch26-l007`: the listener hears 팥죽 before 동지, so the item may be too easy.
- Word meanings: the book gives 방바닥 as “floor” and 정월대보름 as “full moon day in January.” The date is January 15 in the lunar calendar, usually February in the solar one.
- “-(으)면 안 돼요” appears in a grammar note only. It is not one of this chapter’s grammar points, so no question depends on it.
- Culture note: the last sentence, about customs differing between families and workplaces, is ours.

## Validation

Checked on 23 December 2026 on Linux, with the parts of `npm run verify` run separately:

- Lint, typecheck, design checks, production build, chapter download limits, secret scan and tutor dry run passed. The main file is 164.6 KB of its 165 KB budget, so Chapter 27 or 28 is likely to go over it.
- 530 unit/component tests passed.
- Browser tests ran in Chromium only: the full Chrome set, plus the phone-width, accessibility and listening files at iPhone size. 95 passed, 2 were skipped and 1 failed.
- The failure is the Chapter 11 test “a quiz can be taken with the keyboard alone.” It is intermittent and not caused by this chapter: repeated 15 times each, it failed 5 times on `main` and 4 times on this branch.
- WebKit was not available, so the Safari and iPhone Safari projects have not been run on this chapter. A pull request’s GitHub check runs them.
- Sound on a real iPhone remains unchecked.

## Questions added 31 December 2026

2 more questions, `ch26-q027` to `ch26-q028`, two each for `culture.dining-etiquette`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
