import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.work-attire', kind: 'vocabulary',
    label: '복장 관련 어휘', labelEn: 'Work clothes',
    chapterId: 'ch31', textbookRef: { volume: 2, page: 17 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eo-boida', kind: 'grammar',
    label: '-아/어 보이다', labelEn: 'To look, to seem',
    chapterId: 'ch31', textbookRef: { volume: 2, page: 18 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.work-attitude', kind: 'vocabulary',
    label: '태도 관련 어휘', labelEn: 'Attitude at work',
    chapterId: 'ch31', textbookRef: { volume: 2, page: 20 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ge-adverb', kind: 'grammar',
    label: '-게', labelEn: 'How something is done',
    chapterId: 'ch31', textbookRef: { volume: 2, page: 21 }, prerequisiteIds: [],
  },
  {
    id: 'culture.workplace-language', kind: 'culture',
    label: '직장 내 언어 예절', labelEn: 'Polite language at work',
    chapterId: 'ch31', textbookRef: { volume: 2, page: 23 }, prerequisiteIds: [],
  },
]
