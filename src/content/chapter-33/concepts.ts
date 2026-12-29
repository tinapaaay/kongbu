import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.workplace-atmosphere', kind: 'vocabulary',
    label: '직장의 분위기 관련 어휘', labelEn: 'Workplace atmosphere',
    chapterId: 'ch33', textbookRef: { volume: 2, page: 37 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-pyeonida', kind: 'grammar',
    label: '-는/(으)ㄴ 편이다', labelEn: 'Rather, tend to',
    chapterId: 'ch33', textbookRef: { volume: 2, page: 38 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.colleague-relationships', kind: 'vocabulary',
    label: '동료와의 관계 관련 어휘', labelEn: 'Colleague relationships',
    chapterId: 'ch33', textbookRef: { volume: 2, page: 40 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.geodeunyo', kind: 'grammar',
    label: '-거든요', labelEn: 'Because, you see',
    chapterId: 'ch33', textbookRef: { volume: 2, page: 41 }, prerequisiteIds: [],
  },
  {
    id: 'culture.company-dinner', kind: 'culture',
    label: '한국의 회식 문화', labelEn: 'Company dinner culture',
    chapterId: 'ch33', textbookRef: { volume: 2, page: 43 }, prerequisiteIds: [],
  },
]
