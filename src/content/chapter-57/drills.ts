import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch57')
const thought = { conceptId: 'grammar.neun-jul-alatda', ending: '-는/(으)ㄴ 줄 알았다, 몰랐다' }
const turned = { conceptId: 'grammar.ge-doeda', ending: '-게 되다' }

/** Original draft practice; pending teacher review. */
export const chapter57Drills: Drill[] = [
  make({ ...thought, id: 'ch57-d001', base: '비가 오다 (now)', answer: '비가 오는 줄 알았어요', meaning: 'thought it was raining', wrong: ['비가 와 줄 알았어요', '비가 오은 줄 알았어요', '비가 올은 줄 알았어요'], explanation: 'It is happening now, so add 는 줄: 오는 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d002', base: '벌써 가다 (finished)', answer: '벌써 간 줄 알았어요', meaning: 'thought they had already gone', wrong: ['벌써 가은 줄 알았어요', '벌써 갔은 줄 알았어요', '벌써 갔 줄 알았어요'], explanation: 'It is finished, and 가 ends in a vowel, so add ㄴ 줄: 간 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d003', base: '비싸다', answer: '비싼 줄 알았어요', meaning: 'thought it was expensive', wrong: ['비싸는 줄 알았어요', '비싸은 줄 알았어요', '비쌌은 줄 알았어요'], explanation: 'It is an adjective that ends in a vowel, so add ㄴ 줄: 비싼 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d004', base: '어렵다', answer: '어려운 줄 알았어요', meaning: 'thought it was difficult', wrong: ['어렵은 줄 알았어요', '어렵는 줄 알았어요', '어려은 줄 알았어요'], explanation: 'ㅂ changes to 우 before ㄴ: 어려운 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d005', base: '다 먹다 (finished)', answer: '다 먹은 줄 알았어요', meaning: 'thought you had eaten it all', wrong: ['다 먹 줄 알았어요', '다 먹었은 줄 알았어요', '다 먹을은 줄 알았어요'], explanation: 'It is finished, and the stem ends in a consonant, so add 은 줄: 먹은 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d006', base: '맛없다', answer: '맛없는 줄 알았어요', meaning: 'thought it tasted bad', wrong: ['맛없은 줄 알았어요', '맛없 줄 알았어요', '맛없어 줄 알았어요'], explanation: '없다 takes 는: 맛없는 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d007', base: '의사', answer: '의사인 줄 알았어요', meaning: 'thought they were a doctor', wrong: ['의사는 줄 알았어요', '의사은 줄 알았어요', '의사이 줄 알았어요'], explanation: '의사 is a noun, so use 인 줄: 의사인 줄 알았어요.' }),
  make({ ...thought, id: 'ch57-d008', base: '멀다', answer: '먼 줄 알았어요', meaning: 'thought it was far', wrong: ['멀은 줄 알았어요', '멀는 줄 알았어요', '머은 줄 알았어요'], explanation: 'ㄹ drops before ㄴ: 먼 줄 알았어요.' }),
  make({ ...turned, id: 'ch57-d009', base: '가다', answer: '가게 됐어요', meaning: 'ended up going', wrong: ['가서게 됐어요', '갔게 됐어요', '간게 됐어요'], explanation: 'Add 게 straight to the stem: 가게 됐어요.' }),
  make({ ...turned, id: 'ch57-d010', base: '살다', answer: '살게 됐어요', meaning: 'ended up living there', wrong: ['사게 됐어요', '살으게 됐어요', '산게 됐어요'], explanation: 'Add 게 straight to the stem. ㄹ stays: 살게 됐어요.' }),
  make({ ...turned, id: 'ch57-d011', base: '알다', answer: '알게 됐어요', meaning: 'came to know it', wrong: ['아게 됐어요', '알으게 됐어요', '안게 됐어요'], explanation: 'Add 게 straight to the stem. ㄹ stays: 알게 됐어요.' }),
  make({ ...turned, id: 'ch57-d012', base: '일하다', answer: '일하게 됐어요', meaning: 'ended up working there', wrong: ['일해게 됐어요', '일했게 됐어요', '일한게 됐어요'], explanation: 'Add 게 to 하, not 해: 일하게 됐어요.' }),
  make({ ...turned, id: 'ch57-d013', base: '듣다', answer: '듣게 됐어요', meaning: 'came to hear it', wrong: ['들게 됐어요', '들으게 됐어요', '들었게 됐어요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣게 됐어요.' }),
  make({ ...turned, id: 'ch57-d014', base: '돕다', answer: '돕게 됐어요', meaning: 'ended up helping', wrong: ['도우게 됐어요', '도와게 됐어요', '돕으게 됐어요'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕게 됐어요.' }),
  make({ ...turned, id: 'ch57-d015', base: '좋아하다', answer: '좋아하게 됐어요', meaning: 'came to like it', wrong: ['좋아해게 됐어요', '좋아했게 됐어요', '좋게하 됐어요'], explanation: 'Add 게 to 하, not 해: 좋아하게 됐어요.' }),
  make({ ...turned, id: 'ch57-d016', base: '만나다', answer: '만나게 됐어요', meaning: 'came to meet', wrong: ['만났게 됐어요', '만난게 됐어요', '만나으게 됐어요'], explanation: 'Add 게 straight to the stem: 만나게 됐어요.' }),
]
