import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.lunar-new-year', kind: 'vocabulary',
    label: '설날 관련 어휘', labelEn: 'Lunar New Year',
    chapterId: 'ch28', textbookRef: { volume: 1, page: 321 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.go-naseo', kind: 'grammar',
    label: '-고 나서', labelEn: 'After finishing something',
    chapterId: 'ch28', textbookRef: { volume: 1, page: 322 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.chuseok', kind: 'vocabulary',
    label: '추석 관련 어휘', labelEn: 'Chuseok',
    chapterId: 'ch28', textbookRef: { volume: 1, page: 324 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-jul-alda', kind: 'grammar',
    label: '-(으)ㄹ 줄 알다, 모르다', labelEn: 'Knowing how to do something',
    chapterId: 'ch28', textbookRef: { volume: 1, page: 325 }, prerequisiteIds: [],
  },
  {
    id: 'culture.korean-traditional-holidays', kind: 'culture',
    label: '한국의 명절', labelEn: 'Korea’s traditional holidays',
    chapterId: 'ch28', textbookRef: { volume: 1, page: 327 }, prerequisiteIds: [],
  },
]
