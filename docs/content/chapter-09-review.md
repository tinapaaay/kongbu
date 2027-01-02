# Chapter 9 · 음식 주문 · draft authoring review

- Date: 15 December 2026.
- Author: Claude. No human Korean-teacher review or approval is claimed (teacher review starts with issue #11).
- Status: all 26 questions, 12 drills and 8 listening items are `draft`. Lessons and concepts have no review-status field; their draft status is recorded here and in source comments.
- Source: the owner's read-only Book 1, printed/PDF pp.130–139. Word pages pp.131 and 134 were checked against rendered page images. No PDF, extracted text, images or audio is committed.
- Branch: `content/chapter-09`, started from the latest `main` (saved-data version 9). No saved-data, tutor, worker or secret files changed.

## Exact word lists

All **37 vocabulary entries** reproduce the Korean words and English meanings printed on pp.131 and 134:

- p.131, food (12): 비빔밥 “bibimbap”, 김밥 “gimbap”, 우동 “udon”, 라면 “ramen”, 김치찌개 “kimchi-jjigae (kimchi stew)”, 된장찌개 “doenjang-jjigae (soybean paste stew)”, 불고기 “bulgogi”, 돈가스 “pork cutlet”, 자장면 “black-bean-sauce noodles”, 탕수육 “sweet and sour pork”, 피자 “pizza”, 치킨 “chicken”.
- p.131, boxed words (5): 좋아하다 “to like”, 싫어하다 “to dislike”, 맛있다 “to be delicious”, 맛없다 “to be not delicious”, 좀 “please”.
- p.134, numbers (10): 하나 “one” … 열 “ten”.
- p.134, classifiers (10): 개 “unit (thing)”, 명 “unit (person)”, 분 “unit (person/honorific)”, 마리 “unit (animal)”, 권 “unit (volume)”, 공기 “bowl”, 그릇 “dish”, 접시 “plate”, 잔 “cup”, 병 “bottle”.

Grouping is ours; no meaning is reworded. 피자 and 비빔밥 were already on Chapter 8’s boxed list; their cards are new because card IDs are per chapter. The book’s footnote on 그릇 is paraphrased in a grammar note, not copied.

## Concepts (new, permanent)

| ID | Covers | Questions |
| --- | --- | --- |
| `vocabulary.korean-dishes` | p.131 food | 3 |
| `vocabulary.food-likes` | p.131 boxed words | 3 |
| `vocabulary.native-numbers` | p.134 하나 … 열 | 3 |
| `vocabulary.counters` | p.134 classifiers | 4 |
| `grammar.juseyo-request` | 주세요 (p.132), with number + counter | 5 |
| `grammar.hago-and-with` | 하고 (p.135), with 와/과 | 6 |
| `culture.korean-meals` | p.137 | 2 |

Existing IDs were checked first; none collide (`vocabulary.food-and-drink` is Chapter 4’s and `vocabulary.sino-korean-numbers` Chapter 5’s). Keys: a 7, b 7, c 6, d 6.

## Drills

12 drills, all on 주세요 with a number and a counting word, because that is where a form changes: 하나–넷 become 한, 두, 세, 네 before a counter, and 다섯 stays. Items cover 잔, 개, 병, 그릇, 공기, 접시, 마리 and 권. Wrong forms are real learner mistakes: the full number (둘 잔), the 일·이·삼 number (이 잔), the wrong counter (세 명 for bottles), the wrong order (두 잔 커피) and spelling by sound (게, 내). **하고 has no drills**: it never changes, like 을/를 in Chapter 4. 와/과 is tested in q021 instead.

## Listening

8 items (keys a b c d b a d c), read by the device’s Korean voice. Scripts are original and don’t reuse the book’s p.139 items (this is bibimbap, ordering chicken, do you like pizza, what did you eat yesterday, what is delicious).

## Originality and level

- Lesson examples, questions, drills, listening scripts and the role-play are original. They avoid the book’s dialogues (two friends ordering bibimbap and kimchi stew with water; coffee and cake at a café), its examples (물/비빔밥/김치찌개 주세요, 우유하고 빵, 연필하고 지우개, 친구하고 축구, 빵과 우유, 날씨와 계절), its exercise 보기 (돈가스 주세요, 사과하고 과자, 커피 한 잔하고 빵 한 개), its reading items (김밥 picture, 김치찌개 → 음식, the 와/과 error sentences, 커피를 한 잔, the kiosk passage) and its listening items, and they use no textbook character names.
- Korean uses only grammar taught through Chapter 9. Four restaurant phrases are taught as fixed phrases only, with English glosses: 어서 오세요, 뭐 드시겠어요?, 네, 알겠습니다, 맛있게 드세요. Of these, q016 uses 어서 오세요 and 뭐 드시겠어요?, and listening l007 uses 어서 오세요.
- The culture note is written from general facts, not from the book’s wording. It adds two practical points for EPS workers: self-service 반찬 corners (셀프) and eating lunch with coworkers.
- **Role-play** `ch9-r01` “Lunch break: order for your team”: original situation; focus 주세요.

## Doubtful items for the teacher

1. **Fixed phrases** 뭐 드시겠어요? and 어서 오세요 contain grammar not taught yet (-겠-, -(으)세요 as a request). They are taught as whole phrases. Check this is acceptable at this level.
2. **q013 / d010** use 치킨 한 마리. This is how Koreans order a whole chicken, but it is not in the book. Check it is fair at this level.
3. **d012** counts packs of ramen with 개. Check this reads clearly, since 라면 is also the cooked dish (counted with 그릇).
4. **q005** marks 싫어해요 as wrong after 불고기가. Check the explanation (it needs a person who dislikes, with 을/를) is clear enough.
5. **d001 / d007** use the wrong order (두 잔 커피, 다섯 개 사과) as a mistake. These orders appear in some set expressions; check they are fair as distractors here.

## Validation

`CI=1 npm run verify`; see the commit for counts. Chapter 9 joins the phone-width and listening checks automatically. The library test now expects Chapter 9 linked and Chapter 10 (물건 구입) shown unlinked.

## Questions added 31 December 2026

2 more questions, `ch9-q027` to `ch9-q028`, two each for `culture.korean-meals`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.

## Typed form drills (2 January 2027)

All 12 drills. Also right: an object particle on the food or on the count (커피를 두 잔 주세요, 커피 두 잔을 주세요). Digits (2잔) are not accepted. **Please check** the particle forms.

Decided by AI from the standard spelling rules; not checked by a teacher.
