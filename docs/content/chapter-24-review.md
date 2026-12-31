# Chapter 24 · 은행 · draft authoring review

Source: the owner’s Book 1 PDF, printed/PDF pages 280–289. Read the text of the complete chapter, including the exercises, conversations, reading questions and listening scripts, to avoid copying its compositions. Visually checked pages 281, 282, 284 and 285. No textbook files, extracts, pictures or audio are committed.

Every question, drill and listening item is `draft`. No human teacher has approved this chapter.

## Scope

- Five new permanent concept IDs: `vocabulary.bank-accounts`, `grammar.euryeogo-purpose`, `vocabulary.banking-tasks`, `grammar.eu-myeon-doeda`, `culture.banks-in-korea`. No existing ID or saved-data structure changed. `grammar.euryeogo-purpose` is separate from Chapter 17’s `grammar.euryeogo-hada`, and the lesson explains the difference.
- 40 words with the book’s English meanings from pp.281/284, each page split into three groups for easier study. The group titles 은행 창구, 환전 and 함께 익힐 말 are ours.
- 26 original questions, 16 form drills (8 per pattern), 8 listening items and one role-play preset.

## Answer rationale and coverage

| Questions | Concept | What they check |
| --- | --- | --- |
| q001–q006 | Bank accounts | Ticket number, account number, signature, filling out a form, account holder, reading a bankbook |
| q007–q012 | -(으)려고 | Vowel, consonant and ㄹ stems, ㄷ change (들으려고), purpose before action, picking the correct form |
| q013–q018 | Banking | Withdrawal, exchanging currency, balance inquiry, a rising exchange rate, bank transfer, residence card |
| q019–q024 | -(으)면 되다 | Consonant and ㄹ stems, ㄷ change (걸으면), enough versus necessary, giving instructions, picking the correct form |
| q025–q026 | Banks in Korea | Proof of address, internet-only banks |

Answer positions are balanced 7/7/6/6, and listening keys are d a c b d c b a (two each).

## Checked against the book

The book’s own -(으)려고 situations (clothes for a vacation, cleaning a room, meeting a friend downtown, an ID photo, opening an account, a banking app, changing coins), its -(으)면 되다 examples (salting soup, visiting an office, sending a message, a passport, arriving at 8:30, signing without a seal, a guitar club) and its listening items (taking a ticket to open an account, withdrawing at an ATM, sending money home, exchanging money, starting mobile banking) are not reused as questions or scripts.

## Doubtful items for the teacher

- `ch24-q005`: is (예금주)도 제 동생이에요 natural here?
- `ch24-q008`: 읽을려고 is offered as a wrong form. Many people say it, but it is not standard spelling.
- `ch24-q017`: 송금 would also fit, but is not offered. Is 계좌 이체를 했어요 natural for paying rent?
- `ch24-q018`: 통장 and 도장 are wrong because neither is 신분증. Is that clear enough?
- `ch24-q026`: 인터넷전문은행 appears only in the culture note.
- `ch24-l006`: this assumes learners know that a falling rate makes dollars cheaper. The explanation says so.
- `ch24-l008`: 공휴일 appears only in the culture note.
- Lesson note: “no commands or suggestions after -(으)려고” is our addition, not the book’s.
- Culture note: opening hours and the documents needed are the textbook’s, and were not checked against a bank.

## Validation

Checked on 22 December 2026 on Linux, with the parts of `npm run verify` run separately:

- Lint, typecheck, design checks, production build, chapter download limits, secret scan and tutor dry run passed. The main file is 164.1 KB of its 165 KB budget.
- 526 unit/component tests passed.
- Browser tests ran in Chromium only: the full Chrome set, plus the phone-width, accessibility and listening files at iPhone size. 91 passed, 2 were skipped, and 1 failed: “a quiz can be taken with the keyboard alone,” which uses Chapter 11. It fails intermittently: 2 of 8 repeats here, and 4 of 16 on `main` without Chapter 24.
- WebKit was not available, so the Safari and iPhone Safari projects have not been run on this chapter. The pull request’s GitHub check runs them.
- Sound on a real iPhone remains unchecked.

## Questions added 31 December 2026

2 more questions, `ch24-q027` to `ch24-q028`, two each for `culture.banks-in-korea`. It had only two questions, so a mistake on one could not be fixed by two other questions on the same concept. All are original, written by Claude from this chapter's lesson and marked `draft`; no Korean teacher has checked them.
