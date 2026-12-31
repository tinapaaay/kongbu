import { z } from 'zod'
import { chapterIdSchema } from '../content/schemas'
import type { Drill, ListeningItem, Question } from '../content/schemas'

/*
  Problems the learner noticed in a question, form drill or listening item. They stay on this device until the learner
  copies them, and never change an answer, a score or the content itself.
*/

export const REPORT_REASONS = {
  'wrong-answer': 'The answer is wrong',
  'unnatural-korean': 'The Korean sounds unnatural',
  'unclear-explanation': 'The explanation is unclear',
  other: 'Something else',
} as const
export type ReportReason = keyof typeof REPORT_REASONS

export const problemReportSchema = z.object({
  /** The question, drill or listening item. One report each, so reporting again changes the first one. */
  id: z.string().min(1),
  chapterId: chapterIdSchema,
  reason: z.enum(Object.keys(REPORT_REASONS) as [ReportReason, ...ReportReason[]]),
  note: z.string().trim().max(500),
  /** What it said when it was reported, so the report still makes sense after an edit. */
  wording: z.string().min(1).max(5000),
  reportedAt: z.iso.datetime(),
})
export type ProblemReport = z.infer<typeof problemReportSchema>

/** What a report can be about: anything with an answer and an explanation. */
export type ReportItem = Question | Drill | ListeningItem

/** The item as plain text, with the marked answer starred. */
export function wordingOf(item: ReportItem): string {
  const lines: string[] = []
  if ('base' in item) {
    lines.push(`${item.base} + ${item.ending} → ${item.answer} (${item.meaning})`, `Wrong forms: ${item.wrong.join(', ')}`)
  } else {
    if ('script' in item) lines.push(item.promptEn, ...item.script.map((line) => (line.speaker ? `${line.speaker}: ` : '') + line.ko))
    else {
      lines.push(item.prompt)
      if (item.context) lines.push(item.context.text)
    }
    lines.push(...item.choices.map((c, i) => `${i + 1}. ${c.text}${c.id === item.correctChoiceId ? ' *' : ''}`))
  }
  lines.push(`Explanation: ${item.explanation}`)
  return lines.join('\n').slice(0, 5000)
}

/** Every report as text to paste into a message, oldest first. */
export function reportsAsText(reports: ProblemReport[]): string {
  return reports
    .map((r) => [`${r.id} · ${REPORT_REASONS[r.reason]} · ${r.reportedAt.slice(0, 10)}`, r.note && `Note: ${r.note}`, r.wording].filter(Boolean).join('\n'))
    .join('\n\n')
}
