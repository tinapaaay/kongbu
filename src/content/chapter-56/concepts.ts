import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.fire-safety-signs', kind: 'vocabulary',
    label: '소방 장비 표지와 초기 대응', labelEn: 'Fire safety signs and first response',
    chapterId: 'ch56', textbookRef: { volume: 2, page: 267 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.eul-ppeonhada', kind: 'grammar',
    label: '-(으)ㄹ 뻔하다', labelEn: 'Almost, nearly',
    chapterId: 'ch56', textbookRef: { volume: 2, page: 268 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.emergency-response', kind: 'vocabulary',
    label: '응급 상황 대처 요령', labelEn: 'Emergency response',
    chapterId: 'ch56', textbookRef: { volume: 2, page: 270 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.jamaja', kind: 'grammar',
    label: '-자마자', labelEn: 'As soon as',
    chapterId: 'ch56', textbookRef: { volume: 2, page: 271 }, prerequisiteIds: [],
  },
  {
    id: 'culture.emergency-signs', kind: 'culture',
    label: '비상 상황 표지', labelEn: 'Emergency situation signs',
    chapterId: 'ch56', textbookRef: { volume: 2, page: 273 }, prerequisiteIds: [],
  },
]
