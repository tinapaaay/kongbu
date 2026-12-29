import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.yarn-storage', kind: 'vocabulary',
    label: '원사 보관 및 관리 관련 어휘', labelEn: 'Yarn storage and management',
    chapterId: 'ch41', textbookRef: { volume: 2, page: 117 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.geona', kind: 'grammar',
    label: '-거나', labelEn: 'Or (with verbs and adjectives)',
    chapterId: 'ch41', textbookRef: { volume: 2, page: 118 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.dyeing-process', kind: 'vocabulary',
    label: '염색 가공 관련 어휘', labelEn: 'The dyeing process',
    chapterId: 'ch41', textbookRef: { volume: 2, page: 120 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.aya-eoya', kind: 'grammar',
    label: '-아야/어야', labelEn: 'Only if',
    chapterId: 'ch41', textbookRef: { volume: 2, page: 121 }, prerequisiteIds: [],
  },
  {
    id: 'culture.textile-fashion', kind: 'culture',
    label: '한국의 섬유와 패션 산업', labelEn: 'Korea’s textile and fashion industry',
    chapterId: 'ch41', textbookRef: { volume: 2, page: 123 }, prerequisiteIds: [],
  },
]
