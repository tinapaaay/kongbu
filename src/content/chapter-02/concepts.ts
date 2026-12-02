import type { Concept } from '../schemas'

/** Draft Chapter 2 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.demonstratives-daily-objects', kind: 'vocabulary', label: '이것·그것·저것', labelEn: 'Pointing to objects', chapterId: 'ch2', textbookRef: { volume: 1, page: 61 }, prerequisiteIds: [] },
  { id: 'vocabulary.office-supplies', kind: 'vocabulary', label: '사무실 물건', labelEn: 'Office supplies', chapterId: 'ch2', textbookRef: { volume: 1, page: 61 }, prerequisiteIds: [] },
  { id: 'vocabulary.personal-necessities', kind: 'vocabulary', label: '생활용품', labelEn: 'Personal necessities', chapterId: 'ch2', textbookRef: { volume: 1, page: 64 }, prerequisiteIds: [] },
  { id: 'grammar.ieyo-yeyo', kind: 'grammar', label: '이에요/예요', labelEn: 'Polite noun statements and questions', chapterId: 'ch2', textbookRef: { volume: 1, page: 62 }, prerequisiteIds: ['grammar.imnida'] },
  { id: 'grammar.i-ga-anieyo', kind: 'grammar', label: '이/가 아니에요', labelEn: 'Is not a noun', chapterId: 'ch2', textbookRef: { volume: 1, page: 65 }, prerequisiteIds: ['grammar.ieyo-yeyo'] },
  { id: 'grammar.ui-possession', kind: 'grammar', label: '의', labelEn: 'Possession and affiliation', chapterId: 'ch2', textbookRef: { volume: 1, page: 66 }, prerequisiteIds: [] },
  { id: 'culture.shopping-savings-korea', kind: 'culture', label: '한국의 할인 행사', labelEn: 'Shopping promotions in Korea', chapterId: 'ch2', textbookRef: { volume: 1, page: 67 }, prerequisiteIds: [] },
]
