import type { Concept } from '../schemas'

/** Draft Chapter 3 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.furniture-electronics', kind: 'vocabulary', label: '가구와 전자제품', labelEn: 'Furniture and electronics', chapterId: 'ch3', textbookRef: { volume: 1, page: 71 }, prerequisiteIds: [] },
  { id: 'vocabulary.places-in-town', kind: 'vocabulary', label: '동네 장소', labelEn: 'Places in town', chapterId: 'ch3', textbookRef: { volume: 1, page: 74 }, prerequisiteIds: [] },
  { id: 'vocabulary.home-and-dorm', kind: 'vocabulary', label: '집과 기숙사', labelEn: 'Home and dorm', chapterId: 'ch3', textbookRef: { volume: 1, page: 74 }, prerequisiteIds: [] },
  { id: 'vocabulary.here-there-where', kind: 'vocabulary', label: '여기·거기·저기·어디', labelEn: 'Here, there, where', chapterId: 'ch3', textbookRef: { volume: 1, page: 74 }, prerequisiteIds: ['vocabulary.demonstratives-daily-objects'] },
  { id: 'grammar.i-ga-itda-eopda', kind: 'grammar', label: '이/가 있어요, 없어요', labelEn: 'There is, there isn’t; have, don’t have', chapterId: 'ch3', textbookRef: { volume: 1, page: 72 }, prerequisiteIds: ['grammar.i-ga-anieyo'] },
  { id: 'grammar.e-location', kind: 'grammar', label: '에(장소)', labelEn: 'Where someone or something is', chapterId: 'ch3', textbookRef: { volume: 1, page: 75 }, prerequisiteIds: ['grammar.i-ga-itda-eopda'] },
  { id: 'culture.korean-cities', kind: 'culture', label: '한국의 도시', labelEn: 'Korea’s cities', chapterId: 'ch3', textbookRef: { volume: 1, page: 77 }, prerequisiteIds: [] },
]
