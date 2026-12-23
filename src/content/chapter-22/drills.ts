import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'
const make = drillMaker('ch22')

/** Original draft practice; pending teacher review. */
export const chapter22Drills: Drill[] = [
make({
  id: 'ch22-d001',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '있다',
  ending: '-(으)니까',
  answer: '있으니까',
  meaning: 'because there is',
  wrong: [
    '있니까',
    '있아니까',
    '있은니까'
  ],
  explanation: 'The stem 있 ends in a consonant, so add 으니까.'
}),
make({
  id: 'ch22-d002',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '졸리다',
  ending: '-(으)니까',
  answer: '졸리니까',
  meaning: 'because someone feels drowsy',
  wrong: [
    '졸려니까',
    '졸리으니까',
    '졸린니까'
  ],
  explanation: 'The stem 졸리 ends in a vowel, so add 니까 directly.'
}),
make({
  id: 'ch22-d003',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '아프다',
  ending: '-(으)니까',
  answer: '아프니까',
  meaning: 'because it hurts',
  wrong: [
    '아파니까',
    '아프으니까',
    '아픈니까'
  ],
  explanation: 'The stem 아프 ends in a vowel, so add 니까. It changes to 아파 only before 아/어 endings.'
}),
make({
  id: 'ch22-d004',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '위험하다',
  ending: '-(으)니까',
  answer: '위험하니까',
  meaning: 'because it is dangerous',
  wrong: [
    '위험해니까',
    '위험하으니까',
    '위험한니까'
  ],
  explanation: 'A 하다 stem ends in a vowel, so add 니까 to 하, not 해.'
}),
make({
  id: 'ch22-d005',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '덥다',
  ending: '-(으)니까',
  answer: '더우니까',
  meaning: 'because it is hot',
  wrong: [
    '덥으니까',
    '덥니까',
    '더워니까'
  ],
  explanation: 'In 덥다, ㅂ changes to 우 before 으니까, giving 더우니까.'
}),
make({
  id: 'ch22-d006',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '듣다',
  ending: '-(으)니까',
  answer: '들으니까',
  meaning: 'because someone listens',
  wrong: [
    '듣으니까',
    '듣니까',
    '들니까'
  ],
  explanation: 'In 듣다, ㄷ changes to ㄹ before 으. Keep 으: 들으니까.'
}),
make({
  id: 'ch22-d007',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '만들다',
  ending: '-(으)니까',
  answer: '만드니까',
  meaning: 'because someone makes',
  wrong: [
    '만들니까',
    '만들으니까',
    '만드으니까'
  ],
  explanation: 'The stem 만들 ends in ㄹ. Drop ㄹ and add 니까.'
}),
make({
  id: 'ch22-d008',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  base: '붓다',
  ending: '-(으)니까',
  answer: '부으니까',
  meaning: 'because it is swollen',
  wrong: [
    '붓으니까',
    '붓니까',
    '부니까'
  ],
  explanation: 'In 붓다, ㅅ drops before 으니까, but 으 stays: 부으니까.'
}),
make({
  id: 'ch22-d009',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '먹다',
  ending: '-(으)ㄴ 후에',
  answer: '먹은 후에',
  meaning: 'after eating',
  wrong: [
    '먹는 후에',
    '먹을 후에',
    '먹어 후에'
  ],
  explanation: 'The stem 먹 ends in a consonant, so add 은 후에.'
}),
make({
  id: 'ch22-d010',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '바르다',
  ending: '-(으)ㄴ 후에',
  answer: '바른 후에',
  meaning: 'after applying',
  wrong: [
    '발라 후에',
    '바르은 후에',
    '바를 후에'
  ],
  explanation: 'The stem 바르 ends in a vowel, so add ㄴ 후에.'
}),
make({
  id: 'ch22-d011',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '붙이다',
  ending: '-(으)ㄴ 후에',
  answer: '붙인 후에',
  meaning: 'after attaching',
  wrong: [
    '붙은 후에',
    '붙여 후에',
    '붙일 후에'
  ],
  explanation: 'The stem 붙이 ends in a vowel, so add ㄴ 후에. Keep 이.'
}),
make({
  id: 'ch22-d012',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '감다',
  ending: '-(으)ㄴ 후에',
  answer: '감은 후에',
  meaning: 'after wrapping',
  wrong: [
    '감는 후에',
    '간 후에',
    '감을 후에'
  ],
  explanation: 'The stem 감 ends in a consonant, so add 은 후에.'
}),
make({
  id: 'ch22-d013',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '소독하다',
  ending: '-(으)ㄴ 후에',
  answer: '소독한 후에',
  meaning: 'after disinfecting',
  wrong: [
    '소독해 후에',
    '소독하은 후에',
    '소독할 후에'
  ],
  explanation: 'A 하다 stem ends in a vowel, so 하 plus ㄴ becomes 한 후에.'
}),
make({
  id: 'ch22-d014',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '만들다',
  ending: '-(으)ㄴ 후에',
  answer: '만든 후에',
  meaning: 'after making',
  wrong: [
    '만들은 후에',
    '만들 후에',
    '만드는 후에'
  ],
  explanation: 'The stem 만들 ends in ㄹ. Drop ㄹ and add ㄴ 후에.'
}),
make({
  id: 'ch22-d015',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '듣다',
  ending: '-(으)ㄴ 후에',
  answer: '들은 후에',
  meaning: 'after listening',
  wrong: [
    '듣은 후에',
    '든 후에',
    '듣는 후에'
  ],
  explanation: 'In 듣다, ㄷ changes to ㄹ before 은: 들은 후에.'
}),
make({
  id: 'ch22-d016',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  base: '씻다',
  ending: '-(으)ㄴ 후에',
  answer: '씻은 후에',
  meaning: 'after washing',
  wrong: [
    '씨은 후에',
    '씻는 후에',
    '씻을 후에'
  ],
  explanation: '씻다 is regular, so ㅅ stays before 은 후에.'
}),
]
