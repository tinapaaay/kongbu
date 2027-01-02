# Chapter 13 question review

- Reviewed: 24 November 2026
- Reviewer: Claude (AI-assisted review), not a human Korean teacher.
- Reference: NEW EPS-TOPIK Standard Korean Textbook, Book 1, printed pages 170–179. The PDF stays private and outside Git.
- Outcome: all 26 questions marked `ai-reviewed`.

## Review method and limits

Read the whole chapter: vocabulary (pp.171, 174), grammar (pp.172, 175), conversations (pp.173, 176), culture (p.177), and the reading and listening checks with their scripts (pp.178–179). Checked every prompt, context, choice, key, and explanation for correct Korean, a single defensible answer, and Korean a learner who has finished Chapters 1–12 can read.

**Level limit.** Contexts use this chapter's words and grammar plus what earlier chapters teach (-아서/어서, past tense, -(으)ㄹ게요, -아/어야 되다). 성당 and 미사 appear only in the culture note, so q024 is rated harder.

**Originality.** Compared each question with the book's exercises and test items, then avoided their compositions:
- No "which word goes with 슬프다" item (p.178), and no blank whose answer is 바쁩니다 after 일이 많아서 (p.178).
- No passage about religion survey figures, men and women, or age (p.178). The religion passages here are about one worker's weekend and about public holidays.
- No "여기는 사원입니다", "오늘도 바빠요?", or "일요일마다 어디에 가요?" items (p.179 listening).
- The conversation lines "어제 일을 많이 해서 피곤해요" and "일이 많아서 친구를 못 만났어요" (p.176) are not reused. q002 and q021 were reworded during review for this reason.
- The book's character names are not used.

This review does not certify originality against every published textbook or exam.

`ai-reviewed` shows in the quiz as "Reviewed by AI · not teacher-checked." `approved` stays reserved for a human teacher's review.

## Concept choices

- `grammar.eul-geoyeyo-plan` covers plans only. The book's side note on guessing about other people (있을 거예요) is in the lesson notes but not quizzed, which leaves room for a later `grammar.eul-geoyeyo-guess`.
- 안 versus 못 is explained in the lesson but not quizzed as a blank, because both are often acceptable when a reason is given (돼지고기를 안/못 먹어요).

## Points worth a teacher's check

- q018: the ㄷ-irregular 걷다 → 걸을 거예요 is not taught in this chapter. It is rated difficulty 3, and the lesson note covers it.
- q022: 먹지 못했어요 is the long form taught in the p.176 side note. It is rated difficulty 3.
- q023: 운동 못 해요 (without 을) is also heard in speech. The choices don't include it, so one answer stands.

## Validation

`npm test` checks four different choices, valid concept IDs and keys, at least two questions per concept, and explanations that never mention option numbers. These checks protect the data. They cannot prove the Korean is correct.

## Form drills (added 30 November 2026)

Chapter 13 also has original form drills in `src/content/chapter-13/drills.ts`, all marked `ai-reviewed`: 10 for -(으)ㄹ 거예요 and 10 for 못. Each gives a dictionary form and an ending and asks for the right form. The wrong forms are mistakes learners really make: 거에요 and 꺼예요 for 거예요, a missing or extra 을 (먹 거예요, 쉬을 거예요), ㄷ irregulars (걷을, 듣을), 못 in the wrong place (못 공부해요), and the long form -지 못하다 with the past on the wrong verb (일어났지 못했어요). Forms that are also correct are never used as wrong answers.

**Point worth a teacher's check.** 못 가요 is written with a space; the drills never offer 못가요, since the spacing rule is easy to argue about in casual writing.

## Typed form drills (2 January 2027)

17 of the 20 drills. Also right: 것이에요 for 거예요, and the 하여요 forms after -지 못하다. 공부를 못 해요, 운동을 못 해요 and 청소를 못 해요 are always shown as choices, because writers differ on the space in 못 해요 and the particle can be left out.

Decided by AI from the standard spelling rules; not checked by a teacher.
