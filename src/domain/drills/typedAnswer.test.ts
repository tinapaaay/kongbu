import { describe, expect, it } from 'vitest'
import { drills } from '../../content/allContent'
import { checkTyped, rightForms, tidyTyped } from './typedAnswer'

const drill = (answer: string, also: string[] = []) => ({ answer, typed: { also } })
const kind = (d: ReturnType<typeof drill>, text: string) => checkTyped(d, text).kind

describe('checking a typed form', () => {
  it('accepts the answer and only the alternatives the drill lists', () => {
    const must = drill('닦아야 돼요', ['닦아야 되어요'])
    expect(kind(must, '닦아야 돼요')).toBe('right')
    expect(kind(must, '닦아야 되어요')).toBe('right')
    // Real mistakes stay wrong.
    expect(kind(must, '닦아야 되요')).toBe('wrong')
    expect(kind(must, '닦어야 돼요')).toBe('wrong')
    // A different grammar point (해요 instead of 돼요) isn't listed, so it isn't guessed to be fine.
    expect(kind(must, '닦아야 해요')).toBe('wrong')
  })

  it('accepts full and short stem forms only where the drill lists them', () => {
    const drink = drill('마셔야 돼요', ['마셔야 되어요', '마시어야 돼요', '마시어야 되어요'])
    expect(kind(drink, '마시어야 되어요')).toBe('right')
    const come = drill('와야 돼요', ['와야 되어요'])
    expect(kind(come, '오아야 돼요')).toBe('wrong')
  })

  it('copulas: 예요 after a vowel, 이에요 after a consonant, and no swapping', () => {
    expect(kind(drill('시계예요'), '시계예요')).toBe('right')
    expect(kind(drill('시계예요'), '시계이에요')).toBe('wrong')
    expect(kind(drill('지갑이에요'), '지갑이에요')).toBe('right')
    expect(kind(drill('지갑이에요'), '지갑예요')).toBe('wrong')
  })

  it('particles count when the drill has them: 우산 있어요 is not 우산이 있어요', () => {
    expect(kind(drill('우산이 있어요'), '우산 있어요')).toBe('wrong')
  })

  it('treats spacing as part of the form, but reports a spacing-only difference separately', () => {
    const must = drill('닦아야 돼요', ['닦아야 되어요'])
    expect(kind(must, '닦아야돼요')).toBe('spacing')
    expect(kind(must, '닦 아야 돼요')).toBe('spacing')
    expect(kind(drill('닦을게요'), '닦을 게요')).toBe('spacing')
  })

  it('tidies only what never changes the Korean: outer spaces, repeated spaces, NFC and one final full stop', () => {
    const must = drill('닦아야 돼요')
    expect(kind(must, '  닦아야   돼요\n')).toBe('right')
    expect(kind(must, '닦아야 돼요.')).toBe('right')
    // The same syllables stored as separate letters (NFD), as some Mac apps paste them.
    expect(kind(must, '닦아야 돼요'.normalize('NFD'))).toBe('right')
    expect(tidyTyped('  닦아야   돼요. ')).toBe('닦아야 돼요')
    // Other punctuation isn't removed.
    expect(kind(must, '닦아야 돼요!')).toBe('wrong')
  })

  it('a blank or unfinished answer is wrong, never quietly completed', () => {
    const must = drill('닦아야 돼요')
    expect(kind(must, '')).toBe('wrong')
    expect(kind(must, '   ')).toBe('wrong')
    expect(kind(must, '닦아야 돼ㅛ')).toBe('wrong')
  })
})

describe('typed forms in every chapter', () => {
  const typeable = drills.filter((d) => d.typed)

  it('accepts every listed form and none of the wrong ones', () => {
    expect(new Set(typeable.map((d) => d.chapterId)).size).toBe(20)
    for (const d of typeable) {
      for (const form of rightForms(d)) expect(checkTyped(d, form).kind, `${d.id} ${form}`).toBe('right')
      for (const form of d.wrong) expect(checkTyped(d, form).kind, `${d.id} ${form}`).not.toBe('right')
    }
  })

  it('a question mark may be left out of a question, and never turns a statement into one', () => {
    const question = typeable.find((d) => d.id === 'ch1-d003')!
    for (const text of ['회사원입니까?', '회사원입니까', '회사원입니까 ?']) expect(checkTyped(question, text).kind).toBe('right')
    expect(checkTyped(question, '회사원입니다').kind).toBe('wrong')
    expect(checkTyped(typeable.find((d) => d.id === 'ch1-d001')!, '학생입니다?').kind).toBe('wrong')
  })

  it('accepts 주세요 written together only where the spelling rules allow it', () => {
    const kind = (id: string, text: string) => checkTyped(typeable.find((d) => d.id === id)!, text).kind
    expect(kind('ch10-d011', '넣어주세요')).toBe('right')
    expect(kind('ch10-d014', '포장해주세요')).toBe('spacing')
  })
})

describe('Chapter 11 typed forms', () => {
  const ch11 = drills.filter((d) => d.chapterId === 'ch11')

  it('every Chapter 11 drill can be typed, and every listed form passes its own check', () => {
    expect(ch11.length).toBeGreaterThan(0)
    for (const d of ch11) {
      expect(d.typed, d.id).toBeDefined()
      for (const form of rightForms(d)) expect(checkTyped(d, form).kind, `${d.id} ${form}`).toBe('right')
    }
  })

  it('none of a drill’s wrong forms passes as right', () => {
    for (const d of ch11) for (const form of d.wrong) expect(checkTyped(d, form).kind, `${d.id} ${form}`).not.toBe('right')
  })

  it('-(으)ㄹ게요 accepts only 게요: 께요 stays wrong', () => {
    const will = ch11.filter((d) => d.answer.endsWith('게요'))
    expect(will.length).toBeGreaterThan(5)
    for (const d of will) {
      expect(d.typed?.also, d.id).toEqual([])
      expect(checkTyped(d, d.answer.replace(/게요$/, '께요')).kind).toBe('wrong')
    }
  })
})
