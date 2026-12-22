import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.education-programs', kind: 'vocabulary',
    label: '교육 프로그램 관련 어휘', labelEn: 'Educational programs',
    chapterId: 'ch25', textbookRef: { volume: 1, page: 291 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eureo-purpose', kind: 'grammar',
    label: '-(으)러', labelEn: 'Going somewhere to do something',
    chapterId: 'ch25', textbookRef: { volume: 1, page: 292 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.program-participation', kind: 'vocabulary',
    label: '프로그램 이용 방법 관련 어휘', labelEn: 'Program participation',
    chapterId: 'ch25', textbookRef: { volume: 1, page: 294 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.gi-ttaemune-reason', kind: 'grammar',
    label: '-기 때문에', labelEn: 'Giving a clear reason (because)',
    chapterId: 'ch25', textbookRef: { volume: 1, page: 295 }, prerequisiteIds: [],
  },
  {
    id: 'culture.foreign-worker-counseling', kind: 'culture',
    label: '외국인력상담센터', labelEn: 'Foreign Workers Counseling Center',
    chapterId: 'ch25', textbookRef: { volume: 1, page: 297 }, prerequisiteIds: [],
  },
]
