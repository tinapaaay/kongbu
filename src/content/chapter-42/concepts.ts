import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.furniture-preparation', kind: 'vocabulary',
    label: '가구 제작 준비 관련 어휘', labelEn: 'Preparing to make furniture',
    chapterId: 'ch42', textbookRef: { volume: 2, page: 127 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eulkka-bwa', kind: 'grammar',
    label: '-(으)ㄹ까 봐', labelEn: 'In case, for fear that',
    chapterId: 'ch42', textbookRef: { volume: 2, page: 128 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.sanding-painting', kind: 'vocabulary',
    label: '가구 연마 및 도장 작업 관련 어휘', labelEn: 'Sanding and painting furniture',
    chapterId: 'ch42', textbookRef: { volume: 2, page: 130 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neunyago-hada', kind: 'grammar',
    label: '-느냐고/(으)냐고 하다', labelEn: 'Someone asks if or what',
    chapterId: 'ch42', textbookRef: { volume: 2, page: 131 }, prerequisiteIds: [],
  },
  {
    id: 'culture.built-in-furniture', kind: 'culture',
    label: '빌트인 가구', labelEn: 'Built-in furniture',
    chapterId: 'ch42', textbookRef: { volume: 2, page: 133 }, prerequisiteIds: [],
  },
]
