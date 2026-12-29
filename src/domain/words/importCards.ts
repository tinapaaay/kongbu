import { MAX_ENGLISH, MAX_KOREAN, MAX_OWN_CARDS, ownCardId, type OwnCard } from './ownCards'

/*
  Reading a flashcard file (docs/FLASHCARD-IMPORT.md). The rule that matters most: nothing disappears quietly.
  Every line of the file ends up as a card to add or in `leftOut` with its line number and the reason,
  and a problem that makes the lines themselves uncertain rejects the whole file.
*/

export const MAX_CARD_FILE_BYTES = 1024 * 1024
export const CARD_FILE_EXAMPLE = 'korean,english\n연장,tool\n"안전모","helmet, hard hat"\n'

export interface LeftOut {
  /** The line it starts on in the file, counting the header as line 1. */
  line: number
  /** What the line says, so it can be found and fixed. */
  text: string
  reason: string
}

export type ImportResult =
  | { ok: true; cards: { ko: string; en: string }[]; leftOut: LeftOut[] }
  | { ok: false; message: string }

/** File bytes to text. Korean saved in another encoding would turn into nonsense, so it is refused, not guessed. */
export function decodeCardFile(bytes: ArrayBuffer): string | null {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return null
  }
}

/** Checks a whole file against the cards already saved. Changes nothing. */
export function readCardFile(text: string, existing: readonly OwnCard[]): ImportResult {
  const separator = separatorOf(text)
  const table = readTable(text, separator)
  if ('unclosed' in table) return { ok: false, message: `The quotation mark on line ${table.unclosed} is never closed, so the rest of the file can't be read safely.` }

  const [header, ...rows] = table.rows
  if (!header) return { ok: false, message: 'This file is empty.' }
  const names = header.fields.map((f) => tidy(f).toLowerCase())
  const ko = names.indexOf('korean')
  const en = names.indexOf('english')
  if (names.length !== 2 || ko === -1 || en === -1) {
    return { ok: false, message: 'The first line must name two columns: korean,english.' }
  }
  if (rows.length === 0) return { ok: false, message: 'This file has no cards under the first line.' }

  const saved = new Map(existing.map((c) => [c.id, c.en]))
  const inFile = new Map<string, { line: number; en: string }>()
  const cards: { ko: string; en: string }[] = []
  const leftOut: LeftOut[] = []
  for (const row of rows) {
    const card = { ko: tidy(row.fields[ko] ?? ''), en: tidy(row.fields[en] ?? '') }
    const reason = problemWith(row, card) ?? repeats(card, saved, inFile)
    if (reason) {
      leftOut.push({ line: row.line, text: row.fields.map(tidy).join(`${separator} `), reason })
      continue
    }
    inFile.set(ownCardId(card.ko), { line: row.line, en: card.en })
    cards.push(card)
  }
  if (existing.length + cards.length > MAX_OWN_CARDS) {
    return { ok: false, message: `You can keep up to ${MAX_OWN_CARDS} cards of your own. You have ${existing.length}, and this file would add ${cards.length}.` }
  }
  return { ok: true, cards, leftOut }
}

function problemWith(row: Row, { ko, en }: { ko: string; en: string }): string | null {
  if (row.badQuote) return 'There is text after a closing quotation mark.'
  if (row.fields.length !== 2) {
    return `It has ${row.fields.length} ${row.fields.length === 1 ? 'column' : 'columns'} instead of 2.${row.fields.length > 2 ? ' Put a meaning that contains a comma in quotation marks.' : ''}`
  }
  if (!ko) return 'The Korean is missing.'
  if (!en) return 'The English is missing.'
  // eslint-disable-next-line no-control-regex -- finding control characters is the point
  if (/[\u0000-\u001f\u007f\ufffd]/.test(ko + en)) return 'It contains a line break or characters that can’t be shown.'
  if (!/[\p{Script=Hangul}]/u.test(ko)) return 'The Korean column has no Korean letters.'
  if (ko.length > MAX_KOREAN) return `The Korean is longer than ${MAX_KOREAN} characters.`
  if (en.length > MAX_ENGLISH) return `The English is longer than ${MAX_ENGLISH} characters.`
  return null
}

function repeats(card: { ko: string; en: string }, saved: ReadonlyMap<string, string>, inFile: ReadonlyMap<string, { line: number; en: string }>): string | null {
  const id = ownCardId(card.ko)
  const have = saved.get(id)
  if (have !== undefined) return have === card.en ? 'You already have this card.' : `You already have this word, with the meaning “${have}”. That card is kept.`
  const earlier = inFile.get(id)
  if (earlier) return earlier.en === card.en ? `It repeats line ${earlier.line}.` : `Line ${earlier.line} has the same word with another meaning. The first one is used.`
  return null
}

/** One spelling for the same word: composed Hangul (files from a Mac can hold separate letters) and single spaces. */
function tidy(text: string): string {
  return text.normalize('NFC').replace(/[^\S\r\n\t]+/g, ' ').trim()
}

/** Spreadsheets save "CSV" with commas, semicolons (some countries) or tabs. The first line settles which. */
function separatorOf(text: string): ',' | ';' | '\t' {
  const first = text.split(/\r\n|\r|\n/, 1)[0]
  return first.includes('\t') ? '\t' : first.includes(';') ? ';' : ','
}

interface Row {
  line: number
  fields: string[]
  /** Text follows a closing quote, so where the column ends is uncertain. */
  badQuote: boolean
}

/** A small CSV reader (RFC 4180): quoted columns may hold separators, line breaks and "" for a quotation mark. Empty lines are skipped. */
function readTable(text: string, separator: string): { rows: Row[] } | { unclosed: number } {
  const rows: Row[] = []
  let line = 1
  let row: Row = { line, fields: [], badQuote: false }
  let field = ''
  let quote: 'none' | 'open' | 'closed' = 'none'
  let openedAt = 0

  const endField = () => {
    row.fields.push(field)
    field = ''
    quote = 'none'
  }
  const endRow = () => {
    const wasQuoted = quote !== 'none'
    endField()
    if (row.fields.length > 1 || wasQuoted || row.fields[0].trim() !== '') rows.push(row)
  }

  const source = text.replace(/^\ufeff/, '').replace(/\r\n?/g, '\n')
  for (let i = 0; i < source.length; i++) {
    const char = source[i]
    if (quote === 'open') {
      if (char === '"' && source[i + 1] === '"') {
        field += '"'
        i++
      } else if (char === '"') quote = 'closed'
      else {
        field += char
        if (char === '\n') line++
      }
    } else if (char === separator) endField()
    else if (char === '\n') {
      endRow()
      line++
      row = { line, fields: [], badQuote: false }
    } else if (char === '"' && quote === 'none' && field.trim() === '') {
      quote = 'open'
      openedAt = line
      field = ''
    } else {
      if (quote === 'closed' && char.trim() !== '') row.badQuote = true
      field += char
    }
  }
  if (quote === 'open') return { unclosed: openedAt }
  endRow()
  return { rows }
}
