import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.field-crops', kind: 'vocabulary',
    label: '전작 관련 어휘', labelEn: 'Field crops',
    chapterId: 'ch45', textbookRef: { volume: 2, page: 157 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eulkka-hada', kind: 'grammar',
    label: '-(으)ㄹ까 하다', labelEn: 'Thinking of doing',
    chapterId: 'ch45', textbookRef: { volume: 2, page: 158 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.orchard', kind: 'vocabulary',
    label: '과수 재배 관련 어휘', labelEn: 'Orchard work',
    chapterId: 'ch45', textbookRef: { volume: 2, page: 160 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ji-malgo', kind: 'grammar',
    label: '-지 말고', labelEn: 'Don’t …, do … instead',
    chapterId: 'ch45', textbookRef: { volume: 2, page: 161 }, prerequisiteIds: [],
  },
  {
    id: 'culture.smart-farm', kind: 'culture',
    label: '스마트팜', labelEn: 'Smart farms',
    chapterId: 'ch45', textbookRef: { volume: 2, page: 163 }, prerequisiteIds: [],
  },
]
