import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch38')
const during = { conceptId: 'grammar.eumyeonseo', ending: '-(으)면서' }
const middle = { conceptId: 'grammar.neun-jungida', ending: '-는 중이다' }

/** Original draft practice; pending teacher review. */
export const chapter38Drills: Drill[] = [
  make({ ...during, id: 'ch38-d001', base: '보다', answer: '보면서', meaning: 'while watching', wrong: ['보으면서', '봐면서', '볼면서'], explanation: 'The stem ends in a vowel, so add 면서: 보면서.' }),
  make({ ...during, id: 'ch38-d002', base: '먹다', answer: '먹으면서', meaning: 'while eating', wrong: ['먹면서', '먹어면서', '먹는면서'], explanation: 'The stem ends in a consonant, so add 으면서: 먹으면서.' }),
  make({ ...during, id: 'ch38-d003', base: '만들다', answer: '만들면서', meaning: 'while making', wrong: ['만들으면서', '만드면서', '만들어면서'], explanation: 'ㄹ stems don’t need 으: 만들면서.' }),
  make({ ...during, id: 'ch38-d004', base: '듣다', answer: '들으면서', meaning: 'while listening', wrong: ['듣으면서', '듣면서', '들면서'], explanation: 'ㄷ changes to ㄹ before 으: 들으면서.' }),
  make({ ...during, id: 'ch38-d005', base: '돕다', answer: '도우면서', meaning: 'while helping', wrong: ['돕으면서', '돕면서', '도와면서'], explanation: 'ㅂ changes to 우: 도우면서.' }),
  make({ ...during, id: 'ch38-d006', base: '웃다', answer: '웃으면서', meaning: 'while smiling', wrong: ['우으면서', '웃면서', '웃어면서'], explanation: '웃다 is regular, so ㅅ stays: 웃으면서.' }),
  make({ ...during, id: 'ch38-d007', base: '운전하다', answer: '운전하면서', meaning: 'while driving', wrong: ['운전하으면서', '운전해면서', '운전할면서'], explanation: '하 ends in a vowel, so add 면서: 운전하면서.' }),
  make({ ...during, id: 'ch38-d008', base: '쓰다', answer: '쓰면서', meaning: 'while writing', wrong: ['써면서', '쓰으면서', '쓸면서'], explanation: 'The stem ends in a vowel, so add 면서: 쓰면서.' }),
  make({ ...middle, id: 'ch38-d009', base: '먹다', answer: '먹는 중이에요', meaning: 'is in the middle of eating', wrong: ['먹은 중이에요', '먹을 중이에요', '먹어 중이에요'], explanation: 'Add 는 중이다 to the verb stem: 먹는 중이에요.' }),
  make({ ...middle, id: 'ch38-d010', base: '만들다', answer: '만드는 중이에요', meaning: 'is in the middle of making it', wrong: ['만들는 중이에요', '만든 중이에요', '만들 중이에요'], explanation: 'ㄹ drops before 는: 만드는 중이에요.' }),
  make({ ...middle, id: 'ch38-d011', base: '자다', answer: '자는 중이에요', meaning: 'is sleeping right now', wrong: ['잔 중이에요', '잘 중이에요', '자 중이에요'], explanation: 'Add 는 중이다 to the verb stem: 자는 중이에요.' }),
  make({ ...middle, id: 'ch38-d012', base: '듣다', answer: '듣는 중이에요', meaning: 'is listening right now', wrong: ['들는 중이에요', '들은 중이에요', '들으는 중이에요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣는 중이에요.' }),
  make({ ...middle, id: 'ch38-d013', base: '굽다', answer: '굽는 중이에요', meaning: 'is in the middle of grilling', wrong: ['구우는 중이에요', '구운 중이에요', '구워는 중이에요'], explanation: 'ㅂ changes only before a vowel, so 굽 stays: 굽는 중이에요.' }),
  make({ ...middle, id: 'ch38-d014', base: '열다', answer: '여는 중이에요', meaning: 'is in the middle of opening it', wrong: ['열는 중이에요', '연 중이에요', '열으는 중이에요'], explanation: 'ㄹ drops before 는: 여는 중이에요.' }),
  make({ ...middle, id: 'ch38-d015', base: '청소하다', answer: '청소하는 중이에요', meaning: 'is in the middle of cleaning', wrong: ['청소해는 중이에요', '청소한 중이에요', '청소할 중이에요'], explanation: 'Add 는 중이다 to 하, not 해: 청소하는 중이에요.' }),
  make({ ...middle, id: 'ch38-d016', base: '찾다', answer: '찾는 중이에요', meaning: 'is looking for it right now', wrong: ['찾은 중이에요', '찾아는 중이에요', '찾을 중이에요'], explanation: 'Add 는 중이다 to the verb stem: 찾는 중이에요.' }),
]
