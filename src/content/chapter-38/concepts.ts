import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.assembly-tools', kind: 'vocabulary',
    label: '조립 공구와 부품', labelEn: 'Assembly tools and parts',
    chapterId: 'ch38', textbookRef: { volume: 2, page: 87 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eumyeonseo', kind: 'grammar',
    label: '-(으)면서', labelEn: 'While doing',
    chapterId: 'ch38', textbookRef: { volume: 2, page: 88 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.assembly-disassembly', kind: 'vocabulary',
    label: '조립 및 분해 작업 관련 어휘', labelEn: 'Assembly and disassembly',
    chapterId: 'ch38', textbookRef: { volume: 2, page: 90 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-jungida', kind: 'grammar',
    label: '-는 중이다', labelEn: 'In the middle of doing',
    chapterId: 'ch38', textbookRef: { volume: 2, page: 91 }, prerequisiteIds: [],
  },
  {
    id: 'culture.automobile-industry', kind: 'culture',
    label: '한국의 자동차 산업', labelEn: 'Korea’s automobile industry',
    chapterId: 'ch38', textbookRef: { volume: 2, page: 93 }, prerequisiteIds: [],
  },
]
