import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.postal-mail', kind: 'vocabulary',
    label: '우편 관련 어휘', labelEn: 'Postal mail',
    chapterId: 'ch23', textbookRef: { volume: 1, page: 271 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.neunde-background', kind: 'grammar',
    label: '-는데/(으)ㄴ데(배경)', labelEn: 'Giving background',
    chapterId: 'ch23', textbookRef: { volume: 1, page: 272 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.post-office-tasks', kind: 'vocabulary',
    label: '우체국 업무 관련 어휘', labelEn: 'At the post office',
    chapterId: 'ch23', textbookRef: { volume: 1, page: 274 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.jiyo-confirmation', kind: 'grammar',
    label: '-지요?', labelEn: 'Checking what you know (right?)',
    chapterId: 'ch23', textbookRef: { volume: 1, page: 275 }, prerequisiteIds: [],
  },
  {
    id: 'culture.postal-services', kind: 'culture',
    label: '한국의 우체국 서비스', labelEn: 'Korean postal services',
    chapterId: 'ch23', textbookRef: { volume: 1, page: 277 }, prerequisiteIds: [],
  },
]
