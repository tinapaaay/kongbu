# Chapter 11 question review

- Issue: [#4](https://github.com/tinapaaay/hangul-lab/issues/4)
- Reviewed: 20 November 2026
- Reviewer: Codex (AI-assisted review), not a human Korean teacher.
- Authorization: the product owner explicitly allowed AI-reviewed questions to be marked `approved` in the implementation chat.
- Reference: NEW EPS-TOPIK Standard Korean Textbook, Book 1, printed pages 150-159. The local PDF's page numbers match the printed numbers. The PDF and rendered pages remain private and outside Git.
- Outcome: all 22 questions marked `ai-reviewed` after the corrections below; none removed. PR review subsequently chose a distinct AI-review label instead of using `approved`. IDs and correct-choice IDs are unchanged.

## Review method and limits

Read the complete Chapter 11 text and visually checked its overview, grammar, culture, and reading/listening assessment pages. Checked every prompt, context, all four choices, answer key, and explanation against the chapter's vocabulary and grammar. Compared the complete question compositions with the chapter's exercises and listening scripts: no complete assessment item was reproduced. Standard test instructions, short everyday expressions, and target vocabulary necessarily overlap. This comparison does not certify originality against every published textbook or exam.

Grammar distractors intentionally include learner errors. "Correct Korean" does not mean making those distractors correct; it means the error is intentional, explainable, and leaves exactly one defensible answer for the task. In particular, q005 follows the standard first-person promise/intention usage taught on p.155, rather than making claims about every colloquial or quoted use of the ending.

For spelling in q012, also checked the National Institute of Korean Language's explanation that the promise ending is written with 게, not 께: [standard ending explanation](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=6160). This supports the distractor distinction, not an official endorsement of this question bank.

The `ai-reviewed` status means this documented AI review passed. The quiz displays “Reviewed by AI · not teacher-checked”; `approved` remains available for subsequent human review. It is not official EPS-TOPIK approval, human-teacher certification, or a guarantee that future edits remain correct. Re-review any changed question and return it to `draft` while review is pending. New question inputs default to `draft`; review status is explicit on each reviewed item.

## Per-question decisions

Keys below are stable data IDs, not displayed option numbers: the quiz shuffles choices.

| Question | Key | Reference | Decision and answer rationale |
| --- | --- | --- | --- |
| ch11-q001 | c: 빗자루 | p.154 | AI-reviewed unchanged. A broom is a cleaning tool; pot/rice cooker are cooking equipment and an iron is for clothes. |
| ch11-q002 | a: 걷어야 돼요 | pp.154, 156 | AI-reviewed with explanation correction. Bring hanging laundry in when it rains; the laundry need not already be dry. Hanging, wiping, and running a machine do not answer this situation. |
| ch11-q003 | d: 내일은 회사에 가야 돼요. | p.152 | AI-reviewed unchanged. Other endings must be 읽어야, 청소해야, and 먹어야. |
| ch11-q004 | b: 제가 창문을 닦을게요. | p.155 | AI-reviewed unchanged. 닦다 takes -을게요; the other forms must be 만들게요, 할게요, and 버릴게요. |
| ch11-q005 | c: 네, 제가 버릴게요. (dialogue) | p.155 | AI-reviewed with explanation scoped to the chapter's standard usage. All four choices now share the same two-speaker request/reply structure, removing the answer-shape cue. The correct speaker accepts a request. The other choices use a third-person subject, an interrogative, or a past-time adverb with a future promise. |
| ch11-q006 | d: 그럼 제가 설거지를 할게요. | pp.154-155 | AI-reviewed unchanged. Offers the needed dishwashing; the alternatives describe a pot, prior cooking, or lack of food. |
| ch11-q007 | a: 의류 수거함에 버려야 돼요. | pp.151, 157 | AI-reviewed unchanged against the textbook's disposal model. Clothing/shoes go to the clothing bin; a food bin, a past-time answer, and washing do not answer where to dispose of them. |
| ch11-q008 | b: 아니요, 따로 버려야 돼요. | pp.151-152, 157 | AI-reviewed unchanged. The textbook separates recyclables by type. Other replies use the wrong waste category or unrelated chores. |
| ch11-q009 | c: 음식물 쓰레기 | pp.151, 157 | AI-reviewed unchanged. Food waste is distinct from recyclable cans, bottles, and paper. |
| ch11-q010 | d: 주방 세제 | p.154 | AI-reviewed unchanged. Dish soap is relevant to dishwashing; laundry detergent, broom, and iron are not. |
| ch11-q011 | a: 바닥을 쓸다 | p.154 | AI-reviewed after replacing 밥을 돌리다 with 밥을 개다. The old distractor could mean microwaving rice, making a second expression defensible. The revised distractors mismatch the chapter's collocations; 개다 pairs with 옷. Explanation updated. |
| ch11-q012 | b: 지을게요 | p.155 | AI-reviewed after replacing 짓게요 and 지게요 with 지어을게요 and 지을께요. The distractors now expose retained ㅅ, an extra 어, or nonstandard 께 spelling, rather than relying on interpreting a different ending or verb. Explanation updated. |
| ch11-q013 | c: 밥을 지어요. | p.155 | AI-reviewed unchanged. 짓다 loses ㅅ before a vowel; 씻다 and 벗다 keep it. The other choices contain the intended conjugation errors. |
| ch11-q014 | d: 쓰레기봉투는 기숙사 앞에서 살 수 있습니다. | pp.151, 157; reading format p.158 | AI-reviewed unchanged. The original dormitory passage explicitly places the shop in front of the dorm. Every other statement contradicts its schedule, draining instruction, or separation instruction. |
| ch11-q015 | c: 저는 토요일에 설거지를 합니다. | p.154; reading format p.158 | AI-reviewed unchanged. The original chore schedule assigns Saturday dishwashing to the narrator; the other choices contradict location, person, or activity. |
| ch11-q016 | b: 청소해야 돼요 | pp.152, 154 | AI-reviewed unchanged. Cleaning the house fits arriving guests; throwing away, hanging, or taking in a house does not fit. |
| ch11-q017 | d: 네, 제가 돌릴게요. | pp.154-155 | AI-reviewed after replacing the interrogative distractor with 네, 제가 빨래를 널게요. The wrong promises are now natural Korean for different chores; the descriptive reply does not accept the request. Explanation updated. |
| ch11-q018 | a: 프라이팬 | p.154 | AI-reviewed unchanged. A frying pan belongs to cooking; all other choices concern laundry. |
| ch11-q019 | b: 음식물 쓰레기통 | pp.151, 157 | AI-reviewed unchanged. The food-waste bin fits the category; the other containers/appliance do not. |
| ch11-q020 | a: 해야 돼요 | p.152 | AI-reviewed unchanged. 하다 takes 해야; all three alternative conjugations are malformed. |
| ch11-q021 | c: 버려야 돼요 | p.152 | AI-reviewed unchanged. 버리 + 어야 contracts to 버려야; the other three endings are malformed. |
| ch11-q022 | b: 달걀 껍데기 | p.157 | AI-reviewed unchanged against the textbook's classification. Eggshells are general waste; cans/paper are recyclables and old clothes use the clothing category. The explanation now says “in most areas” and tells learners to check local-government rules. This is curriculum practice, not location-specific disposal advice. |

## Validation

Content validation checks four distinct choices, valid concepts and keys, and explanations independent of shuffled option numbers. Quiz tests cover AI-reviewed items showing their review label and preserving all three review statuses, and deterministic scoring. These checks protect rendering and data integrity; they cannot prove linguistic correctness. Run `npm run verify` for the complete repository gate; execution results are recorded in the pull request.

## Form drills (added 30 November 2026)

Chapter 11 also has 35 original form drills in `src/content/chapter-11/drills.ts`, all marked `ai-reviewed`:

- 13 for -아야/어야 되다
- 12 for -(으)ㄹ게요
- 10 for the ㅅ irregular, including regular ㅅ verbs (씻다, 벗다, 웃다) and 짓고, where the ㅅ stays

Each drill gives a dictionary form and an ending, and asks for the right form. The three wrong forms are mistakes learners really make: the wrong vowel (닦어야), a missing or extra 으 (닦게요, 만들을게요), 되요 for 돼요, 께요 for 게요, and a dropped or kept ㅅ (짓어요, 씨어요).

**Reviewed for one right answer.** Forms that are also correct are never used as wrong answers. For example, 개어야 (the long form of 개야) and 하여야 (the formal form of 해야) were left out. 살게요 for 사다 is the answer even though 살다 gives the same form, and the explanation says so.

**Words.** Drills use only verbs from this chapter's word lists or from earlier chapters (먹다, 마시다, 오다, 가다, 읽다, 배우다).

**Points worth a teacher's check.** 버리어야, 마시어야, and 배우어야 (forms that aren't contracted) are grammatical but rare, so none appears as a choice.

## Questions added 31 December 2026

8 more questions, `ch11-q023` to `ch11-q030`, two each for `vocabulary.laundry`, `vocabulary.cooking`, `grammar.s-irregular`, `culture.waste-separation`. Each had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
