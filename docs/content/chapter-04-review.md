# Chapter 4 · 동작과 사물 · draft authoring review

- Date: 5 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions and 18 drills are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.80–89. Word pages pp.81 and 84 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-04`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **29 vocabulary entries** reproduce the Korean words and English meanings printed on pp.81 and 84:

- p.81, everyday verbs (11): 일하다 “to work” … 오다 “to come”, plus the boxed 하다 “to do”. Note `쉬다`: “to take a break” (not “to rest”).
- p.84, food and drink (10): 밥 “rice”, 빵 “bread”, 물 “water”, 주스 “juice”, 사과 “apple”, 과자 “snack”, 우유 “milk”, 커피 “coffee”, with the verbs 먹다 “to eat” and 마시다 “to drink”.
- p.84, watching and reading (8): 텔레비전 “television”, 영화 “movie”, 책 “book”, 신문 “newspaper”, 보다 “to watch”, 읽다 “to read”, and the boxed 지금 “now”, 오늘 “today”.

Grouping is ours: the page pairs each verb with its nouns, so we kept 먹다/마시다 with food and drink and 보다/읽다 with what you watch and read. The two time words sit with the second group. No entry is reworded.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.everyday-verbs` | p.81 list | 5 |
| `vocabulary.food-and-drink` | p.84 food, drink, 먹다, 마시다 | 4 |
| `vocabulary.watching-reading` | p.84 media, 보다, 읽다, 지금, 오늘 | 3 |
| `grammar.a-eoyo-polite` | -아요/어요 (p.82), with the p.84 vowel-merging, p.81 가다/오다 + 에 and p.83 뭐 side notes | 6 |
| `grammar.eul-reul` | 을/를 (p.85), with the p.85 “noun + 을/를 하다” side note | 6 |
| `culture.floor-sitting` | p.87 | 2 |

Existing IDs were checked first; none collide (`vocabulary.cooking` and `vocabulary.movement-verbs` already exist for later chapters, so they were avoided). Keys: a 7, b 7, c 6, d 6.

## Drills

10 drills for -아요/어요: ㅏ stems (자다, 가다), ㅗ stems (보다, 오다), other vowels (쉬다, 마시다), consonant-final stems (먹다, 읽다) and 하다 verbs (일하다, 공부하다). Wrong forms are real learner mistakes: the other ending (자어요, 보어요, 먹아요), no ending at all (마시요, 보요), 요 on the dictionary form (자다요), an unmerged or doubled vowel (자아요, 와아요), treating 하 as an ordinary syllable (일하요) and spelling by sound (머거요, 일거요).

Forms that are uncontracted but still correct (보아요, 마시어요) are never offered as wrong.

## Originality and level

- Lesson examples, questions, drills and the role-play are original. They don’t reuse the book’s dialogues (cooking/exercising, TV/eating), its example sentences, its picture or speaking exercises, its reading items (the cooking/studying pictures, the two correct-sentence items, the floor-culture passage) or its listening items, and they use no textbook character names.
- Korean in questions uses only grammar taught through Chapter 4: 입니다, 은/는, 이에요/예요, 이/가 아니에요, 의, 이/가 있어요/없어요, 에, -아요/어요, 을/를, 도 and 뭐. No 에서, past tense, 안 negation or counters.
- Culture text is written from general facts about floor-sitting and ondol, not from the book’s wording. The questions test facts about Korea (what ondol is, shoes off at the entrance), not recall of the app’s note.
- **Role-play** `ch4-r01` “A video call on your day off”: original situation; goal limited to 지금 뭐 해요? and one -아요/어요 + 을/를 sentence; focus -아요/어요.

## Self-review changes before release

- **q017** first read 오늘 영화를 (…)?, close to a book example sentence. It now uses 선생님도 지금 텔레비전을 (…)?.
- **Lesson example** 지금 뭐 해요? 운동해요? was too close to the book’s speaking exercise. It is now 지금 전화해요?
- **Rule examples** no longer repeat the book’s three (자요, 쉬어요, 공부해요); they use 가요/와요, 먹어요/마셔요 and 요리해요.

## Doubtful items for the teacher

1. **q021** offers 영화에 봐요 as wrong. Check that 에 here is a fair distractor (it marks a place, which learners from Chapter 3 tend to overuse).
2. **Drill d003** uses 쉬여요 as a wrong form. It is a common misspelling; check that it reads as a fair mistake rather than a trick.
3. **q024** tests 는 vs 을 together. Check that difficulty 3 is right for a learner on Chapter 4.
4. **Culture note** says some people still sleep on bedding on the floor and that most apartments heat floors with hot-water pipes; worth a quick fact check.

## Validation

`CI=1 npm run verify` passed; see the commit for counts. Chapter 4 joins the phone-width check automatically. The library test now expects Chapter 4 linked and Chapter 5 (날짜와 요일) shown unlinked.

## Listening (added 29 December 2026)

8 draft items (keys c b a d c b d a), covering every concept in the chapter, read by the device’s Korean voice. The scripts are original and were compared with the book’s p.89 listening items and dialogues so as not to repeat them. They use only grammar taught through Chapter 4. Written by Claude; no human Korean teacher has checked them.

For the teacher: l006 repeats 없어요 in two short sentences because 도 and 하고 are not taught yet. Check that it does not sound too stiff.

## Particle drills (added 30 December 2026)

8 draft drills for 을/를, on the chapter’s own nouns: 4 ending in a consonant and 4 in a vowel. 물 is included because ㄹ takes 을 here, unlike (으)로. Each wrong form is the other form of the pair, a spacing mistake, or a spelling mistake. All are original, written by Claude and marked `draft`; no Korean teacher has checked them.

**For the teacher.** The short 우율 (for 우유를) is used in speech, so contractions are never offered as wrong.

## Questions added 31 December 2026

2 more questions, `ch4-q027` to `ch4-q028`, two each for `culture.floor-sitting`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 18 drills. Also right: 마시어요, 보아요, 일하여요, 공부하여요 (not shortened).

Decided by AI from the standard spelling rules; not checked by a teacher.
