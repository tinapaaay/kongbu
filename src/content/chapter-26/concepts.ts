import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.hanok-and-apartment', kind: 'vocabulary',
    label: '주거 문화 관련 어휘', labelEn: 'Hanok and apartments',
    chapterId: 'ch26', textbookRef: { volume: 1, page: 301 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eo-do-doeda', kind: 'grammar',
    label: '-아도/어도 되다', labelEn: 'Asking and giving permission',
    chapterId: 'ch26', textbookRef: { volume: 1, page: 302 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.food-traditions', kind: 'vocabulary',
    label: '음식 문화 관련 어휘', labelEn: 'Korean food traditions',
    chapterId: 'ch26', textbookRef: { volume: 1, page: 304 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neunde-contrast', kind: 'grammar',
    label: '-는데/(으)ㄴ데 (대조)', labelEn: 'Contrasting two things (but)',
    chapterId: 'ch26', textbookRef: { volume: 1, page: 305 }, prerequisiteIds: [],
  },
  {
    id: 'culture.dining-etiquette', kind: 'culture',
    label: '한국의 식사 예절', labelEn: 'Korean dining etiquette',
    chapterId: 'ch26', textbookRef: { volume: 1, page: 307 }, prerequisiteIds: [],
  },
]
