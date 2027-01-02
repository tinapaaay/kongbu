import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'
const make = drillMaker('ch20')

/** Original draft practice; pending teacher review. */
export const chapter20Drills: Drill[] = [
make({
  id: 'ch20-d001',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '찾다',
  ending: '-고 있다',
  answer: '찾고 있어요',
  meaning: 'am looking for',
  wrong: [
    '찾아고 있어요',
    '찾으고 있어요',
    '찾을고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d002',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '읽다',
  ending: '-고 있다',
  answer: '읽고 있어요',
  meaning: 'am reading',
  wrong: [
    '읽어고 있어요',
    '읽으고 있어요',
    '읽을고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d003',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '쓰다',
  ending: '-고 있다',
  answer: '쓰고 있어요',
  meaning: 'am writing',
  wrong: [
    '써고 있어요',
    '쓰으고 있어요',
    '쓸고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d004',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '듣다',
  ending: '-고 있다',
  answer: '듣고 있어요',
  meaning: 'am listening',
  wrong: [
    '들으고 있어요',
    '들어고 있어요',
    '듣을고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d005',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '만들다',
  ending: '-고 있다',
  answer: '만들고 있어요',
  meaning: 'am making',
  wrong: [
    '만드고 있어요',
    '만들으고 있어요',
    '만들어고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d006',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '보내다',
  ending: '-고 있다',
  answer: '보내고 있어요',
  meaning: 'am sending',
  wrong: [
    '보내어고 있어요',
    '보낼고 있어요',
    '보내으고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d007',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '저장하다',
  ending: '-고 있다',
  answer: '저장하고 있어요',
  meaning: 'am saving',
  wrong: [
    '저장해고 있어요',
    '저장하으고 있어요',
    '저장할고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d008',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  base: '배우다',
  ending: '-고 있다',
  answer: '배우고 있어요',
  meaning: 'am learning',
  wrong: [
    '배워고 있어요',
    '배우으고 있어요',
    '배울고 있어요'
  ],
  explanation: 'Remove 다 and attach 고 있어요 directly. Keep the verb stem unchanged before 고.'
}),
make({
  id: 'ch20-d009',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '보다',
  ending: '-(으)ㄹ래요',
  answer: '볼래요',
  meaning: 'I want to watch',
  wrong: [
    '보을래요',
    '보아래요',
    '보으래요'
  ],
  explanation: 'After a vowel-ending stem, add ㄹ래요: 보 → 볼래요.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d010',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '찾다',
  ending: '-(으)ㄹ래요',
  answer: '찾을래요',
  meaning: 'I want to look for',
  wrong: [
    '찾래요',
    '찾아래요',
    '찾으래요'
  ],
  explanation: 'After a consonant other than ㄹ, add 을래요.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d011',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '읽다',
  ending: '-(으)ㄹ래요',
  answer: '읽을래요',
  meaning: 'I want to read',
  wrong: [
    '읽래요',
    '읽어래요',
    '읽으래요'
  ],
  explanation: '읽 ends in a consonant other than ㄹ, so add 을래요.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d012',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '만들다',
  ending: '-(으)ㄹ래요',
  answer: '만들래요',
  meaning: 'I want to make',
  wrong: [
    '만들을래요',
    '만드을래요',
    '만들아래요'
  ],
  explanation: 'Keep the ㄹ in 만들 and add 래요, without another 을.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d013',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '듣다',
  ending: '-(으)ㄹ래요',
  answer: '들을래요',
  meaning: 'I want to listen',
  wrong: [
    '듣을래요',
    '듣래요',
    '듣으래요'
  ],
  explanation: '듣다 is ㄷ-irregular: change 듣 to 들 before 을래요.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d014',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '쓰다',
  ending: '-(으)ㄹ래요',
  answer: '쓸래요',
  meaning: 'I want to write',
  wrong: [
    '쓰을래요',
    '써래요',
    '쓰아래요'
  ],
  explanation: '쓰 ends in a vowel. Add ㄹ래요, without using the 아/어 form.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d015',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '보내다',
  ending: '-(으)ㄹ래요',
  answer: '보낼래요',
  meaning: 'I want to send',
  wrong: [
    '보내을래요',
    '보내아래요',
    '보내으래요'
  ],
  explanation: '보내 ends in a vowel, so add ㄹ래요.',
  typed: { also: [] },
}),
make({
  id: 'ch20-d016',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  base: '저장하다',
  ending: '-(으)ㄹ래요',
  answer: '저장할래요',
  meaning: 'I want to save',
  wrong: [
    '저장하을래요',
    '저장해래요',
    '저장하아래요'
  ],
  explanation: '저장하 ends in a vowel, so add ㄹ래요.',
  typed: { also: [] },
})
]
