# Chapter 5 · 날짜와 요일 · draft authoring review

- Date: 9 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions, 10 drills and 8 listening items are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.90–99. Word pages pp.91 and 94 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-05`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **54 vocabulary entries** reproduce the Korean words and English meanings printed on pp.91 and 94:

- p.91, days of the week (13): 월요일 “Monday” … 일요일 “Sunday”, 어제 “yesterday”, 오늘 “today”, 내일 “tomorrow”, 평일 “weekday”, 주말 “weekend”, 매일 “everyday” (the book’s spelling, kept).
- p.94, months (14): 월 “month”, 일 “day”, and 1월 (일월) “January” … 12월 (십이월) “December”, with the book’s readings, including 유월 and 시월.
- p.94, numbers (13): 숫자 “number”, 1 (일) “one” … 10 (십) “ten”, 20 (이십) “twenty”, 30 (삼십) “thirty”.
- p.94, last/this/next (9): 지난주, 이번 주, 다음 주, 지난달, 이번 달, 다음 달, 작년, 올해, 내년, with the book’s spacing.
- p.94, boxed words (5): 언제 “when”, 생일 “birthday”, 친구 “friend”, 케이크 “cake”, 미역국 “seaweed soup”.

Only casing and layout differ: the book prints MONDAY in capitals, and shows numbers as a digit over its reading; we write Monday and “1 (일)”. Grouping the p.94 page into four groups is ours. No meaning is reworded.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.days-of-week` | p.91 list, with the 무슨 side note | 3 |
| `vocabulary.months-and-dates` | p.94 months, 월, 일, the 몇 월 며칠 side note | 3 |
| `vocabulary.sino-korean-numbers` | p.94 numbers | 2 |
| `vocabulary.last-this-next` | p.94 week/month/year words | 3 |
| `vocabulary.birthday-words` | p.94 boxed words, with the 언제 side note | 2 |
| `grammar.e-time` | 에 for time (p.92), with the “no 에 after 어제/오늘/내일/지금” rule | 4 |
| `grammar.at-eot-past` | -았/었- (p.95) | 7 |
| `culture.solar-lunar-calendar` | p.97 | 2 |

Existing IDs were checked first; none collide. `grammar.e-time` lists the Chapter 3 `grammar.e-location` as a prerequisite, and `grammar.at-eot-past` lists Chapter 4’s `grammar.a-eoyo-polite`. Keys: a 7, b 7, c 6, d 6.

## Drills

10 drills for -았/었-, all on Chapter 4 verbs: ㅏ stems (자다, 가다), ㅗ stems (오다, 보다), consonant-final stems (먹다, 읽다), vowels that merge or don’t (마시다, 쉬다) and 하다 verbs (일하다, 공부하다). Wrong forms are real learner mistakes: the other vowel (가었어요, 보었어요, 먹았어요), no merging (자았어요, 마시았어요), treating 하 as ㅏ (일하았어요), adding a vowel after 해 (공부해었어요), forgetting the past (봐요, 마셔요), and spelling by sound (갓어요, 머겄어요, 마싰어요, 쉈어요).

Forms that are uncontracted but still correct (보았어요, 마시었어요) are never offered as wrong. No drills for 에 (time): it is a plain particle.

## Listening

8 items (keys a b c d b a d c), one per concept, read by the device’s Korean voice. Scripts are original and don’t reuse the book’s p.99 listening items (what day today is, 10월 17일, 수요일에 일해요?, 8월 7일).

## Originality and level

- Lesson examples, questions, drills, listening scripts and the role-play are original. They don’t reuse the book’s dialogues (weekend plans; Dara’s birthday on 5월 20일 with cake), its example sentences, its picture exercises, its reading items (7월 15일, 토요일/일요일, the two correct-sentence items, the calendar passage) or its listening items, and they use no textbook character names.
- Korean uses only grammar taught through Chapter 5: 입니다, 은/는, 이에요/예요, 이/가 아니에요, 의, 이/가 있어요/없어요, 에, -아요/어요, 을/를, 하고 and -았/었-. No 에서 (Chapter 6), 안 negation or counters.
- The culture note is written from general facts about Korean holidays, not from the book’s wording. Questions test facts (which holidays are lunar, why Buddha’s Birthday moves), not recall of the app’s note.
- **Role-play** `ch5-r01` “Monday morning at work”: original situation; goal is one past sentence and one future date; focus -았/었-.

## Self-review changes before release

- **q017** first read 저는 작년 5월 20일(…) 한국에 왔어요, which mixed the book’s example sentence with the book dialogue’s birthday. It now uses 친구가 9월 14일(…) 기숙사에 왔어요.
- **Listening l003** first used 작년에 한국에 왔어요, a book example. It now uses 작년에 한국어를 공부했어요. A later version that used 에서 was also dropped: 에서 is Chapter 6.
- **q023**’s explanation no longer refers to the speaker as “she”.
- **Lesson example** 어제 집에서 쉬었어요 used 에서; it is now 어제는 쉬었어요.

## Doubtful items for the teacher

1. **q004** offers 륙월 and 여섯월 as wrong forms for 6월. Check they read as fair mistakes.
2. **Drills d005/d006** use spelled-by-sound forms (머겄어요, 일겄어요). Check that these are realistic beginner errors.
3. **q012** asks for the traditional birthday soup with 케이크 as a distractor. Check the wording isn’t a trick, since cake is also eaten.
4. **Listening l008** uses 설날, 음력 and 양력, which are not in the word list. The prompt and choices are in English, so the learner only needs to catch 음력; check that is fair at this level.
5. **Culture note** says Seollal and Chuseok each last about three days and gives typical solar date ranges; worth a quick fact check.

## Validation

`CI=1 npm run verify` passed; see the commit for counts. Chapter 5 joins the phone-width and listening checks automatically. The library test now expects Chapter 5 linked and Chapter 6 (하루 일과) shown unlinked.

## AI proofread (29 December 2026)

- **Lesson, -았/었- notes:** the notes said 갔어요 and 갓어요 sound alike. They don’t: 갔어요 is said [가써요]. The note now says so.

Statuses are unchanged. See [what this read covered](teacher-review.md#ai-proofread-29-december-2026).

## Questions added 31 December 2026

6 more questions, `ch5-q027` to `ch5-q032`, two each for `vocabulary.sino-korean-numbers`, `vocabulary.birthday-words`, `culture.solar-lunar-calendar`. Each had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 10 drills. Also right: 보았어요, 마시었어요, 일하였어요, 공부하였어요 (not shortened).

Decided by AI from the standard spelling rules; not checked by a teacher.
