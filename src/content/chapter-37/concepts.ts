import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.operating-machines', kind: 'vocabulary',
    label: '기계 작동 관련 어휘', labelEn: 'Operating machines',
    chapterId: 'ch37', textbookRef: { volume: 2, page: 77 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eo-do-concession', kind: 'grammar',
    label: '-아도/어도', labelEn: 'Even if, although',
    chapterId: 'ch37', textbookRef: { volume: 2, page: 78 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.tools-uses', kind: 'vocabulary',
    label: '기구와 용도 관련 어휘', labelEn: 'Tools and their uses',
    chapterId: 'ch37', textbookRef: { volume: 2, page: 80 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.jago-hada', kind: 'grammar',
    label: '-자고 하다', labelEn: 'Someone suggests that we …',
    chapterId: 'ch37', textbookRef: { volume: 2, page: 81 }, prerequisiteIds: [],
  },
  {
    id: 'culture.home-appliances', kind: 'culture',
    label: '한국의 가전제품', labelEn: 'Korea’s home appliances',
    chapterId: 'ch37', textbookRef: { volume: 2, page: 83 }, prerequisiteIds: [],
  },
]
