import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch39')
const order = { conceptId: 'grammar.eurago-hada', ending: '-(으)라고 하다' }
const before = { conceptId: 'grammar.gi-jeone', ending: '-기 전에' }

/** Original draft practice; pending teacher review. */
export const chapter39Drills: Drill[] = [
  make({ ...order, id: 'ch39-d001', base: '읽다', answer: '읽으라고 했어요', meaning: 'told me to read it', wrong: ['읽라고 했어요', '읽어라고 했어요', '읽는라고 했어요'], explanation: 'The stem ends in a consonant, so add 으라고: 읽으라고 했어요.' }),
  make({ ...order, id: 'ch39-d002', base: '가다', answer: '가라고 했어요', meaning: 'told me to go', wrong: ['가으라고 했어요', '간라고 했어요', '갈라고 했어요'], explanation: 'The stem ends in a vowel, so add 라고: 가라고 했어요.' }),
  make({ ...order, id: 'ch39-d003', base: '만들다', answer: '만들라고 했어요', meaning: 'told me to make it', wrong: ['만들으라고 했어요', '만드라고 했어요', '만들어라고 했어요'], explanation: 'ㄹ stems don’t need 으: 만들라고 했어요.' }),
  make({ ...order, id: 'ch39-d004', base: '듣다', answer: '들으라고 했어요', meaning: 'told me to listen', wrong: ['듣으라고 했어요', '듣라고 했어요', '들라고 했어요'], explanation: 'ㄷ changes to ㄹ before 으: 들으라고 했어요.' }),
  make({ ...order, id: 'ch39-d005', base: '쓰다', answer: '쓰라고 했어요', meaning: 'told me to write it', wrong: ['써라고 했어요', '쓰으라고 했어요', '쓸라고 했어요'], explanation: 'The stem ends in a vowel, so add 라고: 쓰라고 했어요.' }),
  make({ ...order, id: 'ch39-d006', base: '입다', answer: '입으라고 했어요', meaning: 'told me to wear it', wrong: ['이우라고 했어요', '입라고 했어요', '입어라고 했어요'], explanation: '입다 is regular, so ㅂ stays: 입으라고 했어요.' }),
  make({ ...order, id: 'ch39-d007', base: '준비하다', answer: '준비하라고 했어요', meaning: 'told me to prepare it', wrong: ['준비해라고 했어요', '준비하으라고 했어요', '준비할라고 했어요'], explanation: '하 ends in a vowel, so add 라고: 준비하라고 했어요.' }),
  make({ ...order, id: 'ch39-d008', base: '찾다', answer: '찾으라고 했어요', meaning: 'told me to find it', wrong: ['찾라고 했어요', '찾아라고 했어요', '찾는라고 했어요'], explanation: 'The stem ends in a consonant, so add 으라고: 찾으라고 했어요.' }),
  make({ ...before, id: 'ch39-d009', base: '자다', answer: '자기 전에', meaning: 'before sleeping', wrong: ['잔 전에', '자는 전에', '잤기 전에'], explanation: 'Add 기 전에 straight to the stem: 자기 전에.' }),
  make({ ...before, id: 'ch39-d010', base: '먹다', answer: '먹기 전에', meaning: 'before eating', wrong: ['먹은 전에', '먹어기 전에', '먹었기 전에'], explanation: 'Add 기 전에 straight to the stem: 먹기 전에.' }),
  make({ ...before, id: 'ch39-d011', base: '듣다', answer: '듣기 전에', meaning: 'before listening', wrong: ['들기 전에', '들으기 전에', '들은 전에'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣기 전에.' }),
  make({ ...before, id: 'ch39-d012', base: '만들다', answer: '만들기 전에', meaning: 'before making it', wrong: ['만드기 전에', '만든 전에', '만들으기 전에'], explanation: 'Add 기 전에 straight to the stem. ㄹ stays: 만들기 전에.' }),
  make({ ...before, id: 'ch39-d013', base: '굽다', answer: '굽기 전에', meaning: 'before grilling', wrong: ['구우기 전에', '구운 전에', '구워기 전에'], explanation: 'ㅂ changes only before a vowel, so 굽 stays: 굽기 전에.' }),
  make({ ...before, id: 'ch39-d014', base: '시작하다', answer: '시작하기 전에', meaning: 'before starting', wrong: ['시작해기 전에', '시작한 전에', '시작했기 전에'], explanation: 'Add 기 전에 to 하, not 해: 시작하기 전에.' }),
  make({ ...before, id: 'ch39-d015', base: '나가다', answer: '나가기 전에', meaning: 'before going out', wrong: ['나간 전에', '나가는 전에', '나갔기 전에'], explanation: 'Add 기 전에 straight to the stem: 나가기 전에.' }),
  make({ ...before, id: 'ch39-d016', base: '쓰다', answer: '쓰기 전에', meaning: 'before using it', wrong: ['써기 전에', '쓴 전에', '쓰는 전에'], explanation: 'Add 기 전에 straight to the stem: 쓰기 전에.' }),
]
