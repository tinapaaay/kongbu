import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.packaging-loading', kind: 'vocabulary',
    label: '포장 및 적재 작업 관련 어휘', labelEn: 'Packaging and loading',
    chapterId: 'ch36', textbookRef: { volume: 2, page: 67 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eun-past-modifier', kind: 'grammar',
    label: '-(으)ㄴ', labelEn: '(Something) that was done',
    chapterId: 'ch36', textbookRef: { volume: 2, page: 68 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.shipment-management', kind: 'vocabulary',
    label: '출하 관리 관련 어휘', labelEn: 'Shipment management',
    chapterId: 'ch36', textbookRef: { volume: 2, page: 70 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.get-intention', kind: 'grammar',
    label: '-겠-', labelEn: 'I will, it must be',
    chapterId: 'ch36', textbookRef: { volume: 2, page: 71 }, prerequisiteIds: [],
  },
  {
    id: 'culture.korean-trade', kind: 'culture',
    label: '한국의 무역 특성', labelEn: 'Characteristics of Korean trade',
    chapterId: 'ch36', textbookRef: { volume: 2, page: 73 }, prerequisiteIds: [],
  },
]
