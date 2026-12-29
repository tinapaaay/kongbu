import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.feeding-livestock', kind: 'vocabulary',
    label: '사료 급여 관련 어휘', labelEn: 'Feeding livestock',
    chapterId: 'ch46', textbookRef: { volume: 2, page: 167 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eun-jeogi-itda', kind: 'grammar',
    label: '-(으)ㄴ 적이 있다, 없다', labelEn: 'Have or have never done',
    chapterId: 'ch46', textbookRef: { volume: 2, page: 168 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.barn-cleaning', kind: 'vocabulary',
    label: '축사 청소 관련 어휘', labelEn: 'Barn cleaning',
    chapterId: 'ch46', textbookRef: { volume: 2, page: 170 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ge-hada', kind: 'grammar',
    label: '-게 하다', labelEn: 'Make or let someone do',
    chapterId: 'ch46', textbookRef: { volume: 2, page: 171 }, prerequisiteIds: [],
  },
  {
    id: 'culture.meat-consumption', kind: 'culture',
    label: '한국의 육류 소비', labelEn: 'Korea’s meat consumption',
    chapterId: 'ch46', textbookRef: { volume: 2, page: 173 }, prerequisiteIds: [],
  },
]
