import type { Concept } from '../schemas'

/** Original draft content; pending Korean teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.food-tastes',
    kind: 'vocabulary',
    label: '음식의 맛',
    labelEn: 'Food tastes',
    chapterId: 'ch19',
    textbookRef: {
      volume: 1,
      page: 231
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.a-eo-boda-try',
    kind: 'grammar',
    label: '-아/어 보다',
    labelEn: 'Try doing something',
    chapterId: 'ch19',
    textbookRef: {
      volume: 1,
      page: 232
    },
    prerequisiteIds: []
  },
  {
    id: 'vocabulary.cooking-methods',
    kind: 'vocabulary',
    label: '재료 및 조리법',
    labelEn: 'Ingredients and cooking methods',
    chapterId: 'ch19',
    textbookRef: {
      volume: 1,
      page: 234
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.a-eoseo-sequence',
    kind: 'grammar',
    label: '-아서/어서 (순차)',
    labelEn: 'Linked actions in sequence',
    chapterId: 'ch19',
    textbookRef: {
      volume: 1,
      page: 235
    },
    prerequisiteIds: []
  },
  {
    id: 'culture.special-occasion-food',
    kind: 'culture',
    label: '특별한 날 먹는 음식',
    labelEn: 'Food for special occasions',
    chapterId: 'ch19',
    textbookRef: {
      volume: 1,
      page: 237
    },
    prerequisiteIds: []
  }
]
