import type { Drill } from '../../content/schemas'

/**
 * Checking a typed form (issue #23). Only the forms a drill lists count as right: there is no general rule, because
 * Korean contractions, spacing and politeness can't be judged safely by one string rule.
 *
 * What is tidied before comparing, because it never changes the Korean:
 * - Unicode NFC, so Hangul stored as separate letters (as some Mac apps paste it) matches the same syllables.
 * - Spaces at the start and end, and runs of spaces inside, which become one space.
 * - One full stop at the end, and for a question (입니까?) the question mark, which may be left out.
 * Everything else counts, including a missing space between words: 띄어쓰기 is part of writing the form.
 */
export type TypedResult =
  /** One of the drill's right forms. */
  | { kind: 'right' }
  /** Right letters, wrong spacing. Still counted as wrong, but the feedback can say exactly what to fix. */
  | { kind: 'spacing' }
  | { kind: 'wrong' }

export function tidyTyped(text: string): string {
  return text
    .normalize('NFC')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.$/, '')
    .trim()
}

/** Every spelling that counts as right for a typeable drill, the main answer first. */
export function rightForms(drill: Pick<Drill, 'answer' | 'typed'>): string[] {
  return [drill.answer, ...(drill.typed?.also ?? [])]
}

export function checkTyped(drill: Pick<Drill, 'answer' | 'typed'>, typed: string): TypedResult {
  const isQuestion = drill.answer.endsWith('?')
  const tidy = (s: string) => (isQuestion ? tidyTyped(s).replace(/\?$/, '').trim() : tidyTyped(s))
  const text = tidy(typed)
  const right = rightForms(drill).map(tidy)
  if (right.includes(text)) return { kind: 'right' }
  const squash = (s: string) => s.replace(/ /g, '')
  if (text !== '' && right.some((form) => squash(form) === squash(text))) return { kind: 'spacing' }
  return { kind: 'wrong' }
}
