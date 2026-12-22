import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch23')
const neunde = { conceptId: 'grammar.neunde-background', ending: '-는데/(으)ㄴ데' }
const jiyo = { conceptId: 'grammar.jiyo-confirmation', ending: '-지요?' }

/** Original draft practice; pending teacher review. */
export const chapter23Drills: Drill[] = [
  make({ ...neunde, id: 'ch23-d001', base: '보내다', answer: '보내는데', meaning: 'someone sends it, and…', wrong: ['보낸데', '보내은데', '보낼데'], explanation: '보내다 is an action verb, so add 는데 to the stem.' }),
  make({ ...neunde, id: 'ch23-d002', base: '찾다', answer: '찾는데', meaning: 'someone is looking for it, and…', wrong: ['찾은데', '찾으는데', '찾아는데'], explanation: '찾다 is an action verb. Add 는데 even though the stem ends in a consonant.' }),
  make({ ...neunde, id: 'ch23-d003', base: '없다', answer: '없는데', meaning: 'there isn’t any, and…', wrong: ['없은데', '없으는데', '없어는데'], explanation: '있다 and 없다 take 는데, just like action verbs.' }),
  make({ ...neunde, id: 'ch23-d004', base: '좋다', answer: '좋은데', meaning: 'it is good, and…', wrong: ['좋는데', '좋아는데', '좋을데'], explanation: '좋다 is an adjective whose stem ends in a consonant, so add 은데.' }),
  make({ ...neunde, id: 'ch23-d005', base: '비싸다', answer: '비싼데', meaning: 'it is expensive, and…', wrong: ['비싸는데', '비싸은데', '비쌀데'], explanation: '비싸다 is an adjective whose stem ends in a vowel, so add ㄴ데.' }),
  make({ ...neunde, id: 'ch23-d006', base: '무겁다', answer: '무거운데', meaning: 'it is heavy, and…', wrong: ['무겁은데', '무겁는데', '무거은데'], explanation: 'In 무겁다, ㅂ changes to 우. Then add ㄴ데: 무거운데.' }),
  make({ ...neunde, id: 'ch23-d007', base: '멀다', answer: '먼데', meaning: 'it is far, and…', wrong: ['멀은데', '멀는데', '머는데'], explanation: '멀다 is an adjective ending in ㄹ. Drop ㄹ and add ㄴ데.' }),
  make({ ...neunde, id: 'ch23-d008', base: '만들다', answer: '만드는데', meaning: 'someone is making it, and…', wrong: ['만들는데', '만든데', '만들은데'], explanation: '만들다 is an action verb ending in ㄹ. Drop ㄹ and add 는데.' }),
  make({ ...neunde, id: 'ch23-d009', base: '필요하다', answer: '필요한데', meaning: 'it is needed, and…', wrong: ['필요하는데', '필요하은데', '필요해는데'], explanation: '필요하다 is an adjective, so 하 plus ㄴ데 becomes 한데.' }),
  make({ ...neunde, id: 'ch23-d010', base: '휴일이다', answer: '휴일인데', meaning: 'it is a holiday, and…', wrong: ['휴일이는데', '휴일이은데', '휴일는데'], explanation: 'After a noun, 이다 becomes 인데: 휴일인데.' }),
  make({ ...jiyo, id: 'ch23-d011', base: '보내다', answer: '보내지요?', meaning: 'you send it, right?', wrong: ['보내으지요?', '보내다지요?', '보내고지요?'], explanation: 'Take away 다 and add 지요 to the stem 보내.' }),
  make({ ...jiyo, id: 'ch23-d012', base: '읽다', answer: '읽지요?', meaning: 'you read it, right?', wrong: ['읽으지요?', '읽다지요?', '일지요?'], explanation: '지요 joins the stem 읽 directly. No 으 is needed after a consonant.' }),
  make({ ...jiyo, id: 'ch23-d013', base: '덥다', answer: '덥지요?', meaning: 'it is hot, isn’t it?', wrong: ['더우지요?', '덥으지요?', '더지요?'], explanation: 'ㅂ changes only before a vowel. 지요 starts with a consonant, so 덥 stays.' }),
  make({ ...jiyo, id: 'ch23-d014', base: '가깝다', answer: '가깝지요?', meaning: 'it is close, isn’t it?', wrong: ['가까우지요?', '가깝으지요?', '가까지요?'], explanation: 'Keep ㅂ before 지요: 가깝지요? It changes only before a vowel, as in 가까워요.' }),
  make({ ...jiyo, id: 'ch23-d015', base: '만들다', answer: '만들지요?', meaning: 'you make it, right?', wrong: ['만드지요?', '만들으지요?', '만들다지요?'], explanation: 'Keep ㄹ before 지요: 만들지요? It drops before 는데, but not here.' }),
  make({ ...jiyo, id: 'ch23-d016', base: '포장하다', answer: '포장하지요?', meaning: 'you pack it, right?', wrong: ['포장해지요?', '포장하으지요?', '포장하다지요?'], explanation: 'Add 지요 to 하, not 해: 포장하지요?' }),
  make({ ...jiyo, id: 'ch23-d017', base: '오늘이다', answer: '오늘이지요?', meaning: 'it is today, right?', wrong: ['오늘지요?', '오늘으지요?', '오늘이으지요?'], explanation: '오늘 ends in a consonant, so keep 이 before 지요.' }),
  make({ ...jiyo, id: 'ch23-d018', base: '받다', ending: '-았/었지요?', answer: '받았지요?', meaning: 'you received it, right?', wrong: ['받었지요?', '받아지요?', '받으았지요?'], explanation: 'For something finished, add 았 first and then 지요: 받았지요?' }),
]
