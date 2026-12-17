import type { Concept } from '../schemas'

/** Draft Chapter 18 content. IDs are new and permanent; no existing concept is renamed. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.hobby-activities', kind: 'vocabulary',
    label: '취미 활동', labelEn: 'Hobby activities', chapterId: 'ch18',
    textbookRef: { volume: 1, page: 221 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-geot', kind: 'grammar',
    label: '-는 것', labelEn: 'An activity as a noun', chapterId: 'ch18',
    textbookRef: { volume: 1, page: 222 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.sports-actions', kind: 'vocabulary',
    label: '운동과 동작', labelEn: 'Sports and their verbs', chapterId: 'ch18',
    textbookRef: { volume: 1, page: 224 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-kkayo-suggestion', kind: 'grammar',
    label: '-(으)ㄹ까요?', labelEn: 'Shall we…? / Shall I…?', chapterId: 'ch18',
    textbookRef: { volume: 1, page: 225 }, prerequisiteIds: [],
  },
  {
    id: 'culture.leisure-in-korea', kind: 'culture',
    label: '한국의 여가 활동', labelEn: 'Leisure activities in Korea', chapterId: 'ch18',
    textbookRef: { volume: 1, page: 227 }, prerequisiteIds: ['vocabulary.hobby-activities', 'vocabulary.sports-actions'],
  },
]
