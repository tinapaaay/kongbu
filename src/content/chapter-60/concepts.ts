import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.insurance-benefits', kind: 'vocabulary',
    label: '보험 및 보험금 관련 어휘', labelEn: 'Insurance and benefits',
    chapterId: 'ch60', textbookRef: { volume: 2, page: 307 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-barame', kind: 'grammar',
    label: '-는 바람에', labelEn: 'Because of something unexpected',
    chapterId: 'ch60', textbookRef: { volume: 2, page: 308 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.worker-insurance', kind: 'vocabulary',
    label: '외국인 근로자 전용 보험 관련 어휘', labelEn: 'Insurance for foreign workers',
    chapterId: 'ch60', textbookRef: { volume: 2, page: 310 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.euryeomyeon', kind: 'grammar',
    label: '-(으)려면', labelEn: 'If you want to',
    chapterId: 'ch60', textbookRef: { volume: 2, page: 311 }, prerequisiteIds: [],
  },
  {
    id: 'culture.insurance-for-workers', kind: 'culture',
    label: '외국인 근로자 관련 보험', labelEn: 'Insurance related to foreign workers',
    chapterId: 'ch60', textbookRef: { volume: 2, page: 313 }, prerequisiteIds: [],
  },
]
