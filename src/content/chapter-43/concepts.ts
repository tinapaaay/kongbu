import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.rebar-concrete', kind: 'vocabulary',
    label: '철근 결속 관련 어휘', labelEn: 'Rebar and concrete',
    chapterId: 'ch43', textbookRef: { volume: 2, page: 137 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-tende', kind: 'grammar',
    label: '-(으)ㄹ 텐데', labelEn: 'I expect …, so/but',
    chapterId: 'ch43', textbookRef: { volume: 2, page: 138 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.formwork', kind: 'vocabulary',
    label: '거푸집 설치 관련 어휘', labelEn: 'Formwork assembly',
    chapterId: 'ch43', textbookRef: { volume: 2, page: 140 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eulgeolyo', kind: 'grammar',
    label: '-(으)ㄹ걸요', labelEn: 'Probably, I think',
    chapterId: 'ch43', textbookRef: { volume: 2, page: 141 }, prerequisiteIds: [],
  },
  {
    id: 'culture.heavy-machinery', kind: 'culture',
    label: '건설 현장의 중장비', labelEn: 'Heavy machinery at construction sites',
    chapterId: 'ch43', textbookRef: { volume: 2, page: 143 }, prerequisiteIds: [],
  },
]
