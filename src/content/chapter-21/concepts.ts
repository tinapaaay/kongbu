import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.hospital-visit', kind: 'vocabulary',
    label: '접수 및 진료 관련 어휘', labelEn: 'Hospital registration and consultations',
    chapterId: 'ch21', textbookRef: { volume: 1, page: 251 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eu-myeon-condition', kind: 'grammar',
    label: '-(으)면', labelEn: 'If / when (condition)',
    chapterId: 'ch21', textbookRef: { volume: 1, page: 252 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.body-symptoms', kind: 'vocabulary',
    label: '신체 및 증상 관련 어휘 1', labelEn: 'Body parts and symptoms',
    chapterId: 'ch21', textbookRef: { volume: 1, page: 254 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ji-maseyo-prohibition', kind: 'grammar',
    label: '-지 마세요', labelEn: 'Please don’t…',
    chapterId: 'ch21', textbookRef: { volume: 1, page: 255 }, prerequisiteIds: [],
  },
  {
    id: 'culture.medical-system', kind: 'culture',
    label: '한국의 의료 체계', labelEn: 'The Korean medical system',
    chapterId: 'ch21', textbookRef: { volume: 1, page: 257 }, prerequisiteIds: [],
  },
]
