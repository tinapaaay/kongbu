import { describe, expect, it } from 'vitest'
import { chapters, concepts, getChapter, getQuestionsForChapter, type Chapter, type Question } from './allContent'
import { selectReviewChapters, reviewSheetCsv, reviewSheetFileName, reviewSheetHtml, TEACHER_CHECKS, type ReviewSheetInput } from './reviewSheet'

const chapter = getChapter('ch11') as Chapter
const questions = getQuestionsForChapter('ch11')
const input: ReviewSheetInput = { chapter, questions, concepts, generatedOn: '2026-11-24' }

/** Splits CSV text into rows of fields, following the quoting rules the exporter uses. */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [[]]
  let field = ''
  let quoted = false
  const endField = () => {
    rows.at(-1)!.push(field)
    field = ''
  }
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted && ch === '"' && text[i + 1] === '"') {
      field += '"'
      i++
    } else if (ch === '"') {
      quoted = !quoted
    } else if (!quoted && ch === ',') {
      endField()
    } else if (!quoted && ch === '\r' && text[i + 1] === '\n') {
      endField()
      rows.push([])
      i++
    } else {
      field += ch
    }
  }
  rows.pop() // the empty row after the final line break
  return rows
}

describe('teacher review sheet', () => {
  it('names files by zero-padded chapter number', () => {
    expect(reviewSheetFileName(chapter, 'html')).toBe('chapter-11-review-sheet.html')
    expect(reviewSheetFileName({ ...chapter, number: 1 }, 'csv')).toBe('chapter-01-review-sheet.csv')
  })

  it('HTML has one block per question with its concept, answer, status and the teacher checklist', () => {
    const html = reviewSheetHtml(input)
    expect(html.match(/<section class="question"/g)).toHaveLength(questions.length)
    expect(html).toContain('size: A4')
    expect(html).toContain('break-inside: avoid')
    // Self-contained: nothing to download, nothing to run.
    expect(html).not.toMatch(/<script|<link|src="http/)

    const first = html.slice(html.indexOf('id="ch11-q001"'), html.indexOf('id="ch11-q002"'))
    expect(first).toContain('청소 어휘')
    expect(first).toContain('Cleaning words')
    expect(first).toMatch(/class="choice correct"><span class="choice-id">c<\/span> <span lang="ko">빗자루<\/span> <strong class="answer-tag">✓ Correct answer/)
    expect(first.match(/✓ Correct answer/g)).toHaveLength(1)
    expect(first).toContain('<code>ai-reviewed</code>')
    for (const check of TEACHER_CHECKS) expect(first).toContain(check.label.replace('&', '&amp;'))
    expect(first).toContain('Notes')
    expect(first).toContain('Approve')
  })

  it('HTML escapes question text instead of running it as markup', () => {
    const base = questions[0]
    const tricky: Question = { ...base, prompt: '<b>A & B</b>', context: { kind: 'dialogue', text: '가: 안녕?\n나: "네"' } }
    const html = reviewSheetHtml({ ...input, questions: [tricky] })
    expect(html).toContain('&lt;b&gt;A &amp; B&lt;/b&gt;')
    expect(html).toContain('가: 안녕?<br>나: &quot;네&quot;')
    expect(html).not.toContain('<b>A & B</b>')
  })

  it('CSV has a header, one row per question, the answer key, and empty teacher columns', () => {
    const csv = reviewSheetCsv(input)
    expect(csv.startsWith('﻿')).toBe(true)
    const [header, ...rows] = parseCsv(csv.slice(1))
    expect(header).toEqual(expect.arrayContaining(['id', 'concept_ko', 'correct', 'explanation', 'review_status', 'notes', 'approve']))
    expect(rows).toHaveLength(questions.length)
    for (const row of rows) expect(row).toHaveLength(header.length)

    const column = (name: string) => header.indexOf(name)
    rows.forEach((row, i) => {
      const q = questions[i]
      expect(row[column('id')]).toBe(q.id)
      expect(row[column('explanation')]).toBe(q.explanation)
      expect(row[column('correct')]).toBe(`${q.correctChoiceId}: ${q.choices.find((c) => c.id === q.correctChoiceId)?.text}`)
      expect(row[column('review_status')]).toBe(q.reviewStatus)
      for (const key of [...TEACHER_CHECKS.map((c) => c.key), 'notes', 'approve']) expect(row[column(key)]).toBe('')
    })
  })

  it('CSV keeps commas, quotes and line breaks inside one field', () => {
    const tricky: Question = { ...questions[0], explanation: 'Say "yes", then\nleave — it is fine, really.' }
    const [, row] = parseCsv(reviewSheetCsv({ ...input, questions: [tricky] }).slice(1))
    expect(row).toContain('Say "yes", then\nleave — it is fine, really.')
  })
})

describe('combined teacher review', () => {
  const draft = { ...input, chapter: getChapter('ch20') as Chapter, questions: getQuestionsForChapter('ch20') }
  const sheets = [input, draft]

  it('selects ranges once in chapter order and rejects incomplete selections', () => {
    expect(selectReviewChapters(chapters, ['20', '18-20', '11']).map(c => c.number)).toEqual([11, 18, 19, 20])
    expect(selectReviewChapters(chapters, ['--all'])).toEqual(chapters)
    for (const args of [[], ['11', 'oops'], ['20-18'], ['11-999'], ['--all', '11']]) {
      expect(() => selectReviewChapters(chapters, args)).toThrow()
    }
  })

  it('links to each chapter and describes only the statuses present', () => {
    const html = reviewSheetHtml(sheets)
    expect(html).toContain('break-before: page')
    for (const sheet of sheets) {
      expect(html).toContain(`href="#chapter-${sheet.chapter.number}"`)
      expect(html).toContain(`<article id="chapter-${sheet.chapter.number}">`)
      expect(html).toContain(`</a> · ${sheet.questions.length} questions`)
      for (const q of sheet.questions) expect(html.split(`id="${q.id}"`)).toHaveLength(2)
    }
    expect(html).toContain('Draft questions await review')
    expect(html).toContain('await teacher approval')
    expect(reviewSheetHtml(draft)).not.toContain('AI check')
    const aiReviewed = { ...input, questions: questions.filter((q) => q.reviewStatus === 'ai-reviewed') }
    expect(reviewSheetHtml(aiReviewed)).not.toContain('Draft questions')
    const approved = reviewSheetHtml({ ...input, questions: [{ ...questions[0], reviewStatus: 'approved' }] })
    expect(approved).toContain('already have teacher approval')
    expect(approved).not.toContain('await')
  })

  it('adds only the chapter column and keeps one header across all questions', () => {
    const [header, ...rows] = parseCsv(reviewSheetCsv(sheets).slice(1))
    const expected = sheets.flatMap(sheet => {
      const [singleHeader, ...singleRows] = parseCsv(reviewSheetCsv(sheet).slice(1))
      expect(header).toEqual(['chapter', ...singleHeader])
      return singleRows.map(row => [String(sheet.chapter.number), ...row])
    })
    expect(rows).toEqual(expected)
  })
})
