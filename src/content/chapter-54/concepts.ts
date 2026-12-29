import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.safety-health-rules', kind: 'vocabulary',
    label: '안전 및 보건 수칙', labelEn: 'Safety and health rules',
    chapterId: 'ch54', textbookRef: { volume: 2, page: 247 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.dorok-hada', kind: 'grammar',
    label: '-도록 하다', labelEn: 'Make sure to, see to it that',
    chapterId: 'ch54', textbookRef: { volume: 2, page: 248 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.accident-prevention', kind: 'vocabulary',
    label: '산업 재해 예방을 위한 준수 사항', labelEn: 'Preventing accidents at work',
    chapterId: 'ch54', textbookRef: { volume: 2, page: 250 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.gi-wihae', kind: 'grammar',
    label: '-기 위해', labelEn: 'In order to',
    chapterId: 'ch54', textbookRef: { volume: 2, page: 251 }, prerequisiteIds: [],
  },
  {
    id: 'culture.evacuation-signs', kind: 'culture',
    label: '대피로 표지', labelEn: 'Evacuation route signs',
    chapterId: 'ch54', textbookRef: { volume: 2, page: 253 }, prerequisiteIds: [],
  },
]
