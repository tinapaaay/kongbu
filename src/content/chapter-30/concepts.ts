import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.watching-sports', kind: 'vocabulary',
    label: '경기 관람 관련 어휘', labelEn: 'Watching sports',
    chapterId: 'ch30', textbookRef: { volume: 1, page: 341 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-geot-gatda', kind: 'grammar',
    label: '-는/(으)ㄴ 것 같다', labelEn: 'I think, it seems',
    chapterId: 'ch30', textbookRef: { volume: 1, page: 342 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.hallyu', kind: 'vocabulary',
    label: '한류 관련 어휘', labelEn: 'The Korean Wave',
    chapterId: 'ch30', textbookRef: { volume: 1, page: 344 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.gi-swipda', kind: 'grammar',
    label: '-기 쉽다, 어렵다', labelEn: 'Easy or difficult to do',
    chapterId: 'ch30', textbookRef: { volume: 1, page: 345 }, prerequisiteIds: [],
  },
  {
    id: 'culture.hallyu-culture', kind: 'culture',
    label: '한류 문화', labelEn: 'Hallyu culture',
    chapterId: 'ch30', textbookRef: { volume: 1, page: 347 }, prerequisiteIds: [],
  },
]
