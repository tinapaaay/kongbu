import type { z } from 'zod'
import {
  chapterSchema,
  conceptSchema,
  drillSchema,
  lessonSchema,
  listeningItemSchema,
  questionSchema,
  roleplayPresetSchema,
  type Chapter,
  type Concept,
  type Drill,
  type Lesson,
  type ListeningItem,
  type Question,
  type RoleplayPreset,
} from './schemas'

export interface ContentBundle {
  chapters: Chapter[]
  concepts: Concept[]
  questions: Question[]
  lessons: Lesson[]
  /** Form drills. Optional: most chapters don't have them yet. */
  drills?: Drill[]
  /** Ready-made AI role-plays. When given, every chapter with a lesson must have at least one. */
  roleplays?: RoleplayPreset[]
  /** Listening practice. Optional: only some chapters have it. */
  listening?: ListeningItem[]
}

/** A grammar point with drills needs at least this many, so a session isn't the same three forms. */
export const MIN_DRILLS_PER_CONCEPT = 8

/** Every available chapter needs at least this many questions to build a 10-question quiz. */
export const MIN_QUESTIONS_PER_AVAILABLE_CHAPTER = 10

const CIRCLED_NUMBERS = /[①②③④]/

/**
 * Checks all content together. Returns a list of readable problems; an empty list means valid.
 * Schemas check each item's shape. This function also checks how items relate:
 * references point to real things, ids are unique, and answer keys make sense.
 */
export function validateContent({ chapters, concepts, questions, lessons, drills = [], roleplays, listening = [] }: ContentBundle): string[] {
  const errors: string[] = []

  // 1. Shape of each item.
  checkShapes(errors, 'chapter', chapters, chapterSchema, (c) => c.id)
  checkShapes(errors, 'concept', concepts, conceptSchema, (c) => c.id)
  checkShapes(errors, 'question', questions, questionSchema, (q) => q.id)
  checkShapes(errors, 'lesson', lessons, lessonSchema, (l) => l.chapterId)
  checkShapes(errors, 'drill', drills, drillSchema, (d) => d.id)
  checkShapes(errors, 'role-play', roleplays ?? [], roleplayPresetSchema, (r) => r.id)
  checkShapes(errors, 'listening item', listening, listeningItemSchema, (l) => l.id)

  // 2. Chapters: exactly 1–60 in order, ids match numbers, books match numbers.
  chapters.forEach((chapter, index) => {
    const expected = index + 1
    if (chapter.number !== expected) errors.push(`chapter at position ${expected} has number ${chapter.number}`)
    if (chapter.id !== `ch${chapter.number}`) errors.push(`chapter ${chapter.number} has id "${chapter.id}"`)
    const volume = chapter.number <= 30 ? 1 : 2
    if (chapter.textbookRef.volume !== volume) errors.push(`chapter ${chapter.number} should be in book ${volume}`)
  })
  if (chapters.length !== 60) errors.push(`expected 60 chapters, found ${chapters.length}`)

  const chapterById = new Map(chapters.map((c) => [c.id, c]))
  const conceptById = new Map(concepts.map((c) => [c.id, c]))

  // 3. Concepts.
  findDuplicates(concepts.map((c) => c.id)).forEach((id) => errors.push(`duplicate concept id "${id}"`))
  for (const concept of concepts) {
    if (!chapterById.has(concept.chapterId)) errors.push(`concept "${concept.id}" uses unknown chapter "${concept.chapterId}"`)
    if (!concept.id.startsWith(`${concept.kind}.`)) errors.push(`concept "${concept.id}" id does not match kind "${concept.kind}"`)
    for (const prerequisite of concept.prerequisiteIds) {
      if (!conceptById.has(prerequisite)) errors.push(`concept "${concept.id}" has unknown prerequisite "${prerequisite}"`)
    }
  }

  // 4. Questions.
  findDuplicates(questions.map((q) => q.id)).forEach((id) => errors.push(`duplicate question id "${id}"`))
  for (const question of questions) {
    const where = `question "${question.id}"`
    const chapter = chapterById.get(question.chapterId)
    if (!chapter) errors.push(`${where} uses unknown chapter "${question.chapterId}"`)
    else if (chapter.contentStatus !== 'available') errors.push(`${where} belongs to chapter ${chapter.number}, which is not available`)
    if (!question.id.startsWith(`${question.chapterId}-`)) errors.push(`${where} id does not start with "${question.chapterId}-"`)

    const concept = conceptById.get(question.conceptId)
    if (!concept) errors.push(`${where} uses unknown concept "${question.conceptId}"`)
    else if (concept.chapterId !== question.chapterId) errors.push(`${where} uses concept "${concept.id}" from another chapter`)

    const choiceIds = question.choices.map((c) => c.id).sort().join('')
    if (choiceIds !== 'abcd') errors.push(`${where} must use choice ids a, b, c, d once each`)
    const texts = question.choices.map((c) => c.text.trim())
    if (new Set(texts).size !== texts.length) errors.push(`${where} has two identical choices`)
    if (texts.some((t) => t === '')) errors.push(`${where} has an empty choice`)
    if (!question.choices.some((c) => c.id === question.correctChoiceId)) {
      errors.push(`${where} answer "${question.correctChoiceId}" is not one of its choices`)
    }
    if (CIRCLED_NUMBERS.test(question.explanation)) {
      errors.push(`${where} explanation mentions ①–④, which breaks when choices are shuffled`)
    }
  }

  // Every concept must be tested, because mastery requires a right answer in each one.
  const tested = new Set(questions.map((q) => q.conceptId))
  for (const concept of concepts) {
    const chapter = chapterById.get(concept.chapterId)
    if (chapter?.contentStatus === 'available' && !tested.has(concept.id)) {
      errors.push(`concept "${concept.id}" has no questions, so its chapter could never be mastered`)
    }
  }

  // 5. Lessons.
  const lessonChapters = new Set(lessons.map((l) => l.chapterId))
  for (const lesson of lessons) {
    const where = `lesson for "${lesson.chapterId}"`
    if (!chapterById.has(lesson.chapterId)) errors.push(`${where} uses an unknown chapter`)
    const conceptIds = [
      ...lesson.vocabulary.map((v) => v.conceptId),
      ...lesson.grammar.map((g) => g.conceptId),
      lesson.culture.conceptId,
    ]
    for (const id of conceptIds) {
      if (!conceptById.has(id)) errors.push(`${where} uses unknown concept "${id}"`)
    }
    for (const point of lesson.grammar) {
      for (const example of point.examples) {
        if (example.highlight && !example.ko.includes(example.highlight)) {
          errors.push(`${where}: highlight "${example.highlight}" is not in "${example.ko}"`)
        }
      }
    }
  }

  // 5b. Form drills.
  findDuplicates(drills.map((d) => d.id)).forEach((id) => errors.push(`duplicate drill id "${id}"`))
  for (const drill of drills) {
    const where = `drill "${drill.id}"`
    if (!drill.id.startsWith(`${drill.chapterId}-`)) errors.push(`${where} id does not start with "${drill.chapterId}-"`)
    const concept = conceptById.get(drill.conceptId)
    if (!concept) errors.push(`${where} uses unknown concept "${drill.conceptId}"`)
    else {
      if (concept.kind !== 'grammar') errors.push(`${where} must practice a grammar concept, not "${concept.id}"`)
      if (concept.chapterId !== drill.chapterId) errors.push(`${where} uses concept "${concept.id}" from another chapter`)
    }
    const forms = [drill.answer, ...drill.wrong].map((f) => f.trim())
    if (new Set(forms).size !== forms.length) errors.push(`${where} has two identical forms`)
    if (CIRCLED_NUMBERS.test(drill.explanation)) errors.push(`${where} explanation mentions ①–④`)
    if (drill.typed) {
      const right = [drill.answer, ...drill.typed.also]
      if (new Set(right).size !== right.length) errors.push(`${where} lists the same typed form twice`)
      for (const form of right) {
        // Typed answers are compared exactly after tidying, so the forms themselves must already be tidy.
        if (form !== form.normalize('NFC').trim().replace(/\s+/g, ' ')) errors.push(`${where} typed form "${form}" has extra spaces or isn't NFC`)
        if (!/^[가-힣 ]+\??$/.test(form)) errors.push(`${where} typed form "${form}" must be Hangul syllables and spaces only`)
        if (drill.wrong.includes(form)) errors.push(`${where} accepts "${form}" but also lists it as wrong`)
      }
    }
  }
  const drillsPerConcept = new Map<string, number>()
  for (const drill of drills) drillsPerConcept.set(drill.conceptId, (drillsPerConcept.get(drill.conceptId) ?? 0) + 1)
  for (const [conceptId, count] of drillsPerConcept) {
    if (count < MIN_DRILLS_PER_CONCEPT) errors.push(`concept "${conceptId}" has only ${count} drills (needs ${MIN_DRILLS_PER_CONCEPT})`)
  }

  // 5c. AI role-play presets: in their own chapter, focused on that chapter's own grammar.
  if (roleplays) {
    findDuplicates(roleplays.map((r) => r.id)).forEach((id) => errors.push(`duplicate role-play id "${id}"`))
    for (const preset of roleplays) {
      const where = `role-play "${preset.id}"`
      if (!preset.id.startsWith(`${preset.chapterId}-`)) errors.push(`${where} id does not start with "${preset.chapterId}-"`)
      const lesson = lessons.find((l) => l.chapterId === preset.chapterId)
      if (!lesson) errors.push(`${where} belongs to a chapter without a lesson`)
      else if (!lesson.grammar.some((g) => g.pattern === preset.focus)) {
        errors.push(`${where} focus "${preset.focus}" is not one of this chapter's grammar patterns`)
      }
    }
    for (const lesson of lessons) {
      if (!roleplays.some((r) => r.chapterId === lesson.chapterId)) {
        errors.push(`chapter ${lesson.chapterId} has a lesson but no AI role-play preset`)
      }
    }
  }

  // 5d. Listening items: same rules as questions, and the prompt must not give away the script.
  findDuplicates(listening.map((l) => l.id)).forEach((id) => errors.push(`duplicate listening id "${id}"`))
  for (const item of listening) {
    const where = `listening item "${item.id}"`
    if (!item.id.startsWith(`${item.chapterId}-`)) errors.push(`${where} id does not start with "${item.chapterId}-"`)
    const concept = conceptById.get(item.conceptId)
    if (!concept) errors.push(`${where} uses unknown concept "${item.conceptId}"`)
    else if (concept.chapterId !== item.chapterId) errors.push(`${where} uses concept "${concept.id}" from another chapter`)
    const choiceIds = item.choices.map((c) => c.id).sort().join('')
    if (choiceIds !== 'abcd') errors.push(`${where} must use choice ids a, b, c, d once each`)
    const texts = item.choices.map((c) => c.text.trim())
    if (new Set(texts).size !== texts.length) errors.push(`${where} has two identical choices`)
    if (/[가-힣]/.test(item.promptEn)) errors.push(`${where} prompt contains Korean, which could give the script away`)
    if (CIRCLED_NUMBERS.test(item.explanation)) errors.push(`${where} explanation mentions ①–④`)
  }

  // 6. Available chapters must be complete; planned chapters must be empty.
  for (const chapter of chapters) {
    const count = questions.filter((q) => q.chapterId === chapter.id).length
    if (chapter.contentStatus === 'available') {
      if (!lessonChapters.has(chapter.id)) errors.push(`chapter ${chapter.number} is available but has no lesson`)
      if (count < MIN_QUESTIONS_PER_AVAILABLE_CHAPTER) {
        errors.push(`chapter ${chapter.number} is available but has only ${count} questions`)
      }
    }
  }

  return errors
}

function checkShapes<T>(
  errors: string[],
  label: string,
  items: T[],
  schema: z.ZodType,
  idOf: (item: T) => string,
) {
  for (const item of items) {
    const result = schema.safeParse(item)
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${label} "${idOf(item)}" ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      }
    }
  }
}

function findDuplicates(values: string[]): string[] {
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value)
    seen.add(value)
  }
  return [...duplicates]
}
