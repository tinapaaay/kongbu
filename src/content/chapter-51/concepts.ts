import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.hotel-supplies', kind: 'vocabulary',
    label: '호텔 비품실 물품 관련 어휘', labelEn: 'Hotel supplies',
    chapterId: 'ch51', textbookRef: { volume: 2, page: 217 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.atdaga', kind: 'grammar',
    label: '-았다가/었다가', labelEn: 'Did …, and then …',
    chapterId: 'ch51', textbookRef: { volume: 2, page: 218 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.room-cleaning', kind: 'vocabulary',
    label: '객실 정비 관련 어휘', labelEn: 'Room cleaning',
    chapterId: 'ch51', textbookRef: { volume: 2, page: 220 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.banmal', kind: 'grammar',
    label: '반말', labelEn: 'Casual speech',
    chapterId: 'ch51', textbookRef: { volume: 2, page: 221 }, prerequisiteIds: [],
  },
  {
    id: 'culture.tourist-spots', kind: 'culture',
    label: '한국의 관광지', labelEn: 'Tourist spots in Korea',
    chapterId: 'ch51', textbookRef: { volume: 2, page: 223 }, prerequisiteIds: [],
  },
]
