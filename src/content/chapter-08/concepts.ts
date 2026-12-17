import type { Concept } from '../schemas'

/** Draft Chapter 8 concepts. These new IDs are permanent. */
export const concepts: Concept[] = [
  { id: 'vocabulary.honorific-nouns', kind: 'vocabulary', label: '성함·댁·연세', labelEn: 'Respectful nouns', chapterId: 'ch8', textbookRef: { volume: 1, page: 121 }, prerequisiteIds: [] },
  { id: 'vocabulary.honorific-verbs', kind: 'vocabulary', label: '계시다·드시다·주무시다', labelEn: 'Respectful verbs', chapterId: 'ch8', textbookRef: { volume: 1, page: 121 }, prerequisiteIds: [] },
  { id: 'vocabulary.family-members', kind: 'vocabulary', label: '가족', labelEn: 'Family members', chapterId: 'ch8', textbookRef: { volume: 1, page: 121 }, prerequisiteIds: [] },
  { id: 'vocabulary.home-and-food-words', kind: 'vocabulary', label: '피자·마당·창문', labelEn: 'Food and home words', chapterId: 'ch8', textbookRef: { volume: 1, page: 121 }, prerequisiteIds: [] },
  { id: 'vocabulary.looks', kind: 'vocabulary', label: '외모', labelEn: 'Looks', chapterId: 'ch8', textbookRef: { volume: 1, page: 124 }, prerequisiteIds: [] },
  { id: 'vocabulary.personality', kind: 'vocabulary', label: '성격', labelEn: 'Personality', chapterId: 'ch8', textbookRef: { volume: 1, page: 124 }, prerequisiteIds: [] },
  { id: 'grammar.eusi-honorific', kind: 'grammar', label: '-(으)시-', labelEn: 'Showing respect for the person you talk about', chapterId: 'ch8', textbookRef: { volume: 1, page: 122 }, prerequisiteIds: ['grammar.a-eoyo-polite', 'grammar.seumnida-formal'] },
  { id: 'grammar.go-and', kind: 'grammar', label: '-고', labelEn: 'And, and then', chapterId: 'ch8', textbookRef: { volume: 1, page: 125 }, prerequisiteIds: ['grammar.a-eoyo-polite'] },
  { id: 'culture.honorifics-banmal', kind: 'culture', label: '높임말과 반말', labelEn: 'Polite speech and 반말', chapterId: 'ch8', textbookRef: { volume: 1, page: 127 }, prerequisiteIds: [] },
]
