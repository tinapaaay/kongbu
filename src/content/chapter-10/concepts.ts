import type { Concept } from '../schemas'

/** Draft Chapter 10 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.item-descriptions', kind: 'vocabulary', label: '상태 관련 어휘', labelEn: 'Describing things', chapterId: 'ch10', textbookRef: { volume: 1, page: 141 }, prerequisiteIds: [] },
  { id: 'vocabulary.fruit-and-shop-words', kind: 'vocabulary', label: '과일·상자·원', labelEn: 'Fruit and shop words', chapterId: 'ch10', textbookRef: { volume: 1, page: 141 }, prerequisiteIds: [] },
  { id: 'vocabulary.money-and-paying', kind: 'vocabulary', label: '화폐와 물건 사기', labelEn: 'Money and paying', chapterId: 'ch10', textbookRef: { volume: 1, page: 144 }, prerequisiteIds: ['vocabulary.sino-korean-numbers'] },
  { id: 'vocabulary.shopping-extra-words', kind: 'vocabulary', label: '바지·신발·종이 가방', labelEn: 'More shopping words', chapterId: 'ch10', textbookRef: { volume: 1, page: 144 }, prerequisiteIds: [] },
  { id: 'grammar.neyo-exclamation', kind: 'grammar', label: '-네요', labelEn: 'Reacting to something you notice', chapterId: 'ch10', textbookRef: { volume: 1, page: 142 }, prerequisiteIds: [] },
  { id: 'grammar.a-eo-juseyo', kind: 'grammar', label: '-아/어 주세요', labelEn: 'Asking someone to do something', chapterId: 'ch10', textbookRef: { volume: 1, page: 145 }, prerequisiteIds: ['grammar.a-eoyo-polite', 'grammar.juseyo-request'] },
  { id: 'culture.unmanned-stores', kind: 'culture', label: '무인 판매점', labelEn: 'Unmanned stores', chapterId: 'ch10', textbookRef: { volume: 1, page: 147 }, prerequisiteIds: [] },
]
