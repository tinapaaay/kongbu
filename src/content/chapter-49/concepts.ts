import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.tunnel-facilities', kind: 'vocabulary',
    label: '갱도 시설 관련 어휘', labelEn: 'Tunnel facilities',
    chapterId: 'ch49', textbookRef: { volume: 2, page: 197 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.deon-modifier', kind: 'grammar',
    label: '-던', labelEn: 'Used to, was …-ing (before a noun)',
    chapterId: 'ch49', textbookRef: { volume: 2, page: 198 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.mining-transport', kind: 'vocabulary',
    label: '채광 및 광석 운반 작업 관련 어휘', labelEn: 'Mining and moving ore',
    chapterId: 'ch49', textbookRef: { volume: 2, page: 200 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neurago', kind: 'grammar',
    label: '-느라고', labelEn: 'Because I was busy …-ing',
    chapterId: 'ch49', textbookRef: { volume: 2, page: 201 }, prerequisiteIds: [],
  },
  {
    id: 'culture.connecting-wires', kind: 'culture',
    label: '전선 접속 방법', labelEn: 'Connecting electric wires',
    chapterId: 'ch49', textbookRef: { volume: 2, page: 203 }, prerequisiteIds: [],
  },
]
