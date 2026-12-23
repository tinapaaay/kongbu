import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const d = drillMaker('ch21')
const IF = { conceptId: 'grammar.eu-myeon-condition', ending: '-(으)면' }
const DONT = { conceptId: 'grammar.ji-maseyo-prohibition', ending: '-지 마세요' }

/** Original draft practice; pending teacher review. */
export const chapter21Drills: Drill[] = [
  d({ id: 'ch21-d001', ...IF, base: '자다', answer: '자면', meaning: 'if (someone) sleeps', wrong: ['자으면', '자아면', '잘면'], explanation: '자 ends in a vowel, so add 면 directly.' }),
  d({ id: 'ch21-d002', ...IF, base: '바쁘다', answer: '바쁘면', meaning: 'if (someone) is busy', wrong: ['바빠면', '바쁘으면', '바쁠면'], explanation: '바쁘 ends in a vowel, so add 면. The ㅡ only drops before 아/어, as in 바빠요.' }),
  d({ id: 'ch21-d003', ...IF, base: '예약하다', answer: '예약하면', meaning: 'if (someone) makes a reservation', wrong: ['예약해면', '예약하으면', '예약할면'], explanation: '하 ends in a vowel, so add 면. Don’t use the 해 form.' }),
  d({ id: 'ch21-d004', ...IF, base: '씻다', answer: '씻으면', meaning: 'if (someone) washes', wrong: ['씻면', '씻어면', '씻우면'], explanation: '씻 ends in a consonant other than ㄹ, so add 으면.' }),
  d({ id: 'ch21-d005', ...IF, base: '놀다', answer: '놀면', meaning: 'if (someone) plays', wrong: ['놀으면', '노면', '놀아면'], explanation: 'The stem ends in ㄹ. Keep it and add 면, without 으.' }),
  d({ id: 'ch21-d006', ...IF, base: '만들다', answer: '만들면', meaning: 'if (someone) makes', wrong: ['만들으면', '만드면', '만들어면'], explanation: 'The stem ends in ㄹ. Keep it and add 면, without 으.' }),
  d({ id: 'ch21-d007', ...IF, base: '맵다', answer: '매우면', meaning: 'if (something) is spicy', wrong: ['맵으면', '맵면', '매면'], explanation: 'In 맵다, ㅂ changes to 우 before 으면: 매우면.' }),
  d({ id: 'ch21-d008', ...IF, base: '듣다', answer: '들으면', meaning: 'if (someone) listens', wrong: ['듣으면', '듣면', '들면'], explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel, but 으 stays: 들으면. 들면 comes from 들다, to lift.' }),

  d({ id: 'ch21-d009', ...DONT, base: '가다', answer: '가지 마세요', meaning: 'please don’t go', wrong: ['가아지 마세요', '가으지 마세요', '갈지 마세요'], explanation: 'Remove 다 and add 지 마세요: 가지 마세요.' }),
  d({ id: 'ch21-d010', ...DONT, base: '만지다', answer: '만지지 마세요', meaning: 'please don’t touch', wrong: ['만져지 마세요', '만지 마세요', '만지으지 마세요'], explanation: 'The stem is 만지. Keep all of it, then add 지, so you hear 지 twice.' }),
  d({ id: 'ch21-d011', ...DONT, base: '찍다', answer: '찍지 마세요', meaning: 'please don’t take (a photo)', wrong: ['찍으지 마세요', '찍어지 마세요', '찍을지 마세요'], explanation: '지 attaches directly to a consonant too. Don’t add 으.' }),
  d({ id: 'ch21-d012', ...DONT, base: '듣다', answer: '듣지 마세요', meaning: 'please don’t listen', wrong: ['들지 마세요', '들으지 마세요', '들어지 마세요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays the same before 지. 들지 마세요 means “please don’t lift it.”' }),
  d({ id: 'ch21-d013', ...DONT, base: '눕다', answer: '눕지 마세요', meaning: 'please don’t lie down', wrong: ['누우지 마세요', '눕으지 마세요', '누워지 마세요'], explanation: 'ㅂ changes only before a vowel, so 눕 stays the same before 지.' }),
  d({ id: 'ch21-d014', ...DONT, base: '열다', answer: '열지 마세요', meaning: 'please don’t open', wrong: ['여지 마세요', '열으지 마세요', '열어지 마세요'], explanation: 'Keep the ㄹ in 열 and add 지 마세요.' }),
  d({ id: 'ch21-d015', ...DONT, base: '쓰다', answer: '쓰지 마세요', meaning: 'please don’t write/use', wrong: ['써지 마세요', '쓰으지 마세요', '쓸지 마세요'], explanation: '쓰 stays the same before 지. The 써 form is only for 아/어 endings.' }),
  d({ id: 'ch21-d016', ...DONT, base: '걱정하다', answer: '걱정하지 마세요', meaning: 'please don’t worry', wrong: ['걱정해지 마세요', '걱정하으지 마세요', '걱정할지 마세요'], explanation: 'For 하다 verbs, use 하지 마세요, not the 해 form.' }),
]
