import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.bank-accounts', kind: 'vocabulary',
    label: '계좌 관련 어휘', labelEn: 'Bank accounts',
    chapterId: 'ch24', textbookRef: { volume: 1, page: 281 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.euryeogo-purpose', kind: 'grammar',
    label: '-(으)려고', labelEn: 'Saying your purpose (in order to)',
    chapterId: 'ch24', textbookRef: { volume: 1, page: 282 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.banking-tasks', kind: 'vocabulary',
    label: '은행 업무 관련 어휘', labelEn: 'Banking',
    chapterId: 'ch24', textbookRef: { volume: 1, page: 284 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eu-myeon-doeda', kind: 'grammar',
    label: '-(으)면 되다', labelEn: 'Saying what is enough',
    chapterId: 'ch24', textbookRef: { volume: 1, page: 285 }, prerequisiteIds: [],
  },
  {
    id: 'culture.banks-in-korea', kind: 'culture',
    label: '한국의 은행', labelEn: 'Banks in Korea',
    chapterId: 'ch24', textbookRef: { volume: 1, page: 287 }, prerequisiteIds: [],
  },
]
