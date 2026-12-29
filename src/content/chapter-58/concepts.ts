import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.working-conditions', kind: 'vocabulary',
    label: '근로 조건 관련 어휘', labelEn: 'Working conditions',
    chapterId: 'ch58', textbookRef: { volume: 2, page: 287 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.ppunman-anira', kind: 'grammar',
    label: '뿐만 아니라', labelEn: 'Not only … but also',
    chapterId: 'ch58', textbookRef: { volume: 2, page: 288 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.pay-stub', kind: 'vocabulary',
    label: '급여 명세서 관련 어휘', labelEn: 'Pay stubs',
    chapterId: 'ch58', textbookRef: { volume: 2, page: 290 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eumyeon-joketda', kind: 'grammar',
    label: '-(으)면 좋겠다', labelEn: 'I hope, I wish',
    chapterId: 'ch58', textbookRef: { volume: 2, page: 291 }, prerequisiteIds: [],
  },
  {
    id: 'culture.standard-labor-contract', kind: 'culture',
    label: '표준근로계약서', labelEn: 'The standard labor contract',
    chapterId: 'ch58', textbookRef: { volume: 2, page: 293 }, prerequisiteIds: [],
  },
]
