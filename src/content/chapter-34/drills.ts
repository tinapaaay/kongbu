import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch34')
const notice = { conceptId: 'grammar.deondeyo', ending: '-던데요' }
const report = { conceptId: 'grammar.dago-hada', ending: '-(느)ㄴ다고/다고 하다' }

/** Original draft practice; pending teacher review. */
export const chapter34Drills: Drill[] = [
  make({ ...notice, id: 'ch34-d001', base: '맵다', answer: '맵던데요', meaning: 'it was spicy (I noticed)', wrong: ['매우던데요', '매워던데요', '맵는던데요'], explanation: 'ㅂ changes only before a vowel, so 맵 stays: 맵던데요.' }),
  make({ ...notice, id: 'ch34-d002', base: '멀다', answer: '멀던데요', meaning: 'it was far (I noticed)', wrong: ['머던데요', '멀어던데요', '먼던데요'], explanation: 'Add 던데요 straight to the stem. ㄹ stays: 멀던데요.' }),
  make({ ...notice, id: 'ch34-d003', base: '자다', answer: '자던데요', meaning: 'was sleeping (I noticed)', wrong: ['자는던데요', '잔던데요', '자으던데요'], explanation: 'Add 던데요 straight to the stem 자.' }),
  make({ ...notice, id: 'ch34-d004', base: '듣다', answer: '듣던데요', meaning: 'was listening (I noticed)', wrong: ['들던데요', '들으던데요', '듣는던데요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣던데요.' }),
  make({ ...notice, id: 'ch34-d005', base: '많다', answer: '많던데요', meaning: 'there were many (I noticed)', wrong: ['많은던데요', '많아던데요', '많는던데요'], explanation: 'Add 던데요 straight to the stem 많.' }),
  make({ ...notice, id: 'ch34-d006', base: '바쁘다', answer: '바쁘던데요', meaning: 'was busy (I noticed)', wrong: ['바빠던데요', '바쁜던데요', '바쁘는던데요'], explanation: 'Add 던데요 straight to the stem 바쁘.' }),
  make({ ...notice, id: 'ch34-d007', base: '깨끗하다', answer: '깨끗하던데요', meaning: 'it was clean (I noticed)', wrong: ['깨끗해던데요', '깨끗한던데요', '깨끗하는던데요'], explanation: 'Add 던데요 to 하, not 해: 깨끗하던데요.' }),
  make({ ...notice, id: 'ch34-d008', base: '만들다', answer: '만들던데요', meaning: 'was making it (I noticed)', wrong: ['만드던데요', '만들어던데요', '만든던데요'], explanation: 'Add 던데요 straight to the stem. ㄹ stays: 만들던데요.' }),
  make({ ...report, id: 'ch34-d009', base: '읽다', answer: '읽는다고 해요', meaning: 'says they read', wrong: ['읽다고 해요', '읽은다고 해요', '읽ㄴ다고 해요'], explanation: 'It is a verb ending in a consonant, so add 는다고: 읽는다고 해요.' }),
  make({ ...report, id: 'ch34-d010', base: '가다', answer: '간다고 해요', meaning: 'says they are going', wrong: ['가다고 해요', '가는다고 해요', '가은다고 해요'], explanation: 'It is a verb with no final consonant, so add ㄴ다고: 간다고 해요.' }),
  make({ ...report, id: 'ch34-d011', base: '살다', answer: '산다고 해요', meaning: 'says they live there', wrong: ['살다고 해요', '살는다고 해요', '살은다고 해요'], explanation: 'It is a verb ending in ㄹ. ㄹ drops and ㄴ다고 is added: 산다고 해요.' }),
  make({ ...report, id: 'ch34-d012', base: '비싸다', answer: '비싸다고 해요', meaning: 'says it is expensive', wrong: ['비싼다고 해요', '비싸는다고 해요', '비싸ㄴ다고 해요'], explanation: 'It is an adjective, so add 다고 to the stem: 비싸다고 해요.' }),
  make({ ...report, id: 'ch34-d013', base: '춥다', answer: '춥다고 해요', meaning: 'says it is cold', wrong: ['추운다고 해요', '춥는다고 해요', '추워다고 해요'], explanation: 'It is an adjective, so add 다고. ㅂ stays before a consonant: 춥다고 해요.' }),
  make({ ...report, id: 'ch34-d014', base: '있다', answer: '있다고 해요', meaning: 'says there is one', wrong: ['있는다고 해요', '있은다고 해요', '있어다고 해요'], explanation: '있다 takes 다고, like an adjective: 있다고 해요.' }),
  make({ ...report, id: 'ch34-d015', base: '일하다', answer: '일한다고 해요', meaning: 'says they work', wrong: ['일하다고 해요', '일하는다고 해요', '일해다고 해요'], explanation: 'It is a verb with no final consonant, so 하 takes ㄴ다고: 일한다고 해요.' }),
  make({ ...report, id: 'ch34-d016', base: '멀다', answer: '멀다고 해요', meaning: 'says it is far', wrong: ['먼다고 해요', '멀는다고 해요', '머다고 해요'], explanation: 'It is an adjective, so add 다고. ㄹ stays: 멀다고 해요.' }),
]
