import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.workplace-upkeep', kind: 'vocabulary',
    label: '작업장 환경 관리 관련 어휘', labelEn: 'Keeping the workplace clean',
    chapterId: 'ch35', textbookRef: { volume: 2, page: 57 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eupsida', kind: 'grammar',
    label: '-(으)ㅂ시다', labelEn: 'Let’s (formal)',
    chapterId: 'ch35', textbookRef: { volume: 2, page: 58 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.warehouse-management', kind: 'vocabulary',
    label: '자재 창고 관리 관련 어휘', labelEn: 'Warehouse management',
    chapterId: 'ch35', textbookRef: { volume: 2, page: 60 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-modifier', kind: 'grammar',
    label: '-(으)ㄹ', labelEn: 'Something to do, that will …',
    chapterId: 'ch35', textbookRef: { volume: 2, page: 61 }, prerequisiteIds: [],
  },
  {
    id: 'culture.industry-structure', kind: 'culture',
    label: '한국의 산업 구조', labelEn: 'Korea’s industry structure',
    chapterId: 'ch35', textbookRef: { volume: 2, page: 63 }, prerequisiteIds: [],
  },
]
