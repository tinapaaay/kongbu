import { describe, expect, it } from 'vitest'
import {
  chapters,
  concepts,
  getChapterByNumber,
  getConcept,
  getLesson,
  hasContent,
  getQuestionsForChapter,
  drills,
  listening,
  roleplays,
  lessons,
  questions,
  type Question,
} from './allContent'
import { validateContent, type ContentBundle } from './validate'

/** A chapter with no content yet, for "nothing here" checks. Found, not hard-coded, so adding chapters never breaks these tests. */
const EMPTY = chapters.find((c) => c.contentStatus === 'planned')!

const real: ContentBundle = { chapters, concepts, questions, lessons, drills, roleplays, listening }

/** A deep copy, so a test can break one thing without touching the real content. */
function copy(): ContentBundle {
  return structuredClone(real)
}

function firstQuestion(bundle: ContentBundle): Question {
  return bundle.questions[0]
}

describe('real content', () => {
  it('passes every validation rule', () => {
    expect(validateContent(real)).toEqual([])
  })

  it('has all 60 chapters across both books', () => {
    expect(chapters).toHaveLength(60)
    expect(chapters.filter((c) => c.textbookRef.volume === 1)).toHaveLength(30)
    expect(getChapterByNumber(11)?.titleKo).toBe('집안일')
    expect(getChapterByNumber(60)?.titleEn).toBe('Employment Insurance')
  })

  it('makes a chapter available exactly when it has a content folder', () => {
    const available = chapters.filter((c) => c.contentStatus === 'available')
    expect(available.map((c) => c.number)).toEqual(expect.arrayContaining([1, 11, 12]))
    for (const chapter of chapters) expect(hasContent(chapter.id), chapter.id).toBe(chapter.contentStatus === 'available')
    for (const chapter of available) expect(getLesson(chapter.id), `${chapter.id} lesson`).toBeDefined()
  })

  for (const chapterId of chapters.filter((c) => c.contentStatus === 'available').map((c) => c.id)) {
    it(`has at least 20 ${chapterId} questions, so a 10-question quiz can vary`, () => {
      expect(getQuestionsForChapter(chapterId).length).toBeGreaterThanOrEqual(20)
    })

    it(`tests every ${chapterId} concept at least twice, so a mistake can be fixed by a different question`, () => {
      const questionsFor = getQuestionsForChapter(chapterId)
      for (const concept of concepts.filter((c) => c.chapterId === chapterId)) {
        expect(questionsFor.filter((q) => q.conceptId === concept.id).length, `${concept.id} needs two questions`).toBeGreaterThanOrEqual(2)
      }
    })
  }

  it('spreads correct answers across all four positions', () => {
    const counts = { a: 0, b: 0, c: 0, d: 0 }
    for (const question of questions) counts[question.correctChoiceId]++
    for (const count of Object.values(counts)) expect(count).toBeGreaterThanOrEqual(questions.length / 6)
  })

  it('marks every question as original and keeps unreviewed ones as drafts', () => {
    for (const question of questions) {
      expect(question.source).toBe('original')
      expect(['draft', 'ai-reviewed', 'approved']).toContain(question.reviewStatus)
    }
  })

  it('filters questions by chapter without mixing in others', () => {
    expect(getQuestionsForChapter(EMPTY.id)).toEqual([])
    expect(getQuestionsForChapter('ch11').every((q) => q.chapterId === 'ch11')).toBe(true)
  })

  it('finds concepts by id', () => {
    expect(getConcept('grammar.eul-geyo')?.label).toBe('-(으)ㄹ게요')
    expect(getConcept('grammar.not-real')).toBeUndefined()
  })
})

describe('validation catches broken content', () => {
  it('rejects a question with three choices', () => {
    const bundle = copy()
    firstQuestion(bundle).choices.pop()
    expect(validateContent(bundle).join('\n')).toMatch(/exactly four choices/)
  })

  it('rejects an answer key that is not a choice', () => {
    const bundle = copy()
    const question = firstQuestion(bundle)
    question.choices[3] = { ...question.choices[3], id: 'a' }
    expect(validateContent(bundle).join('\n')).toMatch(/choice ids a, b, c, d once each/)
  })

  it('rejects two identical choices', () => {
    const bundle = copy()
    const question = firstQuestion(bundle)
    question.choices[1].text = question.choices[0].text
    expect(validateContent(bundle).join('\n')).toMatch(/two identical choices/)
  })

  it('rejects explanations that mention ①–④', () => {
    const bundle = copy()
    firstQuestion(bundle).explanation = 'The answer is ③ because a broom is used for cleaning.'
    expect(validateContent(bundle).join('\n')).toMatch(/mentions ①–④/)
  })

  it('rejects unknown concepts', () => {
    const bundle = copy()
    firstQuestion(bundle).conceptId = 'grammar.not-real'
    expect(validateContent(bundle).join('\n')).toMatch(/unknown concept "grammar.not-real"/)
  })

  it('rejects a concept with no questions, because its chapter could never be mastered', () => {
    const bundle = copy()
    bundle.questions = bundle.questions.filter((q) => q.conceptId !== 'grammar.s-irregular')
    expect(validateContent(bundle).join('\n')).toMatch(/concept "grammar.s-irregular" has no questions/)
  })

  it('rejects duplicate question ids', () => {
    const bundle = copy()
    bundle.questions[1].id = bundle.questions[0].id
    expect(validateContent(bundle).join('\n')).toMatch(/duplicate question id/)
  })

  it('rejects questions for chapters that are not available', () => {
    const bundle = copy()
    const question = firstQuestion(bundle)
    question.chapterId = EMPTY.id
    question.id = `${EMPTY.id}-q001`
    expect(validateContent(bundle).join('\n')).toMatch(new RegExp(`chapter ${EMPTY.number}, which is not available`))
  })

  it('rejects an available chapter with too few questions', () => {
    const bundle = copy()
    bundle.questions = bundle.questions.slice(0, 5)
    expect(validateContent(bundle).join('\n')).toMatch(/only 5 questions/)
  })

  it('rejects a missing chapter', () => {
    const bundle = copy()
    bundle.chapters.splice(10, 1)
    expect(validateContent(bundle).join('\n')).toMatch(/expected 60 chapters/)
  })

  it('gives every chapter with a lesson an AI role-play on its own grammar', () => {
    const bundle = copy()
    bundle.roleplays = bundle.roleplays!.filter((r) => r.chapterId !== 'ch18')
    bundle.roleplays[0] = { ...bundle.roleplays[0], focus: '-지만' }
    const errors = validateContent(bundle)
    expect(errors).toContain('chapter ch18 has a lesson but no AI role-play preset')
    expect(errors).toContain(`role-play "${bundle.roleplays[0].id}" focus "-지만" is not one of this chapter's grammar patterns`)
  })

  it('rejects a drill whose answer is also listed as a wrong form', () => {
    const bundle = copy()
    const drill = bundle.drills![0]
    drill.wrong[0] = drill.answer
    expect(validateContent(bundle)).toContain(`drill "${drill.id}" has two identical forms`)
  })

  it('rejects typed forms that are untidy, not Hangul, repeated, or also listed as wrong', () => {
    const bundle = structuredClone(real)
    const drill = bundle.drills!.find((d) => d.typed)!
    drill.typed = { also: [`${drill.answer} `, 'abc', drill.answer, drill.wrong[0]] }
    const errors = validateContent(bundle)
    const where = `drill "${drill.id}"`
    expect(errors).toContain(`${where} lists the same typed form twice`)
    expect(errors).toContain(`${where} typed form "${drill.answer} " has extra spaces or isn't NFC`)
    expect(errors).toContain(`${where} typed form "abc" must be Hangul syllables and spaces only`)
    expect(errors).toContain(`${where} accepts "${drill.wrong[0]}" but also lists it as wrong`)
  })

  it('rejects a drill on a vocabulary concept, and a grammar point with too few drills', () => {
    const bundle = copy()
    bundle.drills = bundle.drills!.slice(0, 1).map((d) => ({ ...d, conceptId: 'vocabulary.laundry' }))
    const errors = validateContent(bundle)
    expect(errors).toContain(`drill "${bundle.drills[0].id}" must practice a grammar concept, not "vocabulary.laundry"`)
    expect(errors).toContain('concept "vocabulary.laundry" has only 1 drills (needs 8)')
  })

  it('checks listening items: real concept, four different choices, and a prompt that never shows Korean', () => {
    const bundle = copy()
    const item = bundle.listening![0]
    item.choices[1].text = item.choices[0].text
    item.promptEn = `Listen. What is ${item.script[0].ko.slice(0, 2)}?`
    item.conceptId = 'grammar.not-real'
    const errors = validateContent(bundle).join('\n')
    expect(errors).toMatch(new RegExp(`listening item "${item.id}" has two identical choices`))
    expect(errors).toMatch(/prompt contains Korean/)
    expect(errors).toMatch(/unknown concept "grammar.not-real"/)
  })

  it('gives every chapter with a lesson eight listening items', () => {
    for (const { chapterId } of lessons) {
      expect(listening.filter((l) => l.chapterId === chapterId), chapterId).toHaveLength(8)
    }
  })

  it('records where every listening item’s sound comes from, and starts them as original drafts or better', () => {
    expect(listening.length).toBeGreaterThan(0)
    for (const item of listening) {
      expect(item.audio.source).toBe('device-speech')
      expect(item.audio.licence).toMatch(/No recording/)
      expect(item.source).toBe('original')
    }
  })

  it('rejects a highlight that is not in its example sentence', () => {
    const bundle = copy()
    bundle.lessons[0].grammar[0].examples[0].highlight = '없는 말'
    expect(validateContent(bundle).join('\n')).toMatch(/highlight "없는 말"/)
  })
})

describe('on-demand chapter content', () => {
  it('downloads a chapter once and reuses it', async () => {
    const { loadChapterContent, hasContent } = await import('./index')
    expect(hasContent('ch11')).toBe(true)
    const first = loadChapterContent('ch11')
    expect(loadChapterContent('ch11')).toBe(first)
    const content = await first
    expect(content.lesson?.chapterId).toBe('ch11')
    expect(content.questions).toEqual(getQuestionsForChapter('ch11'))
  })

  it('gives chapters without content an empty result, with nothing to download', async () => {
    const { loadChapterContent, hasContent } = await import('./index')
    expect(hasContent(EMPTY.id)).toBe(false)
    expect(await loadChapterContent(EMPTY.id)).toEqual({ questions: [] })
  })
})
