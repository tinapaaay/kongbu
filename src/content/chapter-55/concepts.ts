import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.safety-equipment', kind: 'vocabulary',
    label: '안전 장비', labelEn: 'Safety equipment',
    chapterId: 'ch55', textbookRef: { volume: 2, page: 257 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neun-daero', kind: 'grammar',
    label: '-는/(으)ㄴ 대로', labelEn: 'As, the way that',
    chapterId: 'ch55', textbookRef: { volume: 2, page: 258 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.hygiene-equipment', kind: 'vocabulary',
    label: '안전ㆍ위생 장비', labelEn: 'Safety and hygiene equipment',
    chapterId: 'ch55', textbookRef: { volume: 2, page: 260 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-tenikka', kind: 'grammar',
    label: '-(으)ㄹ 테니까', labelEn: 'I’ll …, so / It’ll probably …, so',
    chapterId: 'ch55', textbookRef: { volume: 2, page: 261 }, prerequisiteIds: [],
  },
  {
    id: 'culture.mandatory-signs', kind: 'culture',
    label: '지시 표지(강제행동 표지)', labelEn: 'Mandatory action signs',
    chapterId: 'ch55', textbookRef: { volume: 2, page: 263 }, prerequisiteIds: [],
  },
]
