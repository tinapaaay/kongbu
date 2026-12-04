import type { Concept } from '../schemas'

/** Draft Chapter 4 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.everyday-verbs', kind: 'vocabulary', label: '일상 관련 동작 동사', labelEn: 'Everyday verbs', chapterId: 'ch4', textbookRef: { volume: 1, page: 81 }, prerequisiteIds: [] },
  { id: 'vocabulary.food-and-drink', kind: 'vocabulary', label: '음식과 음료', labelEn: 'Food and drink', chapterId: 'ch4', textbookRef: { volume: 1, page: 84 }, prerequisiteIds: [] },
  { id: 'vocabulary.watching-reading', kind: 'vocabulary', label: '보다·읽다, 지금·오늘', labelEn: 'Watching, reading, now and today', chapterId: 'ch4', textbookRef: { volume: 1, page: 84 }, prerequisiteIds: [] },
  { id: 'grammar.a-eoyo-polite', kind: 'grammar', label: '-아요/어요', labelEn: 'Polite present ending', chapterId: 'ch4', textbookRef: { volume: 1, page: 82 }, prerequisiteIds: ['grammar.ieyo-yeyo'] },
  { id: 'grammar.eul-reul', kind: 'grammar', label: '을/를', labelEn: 'Object marker', chapterId: 'ch4', textbookRef: { volume: 1, page: 85 }, prerequisiteIds: ['grammar.a-eoyo-polite'] },
  { id: 'culture.floor-sitting', kind: 'culture', label: '한국의 좌식 문화', labelEn: 'Korea’s floor-sitting culture', chapterId: 'ch4', textbookRef: { volume: 1, page: 87 }, prerequisiteIds: [] },
]
