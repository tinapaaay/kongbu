import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch24')
const euryeogo = { conceptId: 'grammar.euryeogo-purpose', ending: '-(으)려고' }
const myeonDoeda = { conceptId: 'grammar.eu-myeon-doeda', ending: '-(으)면 되다' }

/** Original draft practice; pending teacher review. */
export const chapter24Drills: Drill[] = [
  make({ ...euryeogo, id: 'ch24-d001', base: '사다', answer: '사려고', meaning: 'in order to buy', wrong: ['사으려고', '살려고', '사러고'], explanation: 'The stem 사 ends in a vowel, so add 려고.' }),
  make({ ...euryeogo, id: 'ch24-d002', base: '받다', answer: '받으려고', meaning: 'in order to receive', wrong: ['받려고', '받아려고', '받을려고'], explanation: 'The stem 받 ends in a consonant, so add 으려고.' }),
  make({ ...euryeogo, id: 'ch24-d003', base: '앉다', answer: '앉으려고', meaning: 'in order to sit', wrong: ['앉려고', '앉아려고', '안으려고'], explanation: 'The stem 앉 ends in a consonant, so add 으려고. Keep the whole ending ㄵ.' }),
  make({ ...euryeogo, id: 'ch24-d004', base: '살다', answer: '살려고', meaning: 'in order to live', wrong: ['살으려고', '사려고', '살아려고'], explanation: 'A stem ending in ㄹ takes 려고 with no 으, and ㄹ stays: 살려고. (사려고 is from 사다, to buy.)' }),
  make({ ...euryeogo, id: 'ch24-d005', base: '걷다', answer: '걸으려고', meaning: 'in order to walk', wrong: ['걷으려고', '걷려고', '걸려고'], explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel, and 으 stays: 걸으려고.' }),
  make({ ...euryeogo, id: 'ch24-d006', base: '돕다', answer: '도우려고', meaning: 'in order to help', wrong: ['돕으려고', '돕려고', '도와려고'], explanation: 'In 돕다, ㅂ changes to 우 before 으. Then add 려고: 도우려고.' }),
  make({ ...euryeogo, id: 'ch24-d007', base: '쓰다', answer: '쓰려고', meaning: 'in order to write or use', wrong: ['써려고', '쓰으려고', '쓸려고'], explanation: 'The stem 쓰 ends in a vowel, so add 려고. 써 is only for -아요/어요 forms.' }),
  make({ ...euryeogo, id: 'ch24-d008', base: '신청하다', answer: '신청하려고', meaning: 'in order to apply', wrong: ['신청해려고', '신청하으려고', '신청할려고'], explanation: 'Add 려고 to 하, not 해: 신청하려고.' }),
  make({ ...myeonDoeda, id: 'ch24-d009', base: '타다', answer: '타면 돼요', meaning: 'you just need to ride it', wrong: ['타으면 돼요', '탄면 돼요', '타서 돼요'], explanation: 'The stem 타 ends in a vowel, so add 면 돼요.' }),
  make({ ...myeonDoeda, id: 'ch24-d010', base: '씻다', answer: '씻으면 돼요', meaning: 'you just need to wash it', wrong: ['씻면 돼요', '씻어면 돼요', '씨으면 돼요'], explanation: 'The stem 씻 ends in a consonant, so add 으면 돼요. ㅅ does not drop in 씻다.' }),
  make({ ...myeonDoeda, id: 'ch24-d011', base: '찾다', answer: '찾으면 돼요', meaning: 'you just need to find it', wrong: ['찾면 돼요', '찾아면 돼요', '찾는면 돼요'], explanation: 'The stem 찾 ends in a consonant, so add 으면 돼요.' }),
  make({ ...myeonDoeda, id: 'ch24-d012', base: '팔다', answer: '팔면 돼요', meaning: 'you just need to sell it', wrong: ['팔으면 돼요', '파면 돼요', '팔아면 돼요'], explanation: 'A stem ending in ㄹ takes 면 with no 으, and ㄹ stays: 팔면 돼요.' }),
  make({ ...myeonDoeda, id: 'ch24-d013', base: '듣다', answer: '들으면 돼요', meaning: 'you just need to listen', wrong: ['듣으면 돼요', '듣면 돼요', '들면 돼요'], explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel, and 으 stays: 들으면 돼요. (들면 is from 들다, to lift.)' }),
  make({ ...myeonDoeda, id: 'ch24-d014', base: '굽다', answer: '구우면 돼요', meaning: 'you just need to grill or bake it', wrong: ['굽으면 돼요', '굽면 돼요', '구워면 돼요'], explanation: 'In 굽다, ㅂ changes to 우 before 으. Then add 면 돼요: 구우면 돼요.' }),
  make({ ...myeonDoeda, id: 'ch24-d015', base: '바꾸다', answer: '바꾸면 돼요', meaning: 'you just need to change it', wrong: ['바꿔면 돼요', '바꾸으면 돼요', '바꾼면 돼요'], explanation: 'The stem 바꾸 ends in a vowel, so add 면 돼요. 바꿔 is only for -아요/어요 forms.' }),
  make({ ...myeonDoeda, id: 'ch24-d016', base: '확인하다', answer: '확인하면 돼요', meaning: 'you just need to check it', wrong: ['확인해면 돼요', '확인하으면 돼요', '확인한면 돼요'], explanation: 'Add 면 돼요 to 하, not 해: 확인하면 돼요.' }),
]
