import type { Concept } from '../schemas'

/** Draft Chapter 7 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.seasons', kind: 'vocabulary', label: '계절', labelEn: 'The four seasons', chapterId: 'ch7', textbookRef: { volume: 1, page: 111 }, prerequisiteIds: [] },
  { id: 'vocabulary.season-temperatures', kind: 'vocabulary', label: '따뜻하다·덥다·시원하다·춥다', labelEn: 'Warm, hot, cool, cold', chapterId: 'ch7', textbookRef: { volume: 1, page: 111 }, prerequisiteIds: [] },
  { id: 'vocabulary.describing-words', kind: 'vocabulary', label: '쉽다·어렵다·너무·조금', labelEn: 'Describing things', chapterId: 'ch7', textbookRef: { volume: 1, page: 111 }, prerequisiteIds: [] },
  { id: 'vocabulary.weather', kind: 'vocabulary', label: '날씨', labelEn: 'Weather', chapterId: 'ch7', textbookRef: { volume: 1, page: 114 }, prerequisiteIds: [] },
  { id: 'vocabulary.degree-words', kind: 'vocabulary', label: '많이·정말·별로', labelEn: 'Much, really, not really', chapterId: 'ch7', textbookRef: { volume: 1, page: 114 }, prerequisiteIds: [] },
  { id: 'grammar.b-irregular', kind: 'grammar', label: "'ㅂ' 불규칙", labelEn: 'ㅂ irregular words', chapterId: 'ch7', textbookRef: { volume: 1, page: 112 }, prerequisiteIds: ['grammar.a-eoyo-polite'] },
  { id: 'grammar.an-negation', kind: 'grammar', label: '안', labelEn: 'Saying not with 안', chapterId: 'ch7', textbookRef: { volume: 1, page: 115 }, prerequisiteIds: ['grammar.a-eoyo-polite'] },
  { id: 'culture.korean-seasons', kind: 'culture', label: '한국의 날씨', labelEn: 'Weather through Korea’s year', chapterId: 'ch7', textbookRef: { volume: 1, page: 117 }, prerequisiteIds: [] },
]
