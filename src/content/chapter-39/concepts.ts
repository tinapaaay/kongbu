import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.metalwork-tools', kind: 'vocabulary',
    label: '작업용 공구 관련 어휘', labelEn: 'Workplace tools',
    chapterId: 'ch39', textbookRef: { volume: 2, page: 97 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eurago-hada', kind: 'grammar',
    label: '-(으)라고 하다', labelEn: 'Someone tells you to …',
    chapterId: 'ch39', textbookRef: { volume: 2, page: 98 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.cutting-welding', kind: 'vocabulary',
    label: '절단 및 용접 관련 어휘', labelEn: 'Cutting and welding',
    chapterId: 'ch39', textbookRef: { volume: 2, page: 100 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.gi-jeone', kind: 'grammar',
    label: '-기 전에', labelEn: 'Before doing',
    chapterId: 'ch39', textbookRef: { volume: 2, page: 101 }, prerequisiteIds: [],
  },
  {
    id: 'culture.grinder-safety', kind: 'culture',
    label: '그라인더 사용 시 주의 사항', labelEn: 'Using a grinder safely',
    chapterId: 'ch39', textbookRef: { volume: 2, page: 103 }, prerequisiteIds: [],
  },
]
