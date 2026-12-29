import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.root-ball-wrapping', kind: 'vocabulary',
    label: '굴취 및 분 감기 관련 어휘', labelEn: 'Digging up and wrapping trees',
    chapterId: 'ch50', textbookRef: { volume: 2, page: 207 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.daga', kind: 'grammar',
    label: '-다가', labelEn: 'While doing …, then …',
    chapterId: 'ch50', textbookRef: { volume: 2, page: 208 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.logging', kind: 'vocabulary',
    label: '벌목 작업 관련 어휘', labelEn: 'Logging work',
    chapterId: 'ch50', textbookRef: { volume: 2, page: 210 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.short-quotation', kind: 'grammar',
    label: '간접 인용의 축약형', labelEn: 'Short forms of reported speech',
    chapterId: 'ch50', textbookRef: { volume: 2, page: 211 }, prerequisiteIds: [],
  },
  {
    id: 'culture.forest-resources', kind: 'culture',
    label: '한국의 산림 자원', labelEn: 'Korea’s forest resources',
    chapterId: 'ch50', textbookRef: { volume: 2, page: 213 }, prerequisiteIds: [],
  },
]
