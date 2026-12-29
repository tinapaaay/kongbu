import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.dredging', kind: 'vocabulary',
    label: '준설 관련 어휘', labelEn: 'Dredging',
    chapterId: 'ch44', textbookRef: { volume: 2, page: 147 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ayaget', kind: 'grammar',
    label: '-아야겠/어야겠-', labelEn: 'I’d better, I’ll have to',
    chapterId: 'ch44', textbookRef: { volume: 2, page: 148 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.water-sewage-works', kind: 'vocabulary',
    label: '상하수도 시공 관련 어휘', labelEn: 'Water supply and sewage work',
    chapterId: 'ch44', textbookRef: { volume: 2, page: 150 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.dorok', kind: 'grammar',
    label: '-도록', labelEn: 'So that',
    chapterId: 'ch44', textbookRef: { volume: 2, page: 151 }, prerequisiteIds: [],
  },
  {
    id: 'culture.large-scale-projects', kind: 'culture',
    label: '한국의 대규모 토목 공사', labelEn: 'Korea’s large-scale civil engineering',
    chapterId: 'ch44', textbookRef: { volume: 2, page: 153 }, prerequisiteIds: [],
  },
]
