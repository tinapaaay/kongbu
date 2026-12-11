import type { Concept } from '../schemas'

/** Draft Chapter 6 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.clock-hours', kind: 'vocabulary', label: '시', labelEn: 'Hours (한 시, 두 시 …)', chapterId: 'ch6', textbookRef: { volume: 1, page: 101 }, prerequisiteIds: [] },
  { id: 'vocabulary.clock-minutes', kind: 'vocabulary', label: '분', labelEn: 'Minutes (오 분, 십 분 …)', chapterId: 'ch6', textbookRef: { volume: 1, page: 101 }, prerequisiteIds: ['vocabulary.sino-korean-numbers'] },
  { id: 'vocabulary.times-of-day', kind: 'vocabulary', label: '아침·점심·저녁', labelEn: 'Times of day', chapterId: 'ch6', textbookRef: { volume: 1, page: 101 }, prerequisiteIds: [] },
  { id: 'vocabulary.daily-routine-verbs', kind: 'vocabulary', label: '일과', labelEn: 'Daily routine verbs', chapterId: 'ch6', textbookRef: { volume: 1, page: 104 }, prerequisiteIds: [] },
  { id: 'vocabulary.workplace-spots', kind: 'vocabulary', label: '휴게실·매점·공원', labelEn: 'Places around work', chapterId: 'ch6', textbookRef: { volume: 1, page: 104 }, prerequisiteIds: [] },
  { id: 'grammar.seumnida-formal', kind: 'grammar', label: '-(스)ㅂ니다, -(스)ㅂ니까?', labelEn: 'Formal polite ending', chapterId: 'ch6', textbookRef: { volume: 1, page: 102 }, prerequisiteIds: ['grammar.imnida', 'grammar.a-eoyo-polite'] },
  { id: 'grammar.eseo-place', kind: 'grammar', label: '에서', labelEn: 'Where an action happens', chapterId: 'ch6', textbookRef: { volume: 1, page: 105 }, prerequisiteIds: ['grammar.e-location'] },
  { id: 'culture.office-workday', kind: 'culture', label: '직장인의 하루', labelEn: 'A Korean workday', chapterId: 'ch6', textbookRef: { volume: 1, page: 107 }, prerequisiteIds: [] },
]
