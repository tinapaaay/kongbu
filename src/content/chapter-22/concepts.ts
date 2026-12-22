import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.pharmacy-symptoms',
    kind: 'vocabulary',
    label: '증상 관련 어휘 2',
    labelEn: 'Symptoms 2',
    chapterId: 'ch22',
    textbookRef: {
      volume: 1,
      page: 261
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.eu-nikka-reason',
    kind: 'grammar',
    label: '-(으)니까',
    labelEn: 'Reasons for advice and suggestions',
    chapterId: 'ch22',
    textbookRef: {
      volume: 1,
      page: 262
    },
    prerequisiteIds: []
  },
  {
    id: 'vocabulary.medicines-and-treatments',
    kind: 'vocabulary',
    label: '의약품 및 치료법',
    labelEn: 'Medications and treatments',
    chapterId: 'ch22',
    textbookRef: {
      volume: 1,
      page: 264
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.eun-hue-after',
    kind: 'grammar',
    label: '-(으)ㄴ 후에',
    labelEn: 'After doing something',
    chapterId: 'ch22',
    textbookRef: {
      volume: 1,
      page: 265
    },
    prerequisiteIds: []
  },
  {
    id: 'culture.buying-medicine',
    kind: 'culture',
    label: '의약품 구입',
    labelEn: 'Purchasing medications',
    chapterId: 'ch22',
    textbookRef: {
      volume: 1,
      page: 267
    },
    prerequisiteIds: []
  }
]
