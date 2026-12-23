import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch30')
const seems = { conceptId: 'grammar.neun-geot-gatda', ending: '-는/(으)ㄴ 것 같다' }
const easy = { conceptId: 'grammar.gi-swipda', ending: '-기 쉽다, 어렵다' }

/** Original draft practice; pending teacher review. */
export const chapter30Drills: Drill[] = [
  make({ ...seems, id: 'ch30-d001', base: '마시다', answer: '마시는 것 같아요', meaning: 'I think someone is drinking', wrong: ['마시으는 것 같아요', '마셔는 것 같아요', '마시다는 것 같아요'], explanation: '마시다 is a verb, so add 는 to the stem.' }),
  make({ ...seems, id: 'ch30-d002', base: '살다', answer: '사는 것 같아요', meaning: 'I think someone lives', wrong: ['살는 것 같아요', '살으는 것 같아요', '살아는 것 같아요'], explanation: '살다 is a verb ending in ㄹ. ㄹ drops before ㄴ: 사는.' }),
  make({ ...seems, id: 'ch30-d003', base: '재미있다', answer: '재미있는 것 같아요', meaning: 'I think it is fun', wrong: ['재미있은 것 같아요', '재미있으는 것 같아요', '재미있다는 것 같아요'], explanation: 'Words with 있다 take 는: 재미있는.' }),
  make({ ...seems, id: 'ch30-d004', base: '크다', answer: '큰 것 같아요', meaning: 'I think it is big', wrong: ['크은 것 같아요', '커는 것 같아요', '크다는 것 같아요'], explanation: '크다 is an adjective ending in a vowel, so add ㄴ: 큰.' }),
  make({ ...seems, id: 'ch30-d005', base: '높다', answer: '높은 것 같아요', meaning: 'I think it is high', wrong: ['높는 것 같아요', '높으는 것 같아요', '높다는 것 같아요'], explanation: '높다 is an adjective ending in a consonant, so add 은.' }),
  make({ ...seems, id: 'ch30-d006', base: '춥다', answer: '추운 것 같아요', meaning: 'I think it is cold', wrong: ['춥은 것 같아요', '추은 것 같아요', '춥는 것 같아요'], explanation: 'In 춥다, ㅂ changes to 우: 추우 + ㄴ → 추운.' }),
  make({ ...seems, id: 'ch30-d007', base: '길다', answer: '긴 것 같아요', meaning: 'I think it is long', wrong: ['길은 것 같아요', '기은 것 같아요', '길는 것 같아요'], explanation: '길다 is an adjective ending in ㄹ. ㄹ drops before ㄴ: 긴.' }),
  make({ ...seems, id: 'ch30-d008', base: '피곤하다', answer: '피곤한 것 같아요', meaning: 'I think someone is tired', wrong: ['피곤하는 것 같아요', '피곤하은 것 같아요', '피곤해는 것 같아요'], explanation: '피곤하다 is an adjective, so 하 + ㄴ → 한.' }),
  make({ ...easy, id: 'ch30-d009', base: '읽다', answer: '읽기 쉬워요', meaning: 'easy to read', wrong: ['읽으기 쉬워요', '읽어기 쉬워요', '읽는기 쉬워요'], explanation: 'Add 기 straight to the stem 읽.' }),
  make({ ...easy, id: 'ch30-d010', base: '찾다', answer: '찾기 어려워요', meaning: 'difficult to find', wrong: ['찾으기 어려워요', '찾아기 어려워요', '찾는기 어려워요'], explanation: 'Add 기 straight to the stem 찾.' }),
  make({ ...easy, id: 'ch30-d011', base: '열다', answer: '열기 쉬워요', meaning: 'easy to open', wrong: ['열으기 쉬워요', '열어기 쉬워요', '열는기 쉬워요'], explanation: 'ㄹ stays before ㄱ: 열기.' }),
  make({ ...easy, id: 'ch30-d012', base: '외우다', answer: '외우기 어려워요', meaning: 'difficult to memorize', wrong: ['외워기 어려워요', '외우으기 어려워요', '외울기 어려워요'], explanation: 'Add 기 to the stem 외우. 외워 is only for -아요/어요 forms.' }),
  make({ ...easy, id: 'ch30-d013', base: '듣다', answer: '듣기 쉬워요', meaning: 'easy to listen to', wrong: ['들으기 쉬워요', '듣으기 쉬워요', '들어기 쉬워요'], explanation: 'ㄷ changes only before a vowel. 기 starts with a consonant, so 듣 stays.' }),
  make({ ...easy, id: 'ch30-d014', base: '배우다', answer: '배우기 어려워요', meaning: 'difficult to learn', wrong: ['배워기 어려워요', '배우으기 어려워요', '배울기 어려워요'], explanation: 'Add 기 to the stem 배우.' }),
  make({ ...easy, id: 'ch30-d015', base: '이해하다', answer: '이해하기 쉬워요', meaning: 'easy to understand', wrong: ['이해해기 쉬워요', '이해하으기 쉬워요', '이해할기 쉬워요'], explanation: 'Add 기 to 하, not 해: 이해하기.' }),
  make({ ...easy, id: 'ch30-d016', base: '쓰다', answer: '쓰기 어려워요', meaning: 'difficult to use or write', wrong: ['써기 어려워요', '쓰으기 어려워요', '쓸기 어려워요'], explanation: 'Add 기 to the stem 쓰.' }),
]
