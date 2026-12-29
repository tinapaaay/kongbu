import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.eps-industries', kind: 'vocabulary',
    label: '고용허가제의 업종', labelEn: 'EPS industries',
    chapterId: 'ch57', textbookRef: { volume: 2, page: 277 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-jul-alatda', kind: 'grammar',
    label: '-는/(으)ㄴ 줄 알았다, 몰랐다', labelEn: 'Thought that, didn’t know that',
    chapterId: 'ch57', textbookRef: { volume: 2, page: 278 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.eps-procedures', kind: 'vocabulary',
    label: '고용허가제 취업 절차', labelEn: 'Steps to a job through the EPS',
    chapterId: 'ch57', textbookRef: { volume: 2, page: 280 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ge-doeda', kind: 'grammar',
    label: '-게 되다', labelEn: 'End up, come to',
    chapterId: 'ch57', textbookRef: { volume: 2, page: 281 }, prerequisiteIds: [],
  },
  {
    id: 'culture.employment-permit-system', kind: 'culture',
    label: '고용허가제', labelEn: 'The Employment Permit System',
    chapterId: 'ch57', textbookRef: { volume: 2, page: 283 }, prerequisiteIds: [],
  },
]
