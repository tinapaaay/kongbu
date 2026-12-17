import type { Concept } from '../schemas'

/** Original draft content; pending teacher review. */
export const concepts: Concept[] = [
  {
    id: 'vocabulary.internet-use',
    kind: 'vocabulary',
    label: '인터넷 관련 어휘',
    labelEn: 'Internet',
    chapterId: 'ch20',
    textbookRef: {
      volume: 1,
      page: 241
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.go-itda-progressive',
    kind: 'grammar',
    label: '-고 있다(진행)',
    labelEn: 'Actions in progress',
    chapterId: 'ch20',
    textbookRef: {
      volume: 1,
      page: 242
    },
    prerequisiteIds: []
  },
  {
    id: 'vocabulary.smartphone-use',
    kind: 'vocabulary',
    label: '스마트폰 관련 어휘',
    labelEn: 'Smartphones',
    chapterId: 'ch20',
    textbookRef: {
      volume: 1,
      page: 244
    },
    prerequisiteIds: []
  },
  {
    id: 'grammar.eul-laeyo-intention',
    kind: 'grammar',
    label: '-(으)ㄹ래요',
    labelEn: 'Intentions and invitations',
    chapterId: 'ch20',
    textbookRef: {
      volume: 1,
      page: 245
    },
    prerequisiteIds: []
  },
  {
    id: 'culture.delivery-apps',
    kind: 'culture',
    label: '배달 앱',
    labelEn: 'Delivery apps',
    chapterId: 'ch20',
    textbookRef: {
      volume: 1,
      page: 247
    },
    prerequisiteIds: []
  }
]
