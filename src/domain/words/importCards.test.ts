import { describe, expect, it } from 'vitest'
import { CARD_FILE_EXAMPLE, decodeCardFile, readCardFile } from './importCards'
import { MAX_OWN_CARDS, ownCardId, type OwnCard } from './ownCards'

const have = (ko: string, en: string): OwnCard => ({ id: ownCardId(ko), ko, en, addedAt: '2026-12-01T03:00:00.000Z' })
function read(text: string, existing: OwnCard[] = []) {
  const result = readCardFile(text, existing)
  if (!result.ok) throw new Error(result.message)
  return result
}
const message = (text: string, existing: OwnCard[] = []) => {
  const result = readCardFile(text, existing)
  return result.ok ? null : result.message
}

describe('readCardFile: good files', () => {
  it('reads the example shown in the app', () => {
    expect(read(CARD_FILE_EXAMPLE)).toEqual({ ok: true, cards: [{ ko: '연장', en: 'tool' }, { ko: '안전모', en: 'helmet, hard hat' }], leftOut: [] })
  })

  it.each([
    ['Windows line endings and a byte-order mark', '\ufeffkorean,english\r\n연장,tool\r\n'],
    ['semicolons', 'korean;english\n연장;tool'],
    ['tabs', 'korean\tenglish\n연장\ttool'],
    ['the columns the other way round', 'English,Korean\ntool,연장'],
    ['empty lines and extra spaces', 'korean , english\n\n  연장 ,  tool \n\n'],
    ['Korean stored as separate letters, as some Mac files do', `korean,english\n${'연장'.normalize('NFD')},tool`],
  ])('reads %s', (_name, text) => {
    expect(read(text)).toEqual({ ok: true, cards: [{ ko: '연장', en: 'tool' }], leftOut: [] })
  })

  it('keeps quotation marks inside a meaning', () => {
    expect(read('korean,english\n못,"a ""nail"""').cards).toEqual([{ ko: '못', en: 'a "nail"' }])
  })
})

describe('readCardFile: malformed records', () => {
  it.each([
    ['연장', 'It has 1 column instead of 2.'],
    ['연장,tool,extra', 'It has 3 columns instead of 2. Put a meaning that contains a comma in quotation marks.'],
    [',tool', 'The Korean is missing.'],
    ['연장,', 'The English is missing.'],
    ['tool,tool', 'The Korean column has no Korean letters.'],
    [`${'가'.repeat(101)},x`, 'The Korean is longer than 100 characters.'],
    [`가,${'x'.repeat(201)}`, 'The English is longer than 200 characters.'],
    ['"연장"x,tool', 'There is text after a closing quotation mark.'],
    ['연장,"to\nol"', 'It contains a line break or characters that can’t be shown.'],
  ])('rejects %j with its line and reason, and still offers the good line', (bad, reason) => {
    const result = read(`korean,english\n${bad}\n망치,hammer`)
    expect(result.cards).toEqual([{ ko: '망치', en: 'hammer' }])
    expect(result.leftOut).toMatchObject([{ line: 2, reason }])
  })

  it('accounts for every line: each one is a new card or is listed', () => {
    const lines = ['연장,tool', 'bad', '연장,tool', '연장,instrument', ',', '못,nail', '망치,hammer', '톱,saw']
    const result = read(['korean,english', ...lines].join('\n'), [have('망치', 'hammer'), have('톱', 'a saw')])
    expect(result.cards.length + result.leftOut.length).toBe(lines.length)
    expect(result.leftOut.map((l) => [l.line, l.reason])).toEqual([
      [3, 'It has 1 column instead of 2.'],
      [4, 'It repeats line 2.'],
      [5, 'Line 2 has the same word with another meaning. The first one is used.'],
      [6, 'The Korean is missing.'],
      [8, 'You already have this card.'],
      [9, 'You already have this word, with the meaning “a saw”. That card is kept.'],
    ])
  })

  it('counts lines correctly after a line break inside quotation marks', () => {
    expect(read('korean,english\n가,"a\nb"\nbad').leftOut.map((l) => l.line)).toEqual([2, 4])
  })
})

describe('readCardFile: files refused as a whole', () => {
  it.each([
    ['an empty file', '', /empty/],
    ['no header', '연장,tool\n못,nail', /first line must name two columns/],
    ['an extra column', 'korean,english,notes\n가,a,b', /first line must name two columns/],
    ['a header only', 'korean,english\n', /no cards/],
    ['a quotation mark that never closes', 'korean,english\n가,a\n나,"b\n다,c', /line 3 is never closed/],
  ])('%s', (_name, text, expected) => {
    expect(message(text)).toMatch(expected)
  })

  it('too many cards, rather than adding only some', () => {
    const many = Array.from({ length: MAX_OWN_CARDS }, (_, i) => have(`말${i}`, 'x'))
    expect(message('korean,english\n연장,tool', many)).toMatch(/up to 2000 cards/)
  })

  it('bytes that aren’t UTF-8, so Korean never turns into nonsense', () => {
    expect(decodeCardFile(new Uint8Array([0xbf, 0xac, 0xc0, 0xe5]).buffer)).toBeNull() // 연장 in the older Korean encoding
    expect(decodeCardFile(new TextEncoder().encode('연장').buffer as ArrayBuffer)).toBe('연장')
  })
})
