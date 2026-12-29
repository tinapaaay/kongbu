import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.sexual-harassment', kind: 'vocabulary',
    label: '성희롱 관련 어휘', labelEn: 'Sexual harassment',
    chapterId: 'ch34', textbookRef: { volume: 2, page: 47 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.deondeyo', kind: 'grammar',
    label: '-던데요', labelEn: 'I noticed that, I found that',
    chapterId: 'ch34', textbookRef: { volume: 2, page: 48 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.harassment-response', kind: 'vocabulary',
    label: '성희롱 예방과 대처 방법 관련 어휘', labelEn: 'Preventing and handling harassment',
    chapterId: 'ch34', textbookRef: { volume: 2, page: 50 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.dago-hada', kind: 'grammar',
    label: '-(느)ㄴ다고/다고 하다', labelEn: 'Someone says that',
    chapterId: 'ch34', textbookRef: { volume: 2, page: 51 }, prerequisiteIds: [],
  },
  {
    id: 'culture.workplace-harassment', kind: 'culture',
    label: '직장 내 성희롱', labelEn: 'Workplace sexual harassment',
    chapterId: 'ch34', textbookRef: { volume: 2, page: 53 }, prerequisiteIds: [],
  },
]
