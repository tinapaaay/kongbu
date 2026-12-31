import { describe, expect, it } from 'vitest'
import { addCards, cardRecordId, ownCards, removeCard, restoreCards, type CardRecord } from './ownCards'

const at = '2026-12-01T03:00:00.000Z'
const later = '2026-12-05T03:00:00.000Z'
const words = (records: readonly CardRecord[]) => ownCards({ cardRecords: records }).map((c) => `${c.ko}=${c.en}`)

describe('own cards as records that only grow', () => {
  it('lists cards in the order of the file, whatever order the records arrive in', () => {
    const records = addCards([], [{ ko: '톱', en: 'saw', addedAt: at }, { ko: '못', en: 'nail', addedAt: at }, { ko: '망치', en: 'hammer', addedAt: at }])
    expect(words(records)).toEqual(['톱=saw', '못=nail', '망치=hammer'])
    expect(words([...records].reverse())).toEqual(['톱=saw', '못=nail', '망치=hammer'])
  })

  it('keeps a removed card gone, even if its removal arrives before the card does', () => {
    const added = addCards([], [{ ko: '톱', en: 'saw', addedAt: at }])
    const removed = removeCard(added, 'mine:톱')
    expect(removed).toHaveLength(2)
    expect(words([...removed].reverse())).toEqual([])
    expect(removeCard(removed, 'mine:톱')).toEqual(removed)
  })

  it('lets a removed word be added again, with the same or a new meaning', () => {
    const gone = removeCard(addCards([], [{ ko: '톱', en: 'saw', addedAt: at }]), 'mine:톱')
    expect(words(addCards(gone, [{ ko: '톱', en: 'saw', addedAt: at }]))).toEqual(['톱=saw'])
    expect(words(addCards(gone, [{ ko: '톱', en: 'hand saw', addedAt: later }]))).toEqual(['톱=hand saw'])
  })

  it('a removal made on one device does not remove the same word added separately on another', () => {
    const mac = addCards([], [{ ko: '톱', en: 'saw', addedAt: at }])
    const phone = addCards([], [{ ko: '톱', en: 'hand saw', addedAt: later }])
    expect(words([...phone, ...mac])).toEqual(['톱=saw'])
    expect(words([...removeCard(mac, 'mine:톱'), ...phone])).toEqual(['톱=hand saw'])
    // Removed after both are known: both are gone, so the other meaning doesn't pop up.
    expect(words(removeCard([...mac, ...phone], 'mine:톱'))).toEqual([])
  })

  it('restores cards in their original order', () => {
    const backup = addCards([], [{ ko: '톱', en: 'saw', addedAt: at }, { ko: '못', en: 'nail', addedAt: at }])
    expect(restoreCards([], backup)).toEqual(backup)
  })

  it('uses ids that are safe in a web address and differ for different text', () => {
    const id = cardRecordId({ ko: '안전모, "헬멧"', en: 'helmet (hard hat)', addedAt: at })
    expect(id).toMatch(/^card:[\w:.-]+$/)
    expect(cardRecordId({ ko: '안전모', en: 'helmet', addedAt: at })).not.toBe(id)
  })
})
