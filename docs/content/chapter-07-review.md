# Chapter 7 · 계절과 날씨 · draft authoring review

- Date: 15 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions, 18 drills and 8 listening items are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.110–119. Word pages pp.111 and 114 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-07`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **31 vocabulary entries** reproduce the Korean words and English meanings printed on pp.111 and 114:

- p.111, seasons (5): 계절 “seasons”, 봄 “spring”, 여름 “summer”, 가을 “fall/autumn”, 겨울 “winter”.
- p.111, around the season wheel (4): 따뜻하다 “to be warm”, 덥다 “to be hot”, 시원하다 “to be cool”, 춥다 “to be cold”.
- p.111, boxed words (8): 쉽다 “to be easy”, 어렵다 “to be difficult”, 차갑다 “to be cold (for objects)”, 뜨겁다 “to be hot (for objects)”, 너무 “too (much)”, 조금 “a little”, 영어 “English”, 어때요? “How is it?”.
- p.114, weather (10): 날씨 “weather”, 날씨가 좋다 “to have good weather”, 날씨가 나쁘다 “to have bad weather”, 맑다 “to be clear”, 흐리다 “to be cloudy”, 바람이 불다 “to be windy”, 눈이 오다 “to snow”, 눈이 그치다 “to stop snowing”, 비가 오다 “to rain”, 비가 그치다 “to stop raining”.
- p.114, boxed words (4): 많이 “many/much”, 정말 “really/truly”, 별로 “not really”, 여보세요? “hello? (on the phone)”.

Grouping is ours; no meaning is reworded.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.seasons` | p.111 seasons | 3 |
| `vocabulary.season-temperatures` | p.111 warm, hot, cool, cold | 3 |
| `vocabulary.describing-words` | p.111 boxed words | 2 |
| `vocabulary.weather` | p.114 weather | 4 |
| `vocabulary.degree-words` | p.114 boxed words | 2 |
| `grammar.b-irregular` | 'ㅂ' 불규칙 (p.112), with the regular 입다/잡다/좁다 note | 6 |
| `grammar.an-negation` | 안 (p.115), with noun + 하다 and the -지 않다 side note | 4 |
| `culture.korean-seasons` | p.117 | 2 |

Existing IDs were checked first; none collide (Chapter 11 already has `grammar.s-irregular`, so the new one follows it as `grammar.b-irregular`). Both grammar points build on Chapter 4’s `grammar.a-eoyo-polite`. Keys: a 7, b 7, c 6, d 6.

## Drills

18 drills. 'ㅂ' irregular (10): the six p.111 words with -아요/어요, two past forms (더웠어요, 어려웠어요), the formal 춥습니다 (no change before a consonant) and the regular 입어요. 안 (8): 오다, 먹다, 춥다, 불다, two noun + 하다 verbs (청소하다, 공부하다), 좋아하다 (doesn’t split) and the past 안 갔어요. Wrong forms are real learner mistakes: keeping ㅂ (덥어요, 쉽워요), 와 for 워 (더와요), changing a regular word (이워요), putting 안 after the verb (와요 안), putting 안 in front of a noun + 하다 verb (안 청소해요), splitting 좋아하다 (좋아 안 해요), not joining vowels (안 오아요, 안 가었어요) and spelling by sound (안 부러요).

## Listening

8 items (keys a b c d b a d c), one per concept except weather (2) and the irregular/안 points (1 each), read by the device’s Korean voice. Scripts are original and don’t reuse the book’s p.119 items (going to the sea on a hot day, rain until night, hot coffee, when an umbrella was bought, the spring question). The first item was changed from “저는 가을을 좋아해요” because that sentence is one of the book’s answer choices.

## Originality and level

- Lesson examples, questions, drills, listening scripts and the role-play are original. They avoid the book’s dialogues (Mongolian winter; a phone call about Hanoi and Seoul), its example sentences (날씨가 너무 더워요, 영어 공부 … 조금 어려워요, 새 바지를 입었어요, 비가 안 와요, 일 안 해요, 운동 안 해요), its exercise word pairs (한국어 공부/쉽다, 영어 공부/어렵다, 물/차갑다, 커피/뜨겁다; 커피×/주스○ and similar), its reading items and its listening items, and they use no textbook character names.
- Korean uses only grammar taught through Chapter 7: everything through Chapter 6, plus 'ㅂ' irregular and 안. No -고, -아서/어서, -지만 or 도.
- The culture note is written from general facts, not from the book’s wording. It adds two practical points for EPS workers: spring fine dust (미세먼지) and drinking water and resting in the shade during summer heat.
- **Role-play** `ch7-r01` “A video call home: your friend asks about Korea’s weather”: original situation; focus 안.

## Doubtful items for the teacher

1. **좋아하다 (to like)** is not in the book’s word lists, though the chapter’s goal is to talk about a favorite season and the book’s dialogue uses it. It appears in an objective, a grammar note, q024 and drill d017.
2. **안 청소해요 / 안 공부해요** are offered as wrong, following the book’s rule (p.115). They are heard in casual speech, so check they read as fair mistakes.
3. **q026 (삼한사온)** asks about a saying the book mentions; check the wording “about three cold days, then four milder days” is accurate enough.
4. **Listening l001** uses 겨울이 정말 좋아요 and glosses it “I really like winter”. Literally it is “winter is really good”; check that gloss.
5. **Culture note** temperatures (often above 30°C in summer, below −10°C in many places in winter) and the 장마 dates (late June into July) are approximate; worth a quick fact check.

## Validation

`CI=1 npm run verify`; see the commit for counts. Chapter 7 joins the phone-width and listening checks automatically. The library test now expects Chapter 7 linked and Chapter 8 (가족과 친구) shown unlinked.

## AI proofread (29 December 2026)

- **q014:** two answers were right. 많이 안 추워요 (“not very cold”) is as natural as 별로 안 추워요, and 정말 안 추워요 also works. The prompt now asks for the word that means “not really,” so only 별로 fits.

Statuses are unchanged. See [what this read covered](teacher-review.md#ai-proofread-29-december-2026).

## Questions added 31 December 2026

6 more questions, `ch7-q027` to `ch7-q032`, two each for `vocabulary.describing-words`, `vocabulary.degree-words`, `culture.korean-seasons`. Each had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 18 drills. Also right: 청소를 안 해요 and 공부를 안 해요, and the 하여요 forms of 하다 verbs. 안 청소해요 stays wrong, as in the lesson.

Decided by AI from the standard spelling rules; not checked by a teacher.
