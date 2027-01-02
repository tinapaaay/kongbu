# Chapter 6 · 하루 일과 · draft authoring review

- Date: 12 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions, 10 drills and 8 listening items are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.100–109. Word pages pp.101 and 104 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-06`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **52 vocabulary entries** reproduce the Korean words and English meanings printed on pp.101 and 104:

- p.101, hours (15): 시 “hour”, 1시 (한 시) “one o’clock” … 12시 (열두 시) “twelve o’clock”, and 오전/오후.
- p.101, minutes (12): 분 “minute”, 5분 (오 분) “five minutes” … 55분 (오십오 분) “fifty five minutes”, including 30분 (삼십 분) = 반 “thirty minutes (half)”.
- p.101, times of day (9): 아침 “morning”, 점심 “afternoon”, 저녁 “evening”, 새벽 “dawn”, 낮 “daytime”, 밤 “night”, and the boxed 몇 시 “what time”, 보통 “usually”, 요즘 “these days”.
- p.104, routines (12): 일어나다 “to get up” … 친구를 만나다 “to meet a friend”.
- p.104, boxed words (4): 휴게실 “lounge”, 매점 “snack bar”, 공원 “park”, 사다 “to buy”.

Two notes: the book prints no English word for **오전** and **오후**; a clock picture points them at “AM” and “PM”, which we use as glosses. **점심** is glossed “afternoon”, exactly as printed, although it also means lunch; the lesson and questions use it only for the time of day, and say lunch as 점심 only where the sentence makes it clear (점심을 먹어요). Grouping is ours; no meaning is reworded.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.clock-hours` | p.101 hours, 오전/오후 | 3 |
| `vocabulary.clock-minutes` | p.101 minutes, 반 | 2 |
| `vocabulary.times-of-day` | p.101 times of day, 몇 시, 보통, 요즘 | 3 |
| `vocabulary.daily-routine-verbs` | p.104 routine verbs | 3 |
| `vocabulary.workplace-spots` | p.104 boxed words | 2 |
| `grammar.seumnida-formal` | -(스)ㅂ니다, -(스)ㅂ니까? (p.102), with past + 습니다 | 6 |
| `grammar.eseo-place` | 에서 (p.105), with the 에 vs 에서 side note | 5 |
| `culture.office-workday` | p.107 | 2 |

Existing IDs were checked first; none collide (`grammar.eseo-kkaji` already exists for Chapter 12’s “from … to”, so the new one is `grammar.eseo-place`). Prerequisites point to Chapter 1’s `grammar.imnida`, Chapter 4’s `grammar.a-eoyo-polite`, Chapter 3’s `grammar.e-location` and Chapter 5’s numbers. Keys: a 7, b 7, c 6, d 6.

## Drills

10 drills for -(스)ㅂ니다: consonant stems (먹다, 씻다, 읽다), vowel stems (보다, 가다, 일어나다, 마시다), a 하다 verb (출근하다) and two past forms (먹었습니다, 퇴근했습니다). Wrong forms are real learner mistakes: the wrong ending for the stem (먹니다, 가습니다), the old spelling 읍니다, building on the -아요/어요 form (봐습니다, 마셥니다, 출근햅니다), doubling ㅂ (갑습니다), past + ㅂ니다 (먹었니다) and spelling by sound (익습니다). No drills for 에서: it is a plain particle.

## Listening

8 items (keys a b c d b a d c), one per concept, read by the device’s Korean voice. Scripts are original and don’t reuse the book’s p.109 items (lunch at 12:30, meeting a friend at a coffee shop, a walk in the park, what time / where questions).

## Originality and level

- Lesson examples, questions, drills, listening scripts and the role-play are original. They don’t reuse the book’s dialogues (5:30 and going home at 8; grocery shopping, meeting a friend and exercising in the park), its example sentences, its picture or speaking exercises, its reading items (the four pictures, the two correct-sentence items, the office-worker passage) or its listening items, and they use no textbook character names.
- Korean uses only grammar taught through Chapter 6: everything through Chapter 5, plus -(스)ㅂ니다/-(스)ㅂ니까? and 에서. No 안 negation, -고 or -고 싶다.
- The culture note is written from general facts, not from the book’s wording. It adds one practical point for EPS workers: the 52-hour week applies at workplaces with five or more employees, and farming, livestock and fishing jobs follow different hour rules.
- **Role-play** `ch6-r01` “Your first day: the team leader asks about your routine”: original situation; answers in the formal style; focus -(스)ㅂ니다.

## Self-review changes before release

- The workday culture had only one question; q012 (a routine-verb item) became a second culture question about lunch.
- Two invented-looking choices written with a separate ㅂ (씻ㅂ니다, 만났ㅂ니다) became real mistakes (씻어습니다, the old spelling 만났읍니다). Drill d010’s 퇴근합았습니다 became 퇴근해었습니다.
- q015 dropped 얼굴 (face), which is not taught yet.
- The lesson’s 반장님 (team leader) examples became 선생님, since 반장님 is not taught yet; the role-play keeps 반장님 as the tutor’s role only.

## Doubtful items for the teacher

1. **점심 “afternoon”** is the book’s gloss; most learners know it as lunch or midday. Check that the flashcard won’t confuse them.
2. **q004** says 일곱 시 삼십 분 would also be right but isn’t offered. Check the four choices are clean.
3. **q025** puts two blanks in one item (에 – 에서). Check the dash format reads clearly on a phone.
4. **Drills** offer 읍니다 forms as wrong. They are an old spelling, so check they read as fair mistakes rather than something learners will never meet.
5. **Culture note** on the 52-hour week and the farming/fishing exception; worth a quick fact check against current law.

## Validation

`CI=1 npm run verify`; see the commit for counts. Chapter 6 joins the phone-width and listening checks automatically. The library test now expects Chapter 6 linked and Chapter 7 (계절과 날씨) shown unlinked.

## AI proofread (29 December 2026)

- **Lesson example and listening item ch6-l004:** 어제 밤에 → 어젯밤에, the standard word for “last night”.

Statuses are unchanged. See [what this read covered](teacher-review.md#ai-proofread-29-december-2026).

## Questions added 31 December 2026

6 more questions, `ch6-q027` to `ch6-q032`, two each for `vocabulary.clock-minutes`, `vocabulary.workplace-spots`, `culture.office-workday`. Each had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 10 drills. Also right: 퇴근하였습니다 (not shortened).

Decided by AI from the standard spelling rules; not checked by a teacher.
