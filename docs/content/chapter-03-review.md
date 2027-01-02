# Chapter 3 · 위치와 장소 · draft authoring review

- Date: 5 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions and 10 drills are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.70–79. Word pages pp.71 and 74 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-03`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **33 vocabulary entries** reproduce the Korean words and English meanings printed on pp.71 and 74:

- p.71, furniture and electronics (12): 에어컨 air conditioner … 식탁 table. Note `세탁기`: “washer”; `옷장`: “closet”; `식탁`: “table”.
- p.74, places (11): 회사 “workplace” … 우체국 “post office”.
- p.74, home (5): 집 “house”, 방 “room”, 화장실 “restroom”, 거실 “living room”, 부엌 “kitchen”.
- p.74 box (5): 여기 “here”, 거기 “there”, 저기 “over there”, 어디 “where”, 기숙사 “dorm (dormitory)”.

Grouping is ours: 기숙사 sits with the home words (“Home and dorm”), and the four pointing words get their own group, as Chapter 2 did with 이것·그것·저것. No entry is reworded.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.furniture-electronics` | p.71 list | 5 |
| `vocabulary.places-in-town` | p.74 places 1–11 | 5 |
| `vocabulary.home-and-dorm` | p.74 home words + 기숙사 | 3 |
| `vocabulary.here-there-where` | 여기·거기·저기·어디 | 3 |
| `grammar.i-ga-itda-eopda` | 이/가 있어요, 없어요 (p.72), with the 이/가 (p.72) and 도 (p.73) side notes | 4 |
| `grammar.e-location` | 에 for place (p.75) | 4 |
| `culture.korean-cities` | p.77 | 2 |

Existing IDs were checked first; none collide. Keys: a 7, b 7, c 6, d 6.

## Drills

10 drills for 이/가 있어요, 없어요: five consonant-final and five vowel-final nouns, five 있어요 and five 없어요. Nouns come from Chapters 2–3. Wrong forms are real learner mistakes: the other particle (우산가), no space (우산이있어요), 에 instead of 이/가 (said about where something is), or 아니에요 instead of 없어요 (Chapter 2’s “is not”, a confusion the lesson addresses directly). No drills for 에 (place): it is a plain particle that never changes form.

## Originality and level

- Lesson examples, questions, drills and the role-play are original. They don’t reuse the book’s dialogues (bed/closet, restaurant/hair salon), its picture exercises, its reading items (the chair picture, the 소파 category item, the hair-salon blank, the cities passage) or its listening items, and they use no textbook character names.
- Korean in questions uses only grammar taught through Chapter 3: 입니다, 은/는, 이에요/예요, 이/가 아니에요, 의, 이/가 있어요/없어요, 에. No 을/를, action verbs, tenses or counters.
- Culture text and questions are written from general facts about Korea’s cities (Ulsan’s industry; Sejong as the administrative city founded in 2012), not from the book’s wording. The questions test facts about Korea, not recall of the app’s note.
- **Role-play** `ch3-r01` “First night in the company dorm”: original situation; goal limited to two Chapter 3 questions; focus 에(장소).

## Self-review changes before release

- **q015** originally had a dialogue whose blank 여기 could also fill (“Is it here?” “It’s over there.”). It now gives a situation where only 어디 fits: you don’t know where the restroom is.
- **Role-play goal** originally ended with 물어봅니다, a form not taught yet; it is now just the two questions.

## Doubtful items for the teacher

1. **q021** uses 반장님 (team leader). It appears in the book’s useful expressions, not its word lists.
2. **q016** relies on 거기 for the listener’s place over the phone; check the situation reads naturally.
3. **q010:** some Korean supermarkets also open late. The prompt says “small” and “24 hours” to point at 편의점.
4. **Drills** using 에 as a wrong form (우산에 있어요) are real sentences with a different meaning. Check that learners find them fair.
5. **Culture facts** (about half the population in the Seoul Capital Area; Busan’s port ranking) should be checked against current figures.

## Validation

`CI=1 npm run verify` passed; see the commit for counts. Chapter 3 joins the phone-width check automatically (it finds chapters by folder). The library test now expects Chapter 3 linked and Chapter 4 (동작과 사물) shown unlinked.

## Listening (added 29 December 2026)

8 draft items (keys a d b c b c d a), covering every concept in the chapter, read by the device’s Korean voice. The scripts are original and were compared with the book’s p.79 listening items and dialogues so as not to repeat them. They use only grammar taught through Chapter 3. Written by Claude; no human Korean teacher has checked them.

For the teacher: l007 asks for a fact about Busan from the culture note, so it tests more than hearing. Check that is fair at this level.

## Questions added 31 December 2026

2 more questions, `ch3-q027` to `ch3-q028`, two each for `culture.korean-cities`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 10 drills. The answer is the only right form.

Decided by AI from the standard spelling rules; not checked by a teacher.
