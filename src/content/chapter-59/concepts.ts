import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.foreigner-registration', kind: 'vocabulary',
    label: '외국인 등록 관련 어휘', labelEn: 'Foreigner registration',
    chapterId: 'ch59', textbookRef: { volume: 2, page: 297 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.deorado', kind: 'grammar',
    label: '-더라도', labelEn: 'Even if',
    chapterId: 'ch59', textbookRef: { volume: 2, page: 298 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.extending-stay', kind: 'vocabulary',
    label: '체류 기간 연장 관련 어휘', labelEn: 'Extending your stay',
    chapterId: 'ch59', textbookRef: { volume: 2, page: 300 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neunji-reason', kind: 'grammar',
    label: '-는지/(으)ㄴ지', labelEn: 'Maybe because',
    chapterId: 'ch59', textbookRef: { volume: 2, page: 301 }, prerequisiteIds: [],
  },
  {
    id: 'culture.residence-card', kind: 'culture',
    label: '외국인 등록(증)', labelEn: 'The residence card',
    chapterId: 'ch59', textbookRef: { volume: 2, page: 303 }, prerequisiteIds: [],
  },
]
