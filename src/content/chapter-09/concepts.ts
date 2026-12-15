import type { Concept } from '../schemas'

/** Draft Chapter 9 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.korean-dishes', kind: 'vocabulary', label: '음식', labelEn: 'Dishes', chapterId: 'ch9', textbookRef: { volume: 1, page: 131 }, prerequisiteIds: [] },
  { id: 'vocabulary.food-likes', kind: 'vocabulary', label: '좋아하다·맛있다', labelEn: 'Likes and taste', chapterId: 'ch9', textbookRef: { volume: 1, page: 131 }, prerequisiteIds: [] },
  { id: 'vocabulary.native-numbers', kind: 'vocabulary', label: '하나, 둘, 셋', labelEn: 'Native Korean numbers (하나, 둘 …)', chapterId: 'ch9', textbookRef: { volume: 1, page: 134 }, prerequisiteIds: [] },
  { id: 'vocabulary.counters', kind: 'vocabulary', label: '분류사', labelEn: 'Counting words', chapterId: 'ch9', textbookRef: { volume: 1, page: 134 }, prerequisiteIds: ['vocabulary.native-numbers'] },
  { id: 'grammar.juseyo-request', kind: 'grammar', label: '주세요', labelEn: 'Asking for something', chapterId: 'ch9', textbookRef: { volume: 1, page: 132 }, prerequisiteIds: [] },
  { id: 'grammar.hago-and-with', kind: 'grammar', label: '하고', labelEn: 'And, with (between nouns)', chapterId: 'ch9', textbookRef: { volume: 1, page: 135 }, prerequisiteIds: ['grammar.eul-reul'] },
  { id: 'culture.korean-meals', kind: 'culture', label: '한국인의 식사', labelEn: 'Korean meals', chapterId: 'ch9', textbookRef: { volume: 1, page: 137 }, prerequisiteIds: [] },
]
