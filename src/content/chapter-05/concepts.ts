import type { Concept } from '../schemas'

/** Draft Chapter 5 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.days-of-week', kind: 'vocabulary', label: '요일', labelEn: 'Days of the week', chapterId: 'ch5', textbookRef: { volume: 1, page: 91 }, prerequisiteIds: [] },
  { id: 'vocabulary.months-and-dates', kind: 'vocabulary', label: '월과 일', labelEn: 'Months and dates', chapterId: 'ch5', textbookRef: { volume: 1, page: 94 }, prerequisiteIds: ['vocabulary.sino-korean-numbers'] },
  { id: 'vocabulary.sino-korean-numbers', kind: 'vocabulary', label: '숫자', labelEn: 'Numbers (일, 이, 삼 …)', chapterId: 'ch5', textbookRef: { volume: 1, page: 94 }, prerequisiteIds: [] },
  { id: 'vocabulary.last-this-next', kind: 'vocabulary', label: '지난·이번·다음', labelEn: 'Last, this and next (week, month, year)', chapterId: 'ch5', textbookRef: { volume: 1, page: 94 }, prerequisiteIds: [] },
  { id: 'vocabulary.birthday-words', kind: 'vocabulary', label: '생일', labelEn: 'Birthdays', chapterId: 'ch5', textbookRef: { volume: 1, page: 94 }, prerequisiteIds: [] },
  { id: 'grammar.e-time', kind: 'grammar', label: '에(시간)', labelEn: 'When something happens', chapterId: 'ch5', textbookRef: { volume: 1, page: 92 }, prerequisiteIds: ['grammar.e-location'] },
  { id: 'grammar.at-eot-past', kind: 'grammar', label: '-았/었-', labelEn: 'Past tense', chapterId: 'ch5', textbookRef: { volume: 1, page: 95 }, prerequisiteIds: ['grammar.a-eoyo-polite'] },
  { id: 'culture.solar-lunar-calendar', kind: 'culture', label: '양력과 음력', labelEn: 'Solar and lunar calendars', chapterId: 'ch5', textbookRef: { volume: 1, page: 97 }, prerequisiteIds: [] },
]
