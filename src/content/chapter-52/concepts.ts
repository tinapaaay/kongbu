import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.managing-ingredients', kind: 'vocabulary',
    label: '식재료 관리 관련 어휘', labelEn: 'Managing ingredients',
    chapterId: 'ch52', textbookRef: { volume: 2, page: 227 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.asseoya-haetneunde', kind: 'grammar',
    label: '-았어야/었어야 했는데', labelEn: 'Should have …',
    chapterId: 'ch52', textbookRef: { volume: 2, page: 228 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.food-safety', kind: 'vocabulary',
    label: '음식 안전 관리 관련 어휘', labelEn: 'Food safety',
    chapterId: 'ch52', textbookRef: { volume: 2, page: 230 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eun-ji', kind: 'grammar',
    label: '-(으)ㄴ 지', labelEn: 'Since, it’s been … since',
    chapterId: 'ch52', textbookRef: { volume: 2, page: 231 }, prerequisiteIds: [],
  },
  {
    id: 'culture.k-food', kind: 'culture',
    label: 'K-푸드 산업', labelEn: 'The K-food industry',
    chapterId: 'ch52', textbookRef: { volume: 2, page: 233 }, prerequisiteIds: [],
  },
]
