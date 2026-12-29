import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.fishery-tools', kind: 'vocabulary',
    label: '어업 도구와 어업 활동 관련 어휘', labelEn: 'Fishery tools and activities',
    chapterId: 'ch47', textbookRef: { volume: 2, page: 177 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-dongane', kind: 'grammar',
    label: '-는 동안에', labelEn: 'While, during',
    chapterId: 'ch47', textbookRef: { volume: 2, page: 178 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.aquaculture', kind: 'vocabulary',
    label: '양식업 관련 어휘', labelEn: 'Aquaculture',
    chapterId: 'ch47', textbookRef: { volume: 2, page: 180 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.giro-hada', kind: 'grammar',
    label: '-기로 하다', labelEn: 'Decide to, agree to',
    chapterId: 'ch47', textbookRef: { volume: 2, page: 181 }, prerequisiteIds: [],
  },
  {
    id: 'culture.aquaculture-industry', kind: 'culture',
    label: '한국의 양식업', labelEn: 'Korea’s aquaculture industry',
    chapterId: 'ch47', textbookRef: { volume: 2, page: 183 }, prerequisiteIds: [],
  },
]
