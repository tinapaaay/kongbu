import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch32')
const know = { conceptId: 'grammar.janayo', ending: '-잖아요' }
const leave = { conceptId: 'grammar.a-eo-nota', ending: '-아/어 놓다' }

/** Original draft practice; pending teacher review. */
export const chapter32Drills: Drill[] = [
  make({ ...know, id: 'ch32-d001', base: '비싸다', answer: '비싸잖아요', meaning: 'it’s expensive, you know', wrong: ['비싸는잖아요', '비싸어잖아요', '비싼잖아요'], explanation: 'Add 잖아요 straight to the stem 비싸.' }),
  make({ ...know, id: 'ch32-d002', base: '멀다', answer: '멀잖아요', meaning: 'it’s far, you know', wrong: ['머잖아요', '멀으잖아요', '멀어잖아요'], explanation: 'Add 잖아요 straight to the stem. ㄹ stays: 멀잖아요.' }),
  make({ ...know, id: 'ch32-d003', base: '맵다', answer: '맵잖아요', meaning: 'it’s spicy, you know', wrong: ['매우잖아요', '매워잖아요', '맵으잖아요'], explanation: 'ㅂ changes only before a vowel, so 맵 stays: 맵잖아요.' }),
  make({ ...know, id: 'ch32-d004', base: '자다', answer: '자잖아요', meaning: 'someone is sleeping, you know', wrong: ['자는잖아요', '잔잖아요', '자으잖아요'], explanation: 'Add 잖아요 straight to the stem 자.' }),
  make({ ...know, id: 'ch32-d005', base: '듣다', answer: '듣잖아요', meaning: 'someone is listening, you know', wrong: ['들잖아요', '들으잖아요', '듣으잖아요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣잖아요.' }),
  make({ ...know, id: 'ch32-d006', base: '좋아하다', answer: '좋아하잖아요', meaning: 'someone likes it, you know', wrong: ['좋아해잖아요', '좋아하는잖아요', '좋아한잖아요'], explanation: 'Add 잖아요 to 하, not 해: 좋아하잖아요.' }),
  make({ ...know, id: 'ch32-d007', base: '힘들다', answer: '힘들잖아요', meaning: 'it’s hard, you know', wrong: ['힘드잖아요', '힘들으잖아요', '힘들어잖아요'], explanation: 'Add 잖아요 straight to the stem. ㄹ stays: 힘들잖아요.' }),
  make({ ...know, id: 'ch32-d008', base: '어렵다', answer: '어렵잖아요', meaning: 'it’s difficult, you know', wrong: ['어려우잖아요', '어려워잖아요', '어렵으잖아요'], explanation: 'ㅂ changes only before a vowel, so 어렵 stays: 어렵잖아요.' }),
  make({ ...leave, id: 'ch32-d009', base: '싸다', answer: '싸 놓았어요', meaning: 'packed it (and it’s ready)', wrong: ['싸어 놓았어요', '싸고 놓았어요', '싼 놓았어요'], explanation: '싸 + 아 joins into 싸: 싸 놓았어요.' }),
  make({ ...leave, id: 'ch32-d010', base: '만들다', answer: '만들어 놓았어요', meaning: 'made it (and it’s ready)', wrong: ['만들아 놓았어요', '만드어 놓았어요', '만든 놓았어요'], explanation: 'The last stem vowel is ㅡ, so add 어. ㄹ stays before a vowel: 만들어 놓았어요.' }),
  make({ ...leave, id: 'ch32-d011', base: '쓰다', answer: '써 놓았어요', meaning: 'wrote it down (and it’s there)', wrong: ['쓰어 놓았어요', '쓰 놓았어요', '쓴 놓았어요'], explanation: 'ㅡ drops before 어: 써 놓았어요.' }),
  make({ ...leave, id: 'ch32-d012', base: '켜다', answer: '켜 놓았어요', meaning: 'turned it on (and left it on)', wrong: ['켜고 놓았어요', '켜아 놓았어요', '켠 놓았어요'], explanation: '켜 + 어 joins into 켜: 켜 놓았어요.' }),
  make({ ...leave, id: 'ch32-d013', base: '찾다', answer: '찾아 놓았어요', meaning: 'found it (and it’s ready)', wrong: ['찾어 놓았어요', '찾 놓았어요', '찾은 놓았어요'], explanation: 'The stem vowel is ㅏ, so add 아: 찾아 놓았어요.' }),
  make({ ...leave, id: 'ch32-d014', base: '씻다', answer: '씻어 놓았어요', meaning: 'washed it (and it’s ready)', wrong: ['씻아 놓았어요', '씨어 놓았어요', '씻은 놓았어요'], explanation: '씻다 is regular, so ㅅ stays: 씻어 놓았어요.' }),
  make({ ...leave, id: 'ch32-d015', base: '굽다', answer: '구워 놓았어요', meaning: 'grilled it (and it’s ready)', wrong: ['굽어 놓았어요', '구어 놓았어요', '구운 놓았어요'], explanation: 'ㅂ changes to 우 before a vowel: 구우 + 어 → 구워 놓았어요.' }),
  make({ ...leave, id: 'ch32-d016', base: '정리하다', answer: '정리해 놓았어요', meaning: 'organized it (and it’s in order)', wrong: ['정리하 놓았어요', '정리하아 놓았어요', '정리한 놓았어요'], explanation: '하다 becomes 해: 정리해 놓았어요.' }),
]
