import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.dormitory', kind: 'vocabulary',
    label: '기숙사 관련 어휘', labelEn: 'Dormitory',
    chapterId: 'ch32', textbookRef: { volume: 2, page: 27 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.janayo', kind: 'grammar',
    label: '-잖아요', labelEn: 'You know, as you know',
    chapterId: 'ch32', textbookRef: { volume: 2, page: 28 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.company-cafeteria', kind: 'vocabulary',
    label: '구내식당 관련 어휘', labelEn: 'Company cafeteria',
    chapterId: 'ch32', textbookRef: { volume: 2, page: 30 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eo-nota', kind: 'grammar',
    label: '-아/어 놓다', labelEn: 'Do and leave it done',
    chapterId: 'ch32', textbookRef: { volume: 2, page: 31 }, prerequisiteIds: [],
  },
  {
    id: 'culture.shared-facilities', kind: 'culture',
    label: '사내 공용 시설 사용 수칙', labelEn: 'Using shared facilities',
    chapterId: 'ch32', textbookRef: { volume: 2, page: 33 }, prerequisiteIds: [],
  },
]
