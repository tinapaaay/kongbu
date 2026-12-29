import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.warning-signs', kind: 'vocabulary',
    label: '경고 표지', labelEn: 'Warning signs',
    chapterId: 'ch53', textbookRef: { volume: 2, page: 237 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.atdeoni', kind: 'grammar',
    label: '-았더니/었더니', labelEn: 'I did …, and then …',
    chapterId: 'ch53', textbookRef: { volume: 2, page: 238 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.prohibition-signs', kind: 'vocabulary',
    label: '금지 표지 1', labelEn: 'Prohibition signs 1',
    chapterId: 'ch53', textbookRef: { volume: 2, page: 240 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eo-itda', kind: 'grammar',
    label: '-아/어 있다', labelEn: 'Be in a state',
    chapterId: 'ch53', textbookRef: { volume: 2, page: 241 }, prerequisiteIds: [],
  },
  {
    id: 'culture.more-prohibition-signs', kind: 'culture',
    label: '금지 표지 2', labelEn: 'Prohibition signs 2',
    chapterId: 'ch53', textbookRef: { volume: 2, page: 243 }, prerequisiteIds: [],
  },
]
