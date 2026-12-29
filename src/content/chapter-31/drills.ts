import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch31')
const looks = { conceptId: 'grammar.a-eo-boida', ending: '-아/어 보이다' }
const how = { conceptId: 'grammar.ge-adverb', ending: '-게' }

/** Original draft practice; pending teacher review. */
export const chapter31Drills: Drill[] = [
  make({ ...looks, id: 'ch31-d001', base: '작다', answer: '작아 보여요', meaning: 'looks small', wrong: ['작어 보여요', '작 보여요', '작은 보여요'], explanation: 'The stem vowel is ㅏ, so add 아: 작아 보여요.' }),
  make({ ...looks, id: 'ch31-d002', base: '길다', answer: '길어 보여요', meaning: 'looks long', wrong: ['길아 보여요', '기어 보여요', '긴 보여요'], explanation: 'The stem vowel is ㅣ, so add 어. ㄹ stays before a vowel: 길어 보여요.' }),
  make({ ...looks, id: 'ch31-d003', base: '비싸다', answer: '비싸 보여요', meaning: 'looks expensive', wrong: ['비싸어 보여요', '비싼 보여요', '비써 보여요'], explanation: '비싸 + 아 joins into 비싸, as in 비싸요.' }),
  make({ ...looks, id: 'ch31-d004', base: '예쁘다', answer: '예뻐 보여요', meaning: 'looks pretty', wrong: ['예쁘어 보여요', '예빠 보여요', '예쁘 보여요'], explanation: 'ㅡ drops and ㅖ comes before it, so add 어: 예뻐 보여요.' }),
  make({ ...looks, id: 'ch31-d005', base: '바쁘다', answer: '바빠 보여요', meaning: 'looks busy', wrong: ['바뻐 보여요', '바쁘어 보여요', '바쁘 보여요'], explanation: 'ㅡ drops and ㅏ comes before it, so add 아: 바빠 보여요.' }),
  make({ ...looks, id: 'ch31-d006', base: '춥다', answer: '추워 보여요', meaning: 'looks cold', wrong: ['춥어 보여요', '추어 보여요', '추운 보여요'], explanation: 'ㅂ changes to 우 before a vowel: 추우 + 어 → 추워 보여요.' }),
  make({ ...looks, id: 'ch31-d007', base: '재미있다', answer: '재미있어 보여요', meaning: 'looks fun', wrong: ['재미있아 보여요', '재미있는 보여요', '재미있 보여요'], explanation: 'The last stem vowel is ㅣ, so add 어: 재미있어 보여요.' }),
  make({ ...looks, id: 'ch31-d008', base: '따뜻하다', answer: '따뜻해 보여요', meaning: 'looks warm', wrong: ['따뜻하 보여요', '따뜻하아 보여요', '따뜻한 보여요'], explanation: '하다 becomes 해: 따뜻해 보여요.' }),
  make({ ...how, id: 'ch31-d009', base: '작다', answer: '작게', meaning: 'small, in a small way', wrong: ['작아게', '작으게', '작은게'], explanation: 'Add 게 straight to the stem 작.' }),
  make({ ...how, id: 'ch31-d010', base: '크다', answer: '크게', meaning: 'big, loudly', wrong: ['커게', '크어게', '큰게'], explanation: 'Add 게 to the stem 크. 커 is only for -아요/어요 forms.' }),
  make({ ...how, id: 'ch31-d011', base: '길다', answer: '길게', meaning: 'long, for a long time', wrong: ['기게', '길으게', '길어게'], explanation: 'ㄹ stays before ㄱ: 길게.' }),
  make({ ...how, id: 'ch31-d012', base: '맵다', answer: '맵게', meaning: 'spicy, in a spicy way', wrong: ['매워게', '매우게', '맵으게'], explanation: 'ㅂ changes only before a vowel. 게 starts with a consonant, so 맵 stays.' }),
  make({ ...how, id: 'ch31-d013', base: '즐겁다', answer: '즐겁게', meaning: 'happily, enjoyably', wrong: ['즐거워게', '즐거우게', '즐거운게'], explanation: 'ㅂ changes only before a vowel, so 즐겁 stays: 즐겁게.' }),
  make({ ...how, id: 'ch31-d014', base: '예쁘다', answer: '예쁘게', meaning: 'prettily, nicely', wrong: ['예뻐게', '예쁘어게', '예쁜게'], explanation: 'Add 게 to the stem 예쁘.' }),
  make({ ...how, id: 'ch31-d015', base: '친절하다', answer: '친절하게', meaning: 'kindly', wrong: ['친절해게', '친절한게', '친절하으게'], explanation: 'Add 게 to 하, not 해: 친절하게.' }),
  make({ ...how, id: 'ch31-d016', base: '안전하다', answer: '안전하게', meaning: 'safely', wrong: ['안전해게', '안전한게', '안전하으게'], explanation: 'Add 게 to 하, not 해: 안전하게.' }),
]
