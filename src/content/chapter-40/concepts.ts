import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.mixing-measuring', kind: 'vocabulary',
    label: '혼합 및 측정 관련 어휘', labelEn: 'Mixing and measuring',
    chapterId: 'ch40', textbookRef: { volume: 2, page: 107 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-daesine', kind: 'grammar',
    label: '-는 대신에', labelEn: 'Instead of',
    chapterId: 'ch40', textbookRef: { volume: 2, page: 108 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.product-defects', kind: 'vocabulary',
    label: '제품 불량 관련 어휘', labelEn: 'Product defects',
    chapterId: 'ch40', textbookRef: { volume: 2, page: 110 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.na-boda', kind: 'grammar',
    label: '-나/(으)ㄴ가 보다', labelEn: 'It seems, must be',
    chapterId: 'ch40', textbookRef: { volume: 2, page: 111 }, prerequisiteIds: [],
  },
  {
    id: 'culture.ecofriendly-energy', kind: 'culture',
    label: '친환경 에너지', labelEn: 'Eco-friendly energy',
    chapterId: 'ch40', textbookRef: { volume: 2, page: 113 }, prerequisiteIds: [],
  },
]
