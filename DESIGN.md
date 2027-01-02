---
version: alpha
name: Kongbu
description: A personal EPS-TOPIK study workspace whose colors, section system, and page structure follow the NEW EPS-TOPIK Standard Korean Textbook the learner studies from.

colors:
  primary: "#3F71A8"
  primary-strong: "#2F5A8A"
  primary-subtle: "#DCE6EF"
  surface: "#FEFEFE"
  on-surface: "#232121"
  secondary: "#5E5A55"
  neutral: "#F2EFEB"
  border: "#C9C5BF"
  outline: "#8C8780"
  gloss: "#6C372A"
  example: "#006E8F"
  grammar: "#E1914F"
  vocabulary: "#6995C0"
  culture: "#6EBDB5"
  conversation: "#64568A"
  reading: "#D09196"
  word-bank: "#F9F4D2"
  success: "#19675F"
  success-subtle: "#E1EFEA"
  error: "#A3343A"
  error-subtle: "#F6E6E5"

typography:
  chapter-number:
    fontFamily: Titillium Web
    fontSize: 72px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: -0.02em
  score-number:
    fontFamily: Titillium Web
    fontSize: 64px
    fontWeight: 900
    lineHeight: 1
  chapter-number-mobile:
    fontFamily: Titillium Web
    fontSize: 52px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: -0.02em
  number-md:
    fontFamily: Titillium Web
    fontSize: 28px
    fontWeight: 900
    lineHeight: 1
  chapter-title:
    fontFamily: Apple SD Gothic Neo
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.2
  page-title:
    fontFamily: Apple SD Gothic Neo
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  chapter-title-mobile:
    fontFamily: Apple SD Gothic Neo
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.25
  section-title:
    fontFamily: Apple SD Gothic Neo
    fontSize: 26px
    fontWeight: 700
    lineHeight: 1.3
  heading-sm:
    fontFamily: Apple SD Gothic Neo
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.4
  question:
    fontFamily: Apple SD Gothic Neo
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.6
  korean-md:
    fontFamily: Apple SD Gothic Neo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
  body-md:
    fontFamily: Apple SD Gothic Neo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
  body-strong:
    fontFamily: Apple SD Gothic Neo
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.5
  gloss:
    fontFamily: Apple SD Gothic Neo
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  tab-label:
    fontFamily: Titillium Web
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.08em
  number:
    fontFamily: Titillium Web
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4

rounded:
  sm: 4px
  md: 10px
  lg: 16px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  margin: 48px
  margin-mobile: 16px
  touch-target: 44px

components:
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  page-exam:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  chapter-banner:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.chapter-title}"
    padding: "{spacing.lg}"
  chapter-number:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.chapter-number}"
  chapter-opener:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
  icon-tile:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    size: "{spacing.touch-target}"
  section-tab-grammar:
    backgroundColor: "{colors.grammar}"
    textColor: "{colors.on-surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  section-tab-vocabulary:
    backgroundColor: "{colors.vocabulary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  section-tab-conversation:
    backgroundColor: "{colors.conversation}"
    textColor: "{colors.surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  section-tab-culture:
    backgroundColor: "{colors.culture}"
    textColor: "{colors.on-surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  section-tab-reading:
    backgroundColor: "{colors.reading}"
    textColor: "{colors.on-surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  objectives-label:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  content-box:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  tip-box:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  word-bank:
    backgroundColor: "{colors.word-bank}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  gloss-text:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.gloss}"
    typography: "{typography.gloss}"
  gloss-text-exam:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.gloss}"
    typography: "{typography.gloss}"
  example-highlight:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.example}"
    typography: "{typography.body-strong}"
  example-highlight-tip:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.example}"
    typography: "{typography.body-strong}"
  text-meta:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.gloss}"
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  divider-strong:
    backgroundColor: "{colors.outline}"
    height: 1px
  focus-ring:
    backgroundColor: "{colors.primary-strong}"
    width: 3px
  nav-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.body-strong}"
    height: "{spacing.touch-target}"
  nav-link-active:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: "{spacing.touch-target}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.touch-target}"
  button-primary-hover:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.surface}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.touch-target}"
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: "{spacing.touch-target}"
  button-danger-hover:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
  question-box:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  answer-choice:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
    height: 56px
  answer-choice-hover:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.on-surface}"
  answer-choice-selected:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  answer-choice-correct:
    backgroundColor: "{colors.success-subtle}"
    textColor: "{colors.success}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  answer-choice-incorrect:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  status-not-started:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.secondary}"
    typography: "{typography.gloss}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  status-visited:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.gloss}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  status-practiced:
    backgroundColor: "{colors.word-bank}"
    textColor: "{colors.on-surface}"
    typography: "{typography.gloss}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  status-mastered:
    backgroundColor: "{colors.success}"
    textColor: "{colors.surface}"
    typography: "{typography.gloss}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  label-draft:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.gloss}"
    rounded: "{rounded.full}"
    padding: "{spacing.xs}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
    height: "{spacing.touch-target}"
  input-error:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.gloss}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    padding: "{spacing.sm}"
  score-value:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.number}"
  tooltip:
    backgroundColor: "{colors.on-surface}"
    textColor: "{colors.surface}"
    typography: "{typography.gloss}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  question-number-answered:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.sm}"
    size: "{spacing.touch-target}"
  footer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.gloss}"
    padding: "{spacing.md}"
  backup-reminder:
    backgroundColor: "{colors.word-bank}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  update-notice:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.body-strong}"
    padding: "{spacing.sm}"
  app-icon:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  flashcard:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.section-title}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  flashcard-answer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.gloss}"
    typography: "{typography.heading-sm}"
  listen-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  listen-button-playing:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    rounded: "{rounded.full}"
    size: "{spacing.touch-target}"
  play-button:
    backgroundColor: "{colors.primary-strong}"
    textColor: "{colors.surface}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: "{spacing.touch-target}"
  play-button-playing:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: "{spacing.touch-target}"
  speed-toggle:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.full}"
    height: "{spacing.touch-target}"
  speed-toggle-selected:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.full}"
  listening-script:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  study-tile:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  study-tile-title:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.heading-sm}"
  progress-meter-learned:
    backgroundColor: "{colors.success}"
    rounded: "{rounded.full}"
  progress-meter-practicing:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.full}"
  progress-meter-track:
    backgroundColor: "{colors.neutral}"
    rounded: "{rounded.full}"
  session-summary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.xl}"
  session-summary-number:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-strong}"
    typography: "{typography.score-number}"
  how-it-works:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  key-cap:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.number}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  chat-bubble-tutor:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  chat-bubble-learner:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  chat-correction:
    backgroundColor: "{colors.word-bank}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.sm}"
  chat-composer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.lg}"
    padding: "{spacing.sm}"
  learned-today:
    backgroundColor: "{colors.success-subtle}"
    textColor: "{colors.success}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.sm}"
    padding: "{spacing.sm}"
  typed-answer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  typed-answer-right:
    backgroundColor: "{colors.success-subtle}"
    textColor: "{colors.success}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  typed-answer-wrong:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.korean-md}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  mock-timer:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.number-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  mock-timer-low:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error}"
    typography: "{typography.number-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
---

# Kongbu

## Overview

Kongbu (공부, "study") should feel like the **NEW EPS-TOPIK Standard Korean Textbook (Books 1 and 2) turned into a study app**. The learner already spends hours with these books, so the app adopts their visual language: a royal-blue chapter banner, colored tabs that identify each kind of section, white rounded boxes on softly tinted pages, maroon English translations under Korean, and highlighted examples.

This was a deliberate choice to match the learner's material instead of inventing a separate style. Moving between the book and the app should feel continuous. When the app says **문법 GRAMMAR** on an orange tab, the learner should recognize it at once.

The app copies the book's **colors, section system, and page structure**. It does not copy the book's photographs, illustrations, cartoon characters, cover, logos, or text. All lesson explanations and questions are original. Kongbu became public on GitHub Pages on 2026-11-20 and was reviewed for that on 2026-11-21: the footer on every page says it is unofficial and not affiliated with HRD Korea, objectives, explanations, examples, and questions are written in our own words, and only the word lists follow the book (cited by page). On 2026-11-30 the word lists' English meanings were changed to the book's translations, because one-word dictionary meanings belong to no one and paraphrasing them ("for what reason?" for 왜) made studying harder. Any new chapter must follow the same rules.

Where the printed book conflicts with screen accessibility, accessibility wins. The book uses white text on light orange, teal, and rose, and uses bright cyan text for examples. Those pairs are too faint on screens, so Kongbu keeps the exact book colors for fills and uses near-black text on them, or uses slightly darker versions of the colors for text.

The first release has a light theme only.

## Colors

These values were measured from rendered pages of Book 1, Chapter 11 (pages 150–158).

- **Primary (#3F71A8):** *Textbook blue.* The chapter banner, learning objectives label, vocabulary tab, and primary actions all use it. In the app it means "main path forward." White text on it passes at 5.1:1.
- **Primary Strong (#2F5A8A):** A darker version of textbook blue for hover, focus, and blue text on light-blue backgrounds.
- **Primary Subtle (#DCE6EF):** *Chapter opener blue.* The pale blue behind the book's chapter opener. Used for the app's chapter opener, the active navigation item, visited status, and selected answers.
- **Surface (#FEFEFE):** *Book page white.* The book's near-white content boxes.
- **Neutral (#F2EFEB):** *Exam page beige.* The background of the book's reading and listening test pages and its tip boxes. Used for mock-exam pages and side notes.
- **On-surface (#232121):** *Book black.* The text color and the black icon tile beside each section tab.
- **Secondary (#5E5A55):** Muted text for metadata and labels that do not need emphasis.
- **Border (#C9C5BF) and Outline (#8C8780):** Light rules divide content. Outline marks controls such as answer choices and inputs, with at least 3:1 contrast.
- **Gloss (#6C372A):** *Translation maroon.* The book prints English translations in this color under Korean. Kongbu does the same for every English gloss.
- **Example (#006E8F):** *Darkened example cyan.* The book highlights target grammar in examples with bright cyan (#00AFDD). This darker version keeps the meaning while staying readable.
- **Section colors:** each section type keeps the book's color.
  - **Grammar (#E1914F):** orange.
  - **Vocabulary (#6995C0):** light blue.
  - **Culture (#6EBDB5):** teal.
  - **Reading (#D09196):** rose.
  - **Conversation (#64568A):** a slightly darkened version of the book's purple (#8070A3), so white text on it remains readable.
- **Word Bank (#F9F4D2):** *Choice-box yellow.* The book's pale yellow band for word choices. Also used for Practiced status.
- **Success (#19675F) and Success Subtle (#E1EFEA):** derived from the culture teal and the culture page's mint background. Used for correct answers and Mastered status.
- **Error (#A3343A) and Error Subtle (#F6E6E5):** derived from the reading rose. Used for wrong answers, problems, and destructive actions (Discard quiz, Remove a saved correction, Forget progress). Error must never be used for English glosses.

Section colors only identify section type. They are not decoration and do not indicate success, failure, or action.

## Typography

The book uses **Apple SD Gothic Neo** for Korean and **Titillium Web** for its English section labels and large numbers. Kongbu uses the same families.

**Apple SD Gothic Neo** is built into macOS and iOS, so it needs no download there. Other systems use their own built-in Korean font, so no Korean web font is downloaded. A Korean web font would add about 178 KB of CSS to every page for devices that already have Korean fonts. Font stack: `"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", "Noto Sans KR", sans-serif`. Use only weights 400 and 700.

**Titillium Web** is open-licensed and self-hosted through Fontsource. It is used for uppercase English tab labels, large chapter numbers, question numbers, and scores. It is not used for Korean or paragraphs. Labels use weight 700 at 14px or larger with 0.08em letter spacing. Weight 900 is reserved for numbers 28px and larger, because it closes up the letter shapes at small sizes. Font stack: `"Titillium Web", "Arial Narrow", sans-serif`.

Korean content follows the book's hierarchy:

- Question instructions are bold.
- Answer choices and passages use regular weight.
- English translations sit directly underneath, smaller and maroon.

**Only the sizes listed above are used, and nothing is smaller than 14px.** Hangul is dense, so it gets hard to read below 14px. `npm run design:check-type` fails if any stylesheet uses a size that isn't one of these levels, so new sizes have to be added here on purpose instead of creeping in.

Use `lang="ko"` for Korean text. `word-break: keep-all` applies to the whole page, so Korean words quoted inside English sentences (tips, explanations) also stay whole; `overflow-wrap: break-word` lets an over-long word wrap instead of overflowing. Keep paragraphs near 68 characters wide.

## Layout

The app reproduces the book's page structure on screen.

**Chapter opener.** A full-width textbook-blue banner holds the large chapter number, Korean title, and English title. Below it, a pale-blue area shows the chapter's grammar, vocabulary, and culture topics in their section colors. Then comes a learning objectives row with a blue label on the left and white rows on the right.

**Section header.** Each section starts with a black rounded icon tile, then a colored tab containing the Korean label and uppercase English label, such as **어휘 VOCABULARY**. A light rule continues to the right edge.

**Content.** Content sits in white rounded boxes. Tip and note boxes use exam beige. Word choices sit in a yellow band. Tables use simple gray rules.

**Mock exams.** Exam pages use exam beige, the reading tab, and an `EPS-TOPIK` style label. Each passage or prompt sits in a white rounded box, and answer choices are numbered ①–④.

Desktop pages have a maximum width of 1040px and 48px margins. Below 768px, the layout is one column with 16px margins, and answer choices stack vertically. Spacing uses a 4px base, and touch targets are at least 44px tall.

## Elevation & Depth

The book is flat, so the app is flat. Depth comes from colored page backgrounds, white boxes, rules, and spacing. Do not use shadows. Dialogs use a white box, an outline border, and a dark overlay at 40% opacity.

## Shapes

The book uses soft rounded boxes. Content boxes, tabs, buttons, and answer choices use a 10px radius. Tip boxes use 16px. Inputs use 4px. Status labels and navigation pills use a full radius.

Boxes have a 1px Border rule. Answer choices and inputs use a 1px Outline rule. Selected, correct, and incorrect answers use a 2px border in their text color. Every focus state uses a 3px Primary Strong outline with a 2px offset.

## Components

**Navigation.** A white bar with the app name, KONGBU in textbook blue, followed by "EPS-TOPIK REVIEW" as a smaller gray label, then text links. The label says what the app is for, since the name alone (공부, "study") doesn't. The active item is a pale-blue pill with Primary Strong text and `aria-current="page"`. The four items are Dashboard, Learn, Practice and Settings. An item stays active on every page of its section: Practice covers Mistakes, Mock test, Saved corrections and My flashcards.

**Words.** The design does the explaining. Before adding a sentence, try a clearer label, order or button. No paragraph that describes the page it sits on, repeats a button, or says what happens next. Keep words only where silence could cost the learner something: progress that can be lost, an action that can't be undone, and what is sent to Google. Those take one or two short sentences; longer detail goes in a closed section such as "Privacy and limits".

**Page titles.** The Korean name in bold, with its English gloss in Gloss maroon under it, both inside the page's one main heading (**설정** Settings). Messages such as "Page not found" are English only, because they have to be understood at once. Inside boxes, headings stay in English.

**Tabs.** Rounded pills that switch between sibling pages: Book 1 and Book 2 in Learn, Mistakes, Listening and Mock test in Practice. White with a Border rule and Secondary text; the current one is Primary Subtle with Primary Strong text and `aria-current="page"`. They are links, so each page keeps its own address.

**Chapter banner.** Textbook blue with the chapter number and title in white. The book prints the number in light blue, but that is too faint on screen. The banner must not include book photos or characters. It carries the chapter's main action (start or resume the practice exam) as its one filled white button, so it is visible without scrolling. Study with tutor and AI practice sit beside it outlined in white, so they read as the quieter choices. Focus rings on the banner are white, because blue can't be seen on it. The exam button repeats at the end of the lesson. On phones the topic pills shrink to one compact row each, so the lesson starts on the first screen.

**Section tabs.** Grammar, vocabulary, conversation, culture, and reading each use their book color. The tab includes both Korean and English. Do not invent new section colors.

**Vocabulary entries.** Korean term in bold, English gloss beneath it in maroon. Group related terms under colored headings that follow the book's category style. Word cards flow in columns at their natural height, so a long list never leaves empty boxes beside it.

**Listen button.** A round 44px icon button (speaker icon, Primary Strong, no border, so a list of words stays calm) beside each vocabulary word, each grammar example, and the flashcard's Korean. It reads the Korean aloud with the device's own Korean voice ([ADR-003](docs/ADR-003-korean-playback.md)). While playing it turns pale blue with a stop square, and its name changes from "Listen: 사과" to "Stop: 사과"; pressing it again stops. Only one clip plays at a time, and leaving the screen stops it. On a device with no Korean voice it says "No Korean voice on this device." in Secondary beside it. On flashcards it appears only once the Korean is on screen, so it never gives away the answer, and it never grades the card.

**Grammar entries.** Pattern title, short explanation, a conjugation table with gray rules, and examples where the target form is highlighted in Example color. On phones (below 768px) the table never hides a column: each rule becomes a block with its condition on top in Secondary, then the form (bold) and example side by side. A long form wraps between words, never mid-word, and takes at most 55% of the row, so no form can make a phone page scroll sideways. The condition stays the row's header for screen readers.

**Guided study.** “Study with tutor” is a secondary button after the practice-exam action, in the chapter banner and in the practice exam box (the exam stays first and primary). An unfinished practice exam never hides it: exams and practice are saved separately. Both buttons always stay in place and always name their kind, so the exam box never shows only a study button: "Resume practice exam (3/10 answered)" and "Resume study with tutor (2/10 checked)" here, or "Resume Chapter 12 exam (0/10 answered)" when one of that kind is unfinished in another chapter (only one of each is kept), with a quiet line in Secondary saying why and offering Discard it. A button that moves or disappears depending on state is harder to find than one whose label changes. The feedback heading matches form drills: “Right.” or “Not quite.” It follows the existing quiz layout and uses one main action at a time: Submit answer, Next →, then Finish study. Feedback appears only after submitting: the choices turn Success or Error with written labels (so the correct answer is marked once, on its choice, not repeated in the box), then a stored explanation and a lesson link. Checked answers are locked. The mode clearly states that no live AI is connected. Exam mode continues to reveal answers only after submission.

**Quiz buttons.** One main button at a time. Next is primary while you work through the quiz; Submit becomes primary on the last question or once everything is answered. Question number buttons are 44px squares: white when unanswered, filled Primary with white numbers when answered, and outlined when current.

**Leaving and discarding a quiz.** The exam and practice slots each keep one unfinished quiz, so leaving offers two ways out. Exit quiz asks "Leave this quiz?" with Keep going (secondary, focused first), Save and leave (primary, the safe main path), and Discard quiz, stacked full width because three labels don't fit side by side. Discard quiz uses the destructive button (so does Remove in Saved corrections): white with an Error border and Error text, Error Subtle on hover, never filled, so it never reads as the way forward. Discarding returns to the quiz's chapter. Wherever an unfinished quiz holds back a new one (the practice exam box, Grammar practice, Mistakes), the quiet line offers Discard it, a text button that asks first: "Discard this quiz?" names the chapter and quiz kind, since two quizzes can be unfinished, with Keep it or Discard quiz. A discarded quiz is not scored and adds no mistakes.

**Mastery checklist.** Results lists the three mastery conditions with ✓ (Success) or ○ (Secondary) and a hidden "Done"/"Not yet" for screen readers, instead of a paragraph of rules.

**Footer.** Every page except the quiz ends with one quiet line above a 1px Border rule: "Unofficial study app, not affiliated with HRD Korea. Your progress is saved on this device, with optional account sync." with a link to About Kongbu. The app looks like the textbook on purpose, so this line must always be visible to prevent it being mistaken for an official product. The quiz leaves it out to stay distraction-free.

**Chapter list.** Chapters with content have a linked title and a status pill. Chapters without content are quieter: regular-weight secondary title and the words "Coming later" in the status column, so gray is never the only signal.

**File picker.** The native file input stays (for its label, keyboard use, and screen readers), but its button is restyled with `::file-selector-button` to match the secondary button.

**Links.** How a link looks says what it does, so nobody has to read it to know. All in Primary Strong, bold (`src/components/links.module.css`):

- **Go link**: opens another page and stands on its own ("See all mistakes"). No underline, a small arrow after it.
- **Row link**: the last line of a box, or a list row that opens a page. The whole row can be tapped, with the arrow at the right edge. Hover fills it with exam beige.
- **Count link**: opens a set with a number in it ("3 forms"). A Primary Subtle pill, so the number and the word read as one thing.
- **Back link**: returns to where you came from. The arrow leads.
- **Link in a sentence**: the only kind with an underline, 1px and 4px below the letters, because in running text color alone isn't enough. It needs no class.

Something that **starts** a session (a mock test, smart review) is a secondary button, never a link. A **quiet button** puts something off, clears or closes it ("Remind me later"): bold Primary Strong text with no underline and no arrow, because it goes nowhere. Arrows are drawn in CSS, never typed, so screen readers don't read them out.

**Tap areas.** Anything tapped on its own (buttons, number squares, jump links, standalone links like "See all mistakes") is at least 44px tall. Links inside a sentence can stay text height.

**Answer choices.** Full-width white rounded rows with ①, ②, ③, or ④ at the left. Before submission only Selected appears, with pale-blue fill and the word "Selected." After submission, correct and wrong answers use their colors plus "Correct answer" and "Your answer."

**Status labels.** Not Started, Visited, Practiced, and Mastered are rounded pills that always contain the status word. Scores show their sample, such as `8/10`.

**Review labels.** "Draft question · not yet reviewed" and "Reviewed by AI · not teacher-checked" appear as quiet outlined pills for draft and AI-reviewed questions, respectively. Form drills show "Draft form · not yet reviewed" the same way while they are drafts.

**Backup reminder.** Progress lives only in this browser, so when there is real study to lose (a quiz answer, a flashcard or drill review, or an AI reply) and no backup in 7 days, the Dashboard shows a word-bank yellow box under the next-step panel: "Back up your progress" in body-strong, one plain sentence saying exactly what is true ("never" or "10 days ago"), a secondary Download backup button and a "Remind me later" quiet button (it hides the box for 3 days). It is yellow and secondary, not blue and primary, so it never competes with the day's study. Settings shows the same sentence by the same rule, even while the Dashboard's is postponed. After either button, a short gray status line says what happened.

**Confirm steps.** An action that adds to or removes saved progress (restoring a backup, forgetting this device's progress) never happens on the first tap. The first button opens a pale-blue confirm box in place: a bold question, a plain sentence saying exactly what changes (with counts), Cancel as a secondary button, and the action. An action that only adds (restoring a backup) is the primary button. An action that removes (forgetting this device's progress) is the destructive button, and Cancel gets keyboard focus first. A risk such as records that haven't synced yet goes in a word-bank reminder inside the box.

**Update notice.** A pale-blue strip above the navigation, in the page flow (not floating, no shadow), with a 1px Border rule below. "A new version of Kongbu is ready. Your progress is saved." with a primary Reload and a secondary Later. A new version never loads by itself, so a deploy can't interrupt a quiz. The first time the app is saved for offline use, the same strip says "Kongbu now works offline on this device." with OK.

**App icon.** 공 in Surface on a Primary square, in Apple SD Gothic Neo Bold. The favicon and the 192/512px icons have the favicon's rounded corners (6 of 32). The maskable and Apple touch icons are full squares, because the phone cuts its own shape, and the maskable glyph stays inside the middle 80% so a circle crop never clips it. `scripts/make-icons.swift` draws them. The installed app's title bar and splash screen use Surface, to match the white navigation bar.

**This week (Dashboard).** Seven day cells, Monday to Sunday: a studied day shows ✓ in the active style, any other day a "–". Each cell's hidden text says what was studied ("Tue: 3 flashcards, 2 form drills"). Below, the number of study days, then a two-column list of what was studied, each kind with its own count and label (quiz answers, flashcards, form drills, listening answers, AI replies) in Secondary at 14px. Never merge kinds into one number: a flashcard is not a quiz answer. Chapter progress counts only chapters that have content, then, while some are still being written, one quiet line ("51 more coming later."). The box ends with a "See all 60 chapters" row link.

**Practice area.** A chapter ends with one practice area, in this order: two or three study tiles side by side (one column on phones), then the practice exam box. The exam keeps its 2px Reading border, exam-beige fill, and primary button, because it is the chapter's main action; the tiles are smaller and quieter, so nothing competes with it. Each study tile is a white box with a 6px left edge in its section color (Vocabulary for **단어 연습 Word practice**, Grammar for **형태 연습 Form drills**), a heading-sm Korean title with the English tab label, a description only where the title alone doesn't say it (Form drills gives an example), a progress meter, a line only for what the meter can't show ("8 words due today" or "All caught up. Next review tomorrow."), a quiet note that something counts as learned after it is right on 3 different days (shown only while nothing is learned yet, when that question comes up), and a secondary button that names the amount ("Study 10 words"). Say each thing once: the meter's legend carries the counts, so no sentence repeats them. Counts show what you have done, never only what is missing: "0 learned" on day one made a good session look like nothing happened. Only chapters with drills show the Form drills tile; Word practice then takes the full row. When words or forms are due, the Dashboard lists them by chapter in Due for review.

**Grammar practice.** Each grammar box ends with a 1px Border rule, a secondary "Practice this grammar" button, and one quiet line: how many questions the quiz has. It starts the same short concept review that Mistakes offers. An unfinished exam doesn't affect it. While other practice (Study with tutor or a concept review) is unfinished, the button is hidden and the line says so and offers Resume it or Discard it, so there is never a button that only redirects. "Drill the forms" is always there: drills never touch an unfinished quiz.

**Listening.** Original listening practice in the same frame as form drills ([ADR-003](docs/ADR-003-korean-playback.md)). The prompt says in English what to listen for and never shows Korean, so it can't give the script away. Below it, a **Play button**: a filled Primary Strong pill with a play triangle and the word "Play" (then "Play again"); while playing it turns pale blue with a stop square and reads "Stop". It is bigger and louder than the round Listen button because here the sound is the question, not a helper. Speech starts only when pressed, only one clip plays, and moving on or leaving stops it. Beside it sits a small **Speed toggle**, a two-part outlined pill (Slow, Normal) whose chosen half is filled pale blue with Primary Strong text; it is a pair of toggle buttons (`aria-pressed`), not a link. Changing speed stops a clip that is playing, and the choice is remembered on the device like the How it works guides, outside learner data. In a dialogue the man and the woman get two different Korean voices when the device has them, otherwise a lower and higher pitch. Choices are answer-choice rows marked ①–④, with the same Submit answer step as in drills. The script (Korean lines, speaker as "Man:"/"Woman:" in Secondary, then the English in Gloss maroon) stays hidden until you submit your answer. Before answering, a quiet underlined "Read the script instead" opens it for anyone who can't listen; those answers are reported apart ("With the script: 1 of 1 right"), never added to the listening score. Answers given without hearing the sound get their own line too ("Without hearing it: 1 of 1 right"). On a device with no Korean voice, or when the voice fails partway, a line in Secondary under the Play button says so, offers another try or the script, and nothing is answered for you. On the chapter page a third study tile, **듣기 Listening**, has a Primary left edge (listening is neither words nor grammar), the line "6 of 8 right by ear" once you have listened (the latest answer by ear for each item), and a "Start listening" secondary button. A session with wrong answers ends with one primary button, "Repeat 3 missed", in place of "Listen again". **Mixed listening** (`/practice/listening`) is a Practice tab with a single pale-blue start box, like Smart review's: what it plays, how many were missed, and "Start listening".

**Form drills.** Quick conjugation practice in the same quiz frame. The prompt is the dictionary form, a quiet "+", and the ending in Example color, because the ending is the grammar being practiced (like a highlighted example). Four forms follow as answer-choice rows with ①–④. Choosing selects a row, with the quiz's Primary look and the word Selected, and it can be changed; **Submit answer** (primary, off until something is chosen) locks it. Every screen that marks one answer at a time works this way, so a slip never counts. Unlike a practice exam, a drill shows its result as soon as you submit: the right form turns Success with "Correct" or "Correct answer", a wrong choice turns Error with "Your answer", and an exam-beige box shows "Right." or "Not quite.", the right form with its English meaning in Gloss maroon (닦아야 돼요 have to wipe), then the rule, which doesn't repeat the form, with Next (primary). Every wrong form is a mistake learners really make; forms that are also correct are never offered as wrong. On the chapter page, drills appear as the Form drills study tile in the practice area, and each grammar box adds a secondary "Drill the forms" link. Only chapters with drills show them.

**Mistakes** (`/practice/mistakes`). The Practice tabs come first. While a mistake is open or a word or form is due, a pale-blue Primary Subtle box at the top holds the page's one primary button, "Start smart review". It covers every chapter, so filters don't change it. On phones the three filters fold behind a secondary "Filters" button, which counts the ones in use ("Filters (2 on)"). Below the filters, one line counts open and fixed mistakes, a meta line says how a mistake gets fixed, and an Open / Fixed / All switch (the Speed toggle's pill, in three parts) starts on Open. Each concept is one white bordered row: a turning arrow, the Korean name with its gloss, a status pill, and a secondary Practice button. The row opens to its record, study links, and missed questions divided by Border rules; when only one concept is listed it starts open. A question missed several times appears once ("Missed 2 times, last on 29 Dec 2026"). Each question is shown as it was asked, with its choices and no marks, the instruction in regular weight because it repeats from question to question. "Show answer" reveals your answer, the correct one, and the explanation together, so there is always a chance to try again first.

**Smart review.** One short session (up to 15 items) across chapters, in the form-drill frame: questions on concepts with open mistakes, then forms due, then words due, each kind asked together so the keys don't keep changing meaning. Above every item, a pale-blue Primary Subtle line in small text starts with "Why this one:" and gives a fact from saved progress ("you missed this question on 20 Nov 2026."), never praise or a guess. Questions and forms use the drill's answer rows and Submit answer button; words use a white flashcard, Korean first, with Show meaning, then Again and Got it. Missed words and forms come round again; a missed question doesn't. The end counts each kind on its own line and never adds them together. The Dashboard offers it at the foot of the To review box, only when something is waiting.

**Dashboard columns.** Under the next-step panel, two columns on desktop: To review, Due for review and This week on the left (what to do now), Chapter progress, Mock test and Going well on the right (where you stand). Keep them close in height, so neither side is left empty. **To review** is one box for everything missed: up to three weak concepts, each with its score and a Practice button beside it (stacked where the column is narrow), then a 1px Border rule, the Smart review line and its secondary button. **Going well** lists the last exam's concepts that have nothing left to fix, so no concept appears in both boxes; with none, the box is left out.

**Progress over time.** Opened from "This week" on the Dashboard. White boxes (one column on a phone, two from 1024px), each headed by the question it answers in the learner's words ("Are my scores going up?"). With no history a box says what will appear; with one point it states that point and that a trend needs two. It never draws an empty chart or a row of zeros.

**Trend chart.** Columns in Primary, at most 24px wide with 4px rounded tops, on a hairline Border grid; the axis and all text use Secondary or Book Black, never the column color. Every chart has one series, so there is no legend. A line above the plot always spells out one column, value first: the latest, then whichever is pointed at, tapped or reached with the arrow keys (one Tab stop per chart), and that column's slot turns Primary Subtle. A target is a dashed Secondary line with its name and number. Under the axis only labels that fit are shown. "Show as a table" below holds the same numbers.

**My flashcards.** Opened from a line on Learn. White bordered panels like Settings, side by side when there is room: Study (progress meter and one primary button, only once there are cards), then Import flashcards (the format in one sentence, a small exam-beige example, a secondary download of it, and the file picker). Choosing a file opens the pale-blue confirm step with the exact count and Cancel first. Lines that can't be added go in a word-bank yellow box headed "Not added: 2 lines", each with its line number, its text and a plain reason; the list is never shortened, and it stays after adding. Each saved card is one row, Korean bold with the English in Gloss maroon, and a quiet Remove button that asks first. Studying them uses the flashcard screen unchanged.

**Typed answer.** Form drills can also be answered by typing (Chapters 1–20 so far). The Choose / Type switch is the Speed toggle's two-part pill, on the right of the "forms left" line; it is remembered on the device. In Type mode the choices are replaced by one Korean text box shaped like an answer-choice row (white, 1px Outline, 10px radius, 56px tall, Korean at korean-md size) with its own label above, "Type the form in Korean", which is the only instruction, so nothing is said twice. Submit answer (primary) sits beside it on wide screens and below it on phones, and stays off until something is typed. No placeholder, hint or label ever shows the answer. After submitting, the box keeps what was typed and turns Success or Error with a 2px border, like a chosen answer row. The feedback box starts with "Right." (or "Right. … is correct too; this is the usual form:" for a listed alternative), "Not quite." or "Not quite: the letters are right, but the spacing is different.", then "You wrote …" in Error bold when wrong, the right form with its meaning, the rule, and "Study this grammar in the lesson" in Primary Strong.

**Progress meter.** A 12px beige track with a full radius, filled from the left by Learned (Success) and then Practicing (Primary), with a legend of three small dots and counts underneath (learned, practicing, not started). Color never stands alone: the legend states every count, and the track carries an image label for screen readers. Practicing shows progress from the first session, long before anything is learned.

**Session summary.** The end of a flashcard or drill session puts achievement first and what's next second. A heading ("Done for today"), then the number practiced in the score-number size, then the progress meter growing from where the session began to where it ended: the app's one orchestrated animation (700ms, off when reduced motion is requested). Then a list of ✓ wins in Success: right the first time and, when it happens, "Learned today:" with the Korean in a Success Subtle strip, the best news a session can bring. Then the next review day and count in Secondary, with no extra tips, and two buttons: Back to the chapter (primary) and "Study N more" (secondary) when more are waiting. It reports only what happened; it never invents praise or streaks.

**How it works.** The screen speaks for itself, so the guide starts closed behind a quiet **How it works** text button at the right of the top bar, so it takes no room from the question. It drops down over the page as a white box with a 16px radius and a 1px Border rule: a heading-sm title ("How flashcards work"), then up to four numbered steps of a few words each, followed by their keys drawn as key caps (white, 1px Outline, 4px radius, Titillium numbers), and one secondary **Close** button. Key caps are hidden on touch screens (`(pointer: coarse)`), where there is no keyboard. Focus moves to the guide, and back to the button on Close or Escape. In an AI chat, which has no such bar, it opens in the page instead.

**Flashcards.** Studying words uses the quiz's distraction-free frame: exam-beige page, no navigation, a white bar with Exit and the chapter. One card at a time: a large white rounded box with only the Korean word, in the section-title size (no group label, so nothing hints at the answer or distracts from it). "Show meaning" (primary) turns it over: the English appears below a 1px Border rule in Gloss maroon at heading-sm size, because it is a translation, as everywhere in the app. Then two buttons: Again (secondary) and Got it (primary). They say what they do in words, not colors, so Again is never red: missing a word is part of learning, not an error. A switch above the card chooses which side shows first (한국어 or English). Keys (listed in How it works): Space or Enter shows the meaning, 1 is Again, 2 is Got it, at any speed (only taps get the 300 ms double-tap guard). L presses the Listen button whenever the Korean is showing; nothing on the card mentions it.

**Settings order.** What protects every learner comes first, then what is optional: the explainer, backup and restore, sync, clearing a shared computer, About. Boxes sit 24px apart. Sync forms are at most 400px wide. On phones, buttons fill the width of their box. What a box is for and what an action changes are 16px body text; hints and status lines are 14px in Secondary. The same split applies on every page: a passage of two or more sentences that someone has to read (rules, privacy, instructions) is body text, never small gray text. When a step replaces the button that was pressed, keyboard focus moves to the new step, and back again on Cancel.

**Account page.** Only when sync is set up, the top bar ends with one gray link, Sign in, which reads Account once signed in. It stays on phones, where the other links move to the bottom bar. The page is the same sync box as Settings. Create an account opens in place of the sign-in form. Delete account opens the pale-blue confirm step, Cancel first, and says what is deleted and what stays on the device.

**Report a problem.** Under a marked answer (Results, Study with tutor, drills, Listening, Smart review) sits a quiet **Report a problem** button, below Next so it never moves the main action. It opens a small bordered form: a reason list, an optional note, Save report and Cancel. The reason is a list, not radio buttons, because number keys choose answers there. Afterwards the button reads "✓ Problem reported" and opens the same report again. Settings lists reports only when there are some, with **Copy all** and Remove.

**Storage use.** Settings says nothing while there is room. From 70% full the explainer ends with a word-bank yellow strip that starts with a bold "Storage is filling up." (or "Storage is nearly full." from 90%, announced as an alert) and asks for a backup. Yellow, not Error red, because nothing has gone wrong yet.

**Mock test.** A timed test across chapters, in the quiz's distraction-free frame. The setup page is one white box: one-tap pills in the Book tab style (Studied, All chapters, Book 1, Book 2, each with its count; Studied is the starting choice once there is any), a closed "Choose one by one" section with a quiet Clear button and chapter checkboxes in a grid (number in Titillium, then the Korean title with its English gloss), one gray line saying it is practice, not an official exam, and one primary button that names the time and the count ("Start 25-minute test (3 chapters)"). That button sticks to the bottom of the screen, above the phone navigation, so it is never a long scroll away. While a test is unfinished the box shows only that test and a Resume button, never a second Start. In the test, the **Mock timer** sits at the right end of the quiz bar in the number-md level, plain on white. In the last five minutes it turns Error Subtle with Error digits, so the change shows at a glance and not only in the digits; a hidden live message says "Five minutes left." and "One minute left." for screen readers. Nothing is revealed before submitting: answer choices show only Selected, and question squares show only answered or not. Exit offers Save and leave (the clock keeps running) and Discard test, as for a quiz. Results reuse the quiz results layout: score, a line saying it is practice and doesn't change mastery, a By chapter table, then only the concepts that were missed.

**Hover.** Hover colors apply only on devices with a mouse (`@media (hover: hover)`). On a phone, a tap would otherwise leave a button looking highlighted after the finger lifts.

## Do's and Don'ts

- **Do** match the book's section colors exactly for fills and tabs.
- **Don't** use white text on orange, teal, rose, light-blue vocabulary, or yellow. Use Book Black.
- **Do** put English translations under Korean in Gloss maroon.
- **Don't** use bright book cyan (#00AFDD) as text. Use Example (#006E8F).
- **Do** use textbook blue for the main action on each screen.
- **Don't** use section colors to mean correct, wrong, selected, or clickable.
- **Do** use exam beige for mock exams so they feel distinct from lessons.
- **Don't** add shadows, gradients, glass effects, or decorative patterns.
- **Do** pair every status and answer color with a written label.
- **Don't** reveal answer colors before submission. (Form drills count each choice as its own submission, so they show the result at once.)
- **Do** use original explanations, examples, and questions.
- **Don't** reproduce textbook photos, illustrations, characters, logos, page scans, or exam questions.

## AI tutor

AI grammar and role-play extend the chapter lesson. During a session it reads as a chat, so who is speaking is clear from position, not labels. Tutor messages sit on the left in white bubbles with a 1px Border rule and a 16px radius (4px at the top-left corner, pointing to the speaker), Korean in korean-md (18px, regular weight, like every Korean passage: bold Hangul fills in the small spaces inside each syllable and tires the eye over a sentence), any English underneath in Gloss maroon as everywhere in the app; in role-play a small Secondary label above names the tutor's role (부동산 직원). Learner messages sit on the right in Primary Subtle bubbles (4px at the top-right corner), at most 85% wide. A correction belongs to the learner's own message, so it hangs under that bubble in a word-bank yellow strip: "Better:" then the corrected Korean in bold, then a one-line reason in Secondary. Corrections are suggestions, not scored quiz results, so never Error red. While the tutor is answering, a tutor bubble shows three Secondary dots (still when reduced motion is requested) and screen readers hear "The tutor is answering". The composer is one white rounded bar: a Korean text box that grows to four lines and a primary Send button; Enter sends, Shift+Enter adds a line, and Enter never sends while a Korean syllable is still being composed. A slim row above the chat shows the mode and eight progress pips (Primary when used) with "N of 8 replies". The keys are explained once in How it works, not under the box. The setup screen keeps the neutral panel; the intro and privacy notes appear only there. In role-play the setup adds a **Scenario** list (the chapter's ready-made scenarios, then “Write my own”); the chosen scenario's situation sits under it in a word-bank yellow strip, linked to the list as its description, and it fills the role, goal and grammar focus fields, which stay editable. Choosing never sends anything. Setup names both roles and discloses the chapter and conversation sent to Google Gemini before Start. One send action is enabled at a time, with waiting, offline, retry, empty, and completed states. After eight learner replies, replace the composer with a word-bank summary counting actual recorded corrections. Existing practice exams remain the chapter’s first action.

**Hearing the tutor.** The usual Listen button sits at the end of the first line of each tutor reply and each "Better:" sentence. It reads only the Korean and never starts by itself. Its name says which one ("Listen: tutor reply 2"), not the whole text.

**Links to the tutor.** "Practice with the AI tutor" is a go link, never a button: last in each grammar box's practice row, and last beside a grammar concept with open mistakes. It always says "AI", so it isn't confused with Study with tutor, and opens the setup with that grammar chosen, not a running session.

Each correction, under its message and in the summary, offers a secondary **Save for practice**. Once saved, the button becomes plain Success text, "✓ Saved for practice", beside a link to the list. It stays focusable, so keyboard focus is never lost.

**Saved corrections** (`/practice/corrections`). A normal page, linked from AI practice and Mistakes only when something is saved, so the Practice tabs stay short. Each correction is a white content box: the outlined review pill "AI suggestion · not teacher-checked" (plus a second pill, "Edited by you"), "You wrote" with the original Korean in korean-md, then a text box and one secondary button, "Show the suggestion", or "Compare with the suggestion" once something is typed. Before that, nothing gives the repair away, including the explanation and the pattern name. Comparing shows the learner's try, labelled "not marked", above the suggestion in the same word-bank yellow strip as the chat. Never use Success or Error here: nobody has checked the answer. An edited version shows first, with "The AI suggested" beneath it. The foot of the box says where it came from and holds Remove, a destructive button that asks first. There is no primary button until Edit opens, because no card matters more than another.

The hosted personal tutor shows a password field for a private tutor code, using the existing labeled-input tokens. Keep the code only in the current tab, separate from learner-data backups, and make it editable for retry. This is a personal access gate, without accounts or public registration. Disclose Cloudflare as the hosted backend and Google Gemini as the AI provider.
