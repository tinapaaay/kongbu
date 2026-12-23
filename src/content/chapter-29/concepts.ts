import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.public-place-etiquette', kind: 'vocabulary',
    label: '공공장소 예절 관련 어휘', labelEn: 'Etiquette in public places',
    chapterId: 'ch29', textbookRef: { volume: 1, page: 331 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-su-itda', kind: 'grammar',
    label: '-(으)ㄹ 수 있다, 없다', labelEn: 'Can and can’t',
    chapterId: 'ch29', textbookRef: { volume: 1, page: 332 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.disrespectful-actions', kind: 'vocabulary',
    label: '예의에 어긋난 행동', labelEn: 'Disrespectful actions',
    chapterId: 'ch29', textbookRef: { volume: 1, page: 334 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eumyeon-an-doeda', kind: 'grammar',
    label: '-(으)면 안 되다', labelEn: 'Saying something is not allowed',
    chapterId: 'ch29', textbookRef: { volume: 1, page: 335 }, prerequisiteIds: [],
  },
  {
    id: 'culture.public-life-etiquette', kind: 'culture',
    label: '공공 생활 예절', labelEn: 'Public etiquette',
    chapterId: 'ch29', textbookRef: { volume: 1, page: 337 }, prerequisiteIds: [],
  },
]
