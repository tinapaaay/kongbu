import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.ship-painting', kind: 'vocabulary',
    label: '선박 도장 관련 어휘', labelEn: 'Ship painting',
    chapterId: 'ch48', textbookRef: { volume: 2, page: 187 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.a-eojida', kind: 'grammar',
    label: '-아지다/어지다', labelEn: 'Become, get',
    chapterId: 'ch48', textbookRef: { volume: 2, page: 188 }, prerequisiteIds: [],
  },
  {
    id: 'vocabulary.scaffolding', kind: 'vocabulary',
    label: '강관 비계 설치 관련 어휘', labelEn: 'Steel pipe scaffolding',
    chapterId: 'ch48', textbookRef: { volume: 2, page: 190 }, prerequisiteIds: [],
  },
  {
    id: 'grammar.deokbune', kind: 'grammar',
    label: '-는/(으)ㄴ 덕분에', labelEn: 'Thanks to',
    chapterId: 'ch48', textbookRef: { volume: 2, page: 191 }, prerequisiteIds: [],
  },
  {
    id: 'culture.shipbuilding', kind: 'culture',
    label: '한국의 조선업', labelEn: 'Korea’s shipbuilding industry',
    chapterId: 'ch48', textbookRef: { volume: 2, page: 193 }, prerequisiteIds: [],
  },
]
