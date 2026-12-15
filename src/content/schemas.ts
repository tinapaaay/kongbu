import { z } from 'zod'

/*
  Content schemas: the rules every piece of study material must follow.
  Each schema does two jobs:
  1. At test time, it checks the real content and rejects anything malformed.
  2. `z.infer` turns it into a TypeScript type, so the code and the rules can't drift apart.
*/

/** "ch11" style id. The number must match the chapter's `number`. */
export const chapterIdSchema = z.string().regex(/^ch([1-9]|[1-5]\d|60)$/, 'Chapter ids look like "ch11" (1–60)')
export type ChapterId = `ch${number}`

/** Where something came from in the textbook. Volume 1 is chapters 1–30, volume 2 is 31–60. */
export const textbookRefSchema = z.object({
  volume: z.union([z.literal(1), z.literal(2)]),
  page: z.number().int().positive(),
})
export type TextbookRef = z.infer<typeof textbookRefSchema>

export const chapterSchema = z.object({
  id: chapterIdSchema,
  number: z.number().int().min(1).max(60),
  titleKo: z.string().min(1),
  titleEn: z.string().min(1),
  /** "available" means the chapter has lesson content and questions in the app. */
  contentStatus: z.enum(['planned', 'available']),
  textbookRef: textbookRefSchema,
  /** "verified" means the titles were checked against the textbook's contents page. */
  verification: z.enum(['unverified', 'verified']),
})
export type Chapter = z.infer<typeof chapterSchema>

export const conceptSchema = z.object({
  /** Readable, stable id such as "grammar.a-eo-ya-doeda". */
  id: z.string().regex(/^(grammar|vocabulary|culture)\.[a-z0-9-]+$/),
  kind: z.enum(['grammar', 'vocabulary', 'culture']),
  label: z.string().min(1),
  labelEn: z.string().min(1),
  chapterId: chapterIdSchema,
  textbookRef: textbookRefSchema,
  prerequisiteIds: z.array(z.string()),
})
export type Concept = z.infer<typeof conceptSchema>

/** Choice ids are identities, not positions. The app may shuffle choices. */
export const choiceIdSchema = z.enum(['a', 'b', 'c', 'd'])
export type ChoiceId = z.infer<typeof choiceIdSchema>

export const choiceSchema = z.object({
  id: choiceIdSchema,
  text: z.string().min(1),
})
export type Choice = z.infer<typeof choiceSchema>

export const questionFormatSchema = z.enum([
  'vocabulary',
  'sentence-completion',
  'grammar',
  'dialogue-completion',
  'reading',
])
export type QuestionFormat = z.infer<typeof questionFormatSchema>

export const questionSchema = z.object({
  id: z.string().regex(/^ch\d+-q\d{3}$/, 'Question ids look like "ch11-q001"'),
  chapterId: chapterIdSchema,
  /** The one concept to blame when this question is missed. */
  conceptId: z.string(),
  format: questionFormatSchema,
  difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  /** The instruction, e.g. "빈칸에 들어갈 가장 알맞은 것을 고르십시오." */
  prompt: z.string().min(1),
  /** Optional sentence, dialogue, or passage shown in a box under the prompt. */
  context: z
    .object({
      kind: z.enum(['sentence', 'dialogue', 'passage']),
      text: z.string().min(1),
    })
    .optional(),
  choices: z.array(choiceSchema).length(4, 'Every question needs exactly four choices'),
  correctChoiceId: choiceIdSchema,
  /** Shown after submitting. Must not mention ①–④, because choices may be shuffled. */
  explanation: z.string().min(20),
  source: z.literal('original'),
  reviewStatus: z.enum(['draft', 'ai-reviewed', 'approved']),
})
export type Question = z.infer<typeof questionSchema>

/* ---------- Lesson content (what the chapter page shows) ---------- */

export const vocabularyItemSchema = z.object({
  ko: z.string().min(1),
  en: z.string().min(1),
})

export const vocabularyGroupSchema = z.object({
  titleKo: z.string().min(1),
  titleEn: z.string().min(1),
  conceptId: z.string(),
  textbookRef: textbookRefSchema,
  items: z.array(vocabularyItemSchema).min(1),
})

export const exampleSchema = z.object({
  ko: z.string().min(1),
  en: z.string().min(1),
  /** The part of `ko` to highlight as the target grammar. Must appear in `ko`. */
  highlight: z.string().optional(),
})

export const grammarPointSchema = z.object({
  conceptId: z.string(),
  pattern: z.string().min(1),
  meaningEn: z.string().min(1),
  explanationEn: z.string().min(1),
  /** Conjugation rules, shown as a table. */
  rules: z.array(z.object({ when: z.string(), form: z.string(), example: z.string() })).min(1),
  examples: z.array(exampleSchema).min(1),
  notes: z.array(z.string()),
  textbookRef: textbookRefSchema,
})

export const lessonSchema = z.object({
  chapterId: chapterIdSchema,
  objectives: z.array(z.object({ ko: z.string(), en: z.string() })).min(1),
  vocabulary: z.array(vocabularyGroupSchema).min(1),
  grammar: z.array(grammarPointSchema).min(1),
  culture: z.object({
    conceptId: z.string(),
    titleKo: z.string(),
    titleEn: z.string(),
    paragraphs: z.array(z.string()).min(1),
    textbookRef: textbookRefSchema,
  }),
})
export type VocabularyGroup = z.infer<typeof vocabularyGroupSchema>
export type GrammarPoint = z.infer<typeof grammarPointSchema>
export type Lesson = z.infer<typeof lessonSchema>

/* ---------- Form drills (quick conjugation practice for one grammar point) ---------- */

export const drillSchema = z.object({
  id: z.string().regex(/^ch\d+-d\d{3}$/, 'Drill ids look like "ch11-d001"'),
  chapterId: chapterIdSchema,
  /** The grammar concept this drill practices. */
  conceptId: z.string(),
  /** The word to change, in dictionary form, e.g. "닦다". */
  base: z.string().min(1),
  /** The ending to add, as the lesson writes it, e.g. "-아야/어야 되다". */
  ending: z.string().min(1),
  /** The correct form, e.g. "닦아야 돼요". */
  answer: z.string().min(1),
  /** What the correct form means in English, e.g. "have to wipe". Shown after answering. */
  meaning: z.string().min(1),
  /** Three wrong forms, each a mistake learners really make. Shown in a shuffled order with the answer. */
  wrong: z.array(z.string().min(1)).length(3, 'Every drill needs exactly three wrong forms'),
  /** Shown right after answering: the rule in one or two sentences. */
  explanation: z.string().min(10),
  /**
   * Present only on drills that can be answered by typing (issue #23). `also` lists every other spelling that is
   * also right, such as the full 닦아야 되어요 beside 닦아야 돼요. An empty list is a decision too: only the answer
   * counts. Nothing is guessed, so a drill is typeable only once someone has thought about its alternatives.
   */
  typed: z.object({ also: z.array(z.string().min(1)) }).optional(),
  source: z.literal('original'),
  reviewStatus: z.enum(['draft', 'ai-reviewed', 'approved']),
})
export type Drill = z.infer<typeof drillSchema>

/* ---------- Listening practice (hear original Korean, then answer) ---------- */

/** One spoken line. A speaker is only given for dialogues, so the device can tell two voices apart. */
export const listeningLineSchema = z.object({
  speaker: z.enum(['man', 'woman']).optional(),
  ko: z.string().min(1),
})
export type ListeningLine = z.infer<typeof listeningLineSchema>

export const listeningItemSchema = z.object({
  id: z.string().regex(/^ch\d+-l\d{3}$/, 'Listening ids look like "ch16-l001"'),
  chapterId: chapterIdSchema,
  /** The one concept this item practises. */
  conceptId: z.string(),
  /** What to listen for, shown before playing. Never contains the script or the answer. */
  promptEn: z.string().min(5).max(160),
  /** The original script, read aloud. Hidden until you answer or choose to read it. */
  script: z.array(listeningLineSchema).min(1).max(6),
  /** The script in English, shown with it after answering. */
  scriptEn: z.string().min(3),
  choices: z.array(choiceSchema).length(4, 'A listening item needs exactly four choices'),
  correctChoiceId: choiceIdSchema,
  explanation: z.string().min(10),
  /** Where the sound comes from, and its licence. */
  audio: z.object({ source: z.literal('device-speech'), licence: z.string().min(10) }),
  source: z.literal('original'),
  reviewStatus: z.enum(['draft', 'ai-reviewed', 'approved']),
})
export type ListeningItem = z.infer<typeof listeningItemSchema>

/** One chapter's study material, loaded on demand. Chapters without content have no lesson and no questions. */
/**
 * A ready-made AI role-play for one chapter. Choosing it fills the tutor's existing settings
 * (role, goal, grammar focus); it is never saved itself, so its id only needs to be unique and stable.
 */
export const roleplayPresetSchema = z.object({
  id: z.string().regex(/^ch\d+-r\d{2}$/, 'Role-play ids look like "ch18-r01"'),
  chapterId: chapterIdSchema,
  /** A short name for the list, in English. */
  titleEn: z.string().min(3).max(60),
  /** The situation, shown before Start so you know what you are agreeing to practice. */
  situationEn: z.string().min(20).max(300),
  /** Same limits as the tutor's settings, so a preset always fits. */
  agentRole: z.string().min(1).max(200),
  learnerGoal: z.string().min(1).max(300),
  /** One of this chapter's grammar patterns, exactly as the lesson writes it. */
  focus: z.string().min(1).max(120),
})
export type RoleplayPreset = z.infer<typeof roleplayPresetSchema>

export interface ChapterContent {
  lesson?: Lesson
  questions: Question[]
  /** Form drills, for chapters that have them. */
  drills?: Drill[]
  /** Ready-made AI role-plays. Every chapter with a lesson needs at least one. */
  roleplays?: RoleplayPreset[]
  /** Listening practice, for chapters that have it. */
  listening?: ListeningItem[]
}
