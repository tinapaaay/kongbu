import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch27')
const modifier = { conceptId: 'grammar.neun-noun-modifier', ending: '-는' }
const experience = { conceptId: 'grammar.a-eo-boda-experience', ending: '-아/어 봤다' }

/** Original draft practice; pending teacher review. */
export const chapter27Drills: Drill[] = [
  make({ ...modifier, id: 'ch27-d001', base: '마시다', answer: '마시는', meaning: 'that someone drinks', wrong: ['마시으는', '마셔는', '마시다는'], explanation: 'The stem 마시 ends in a vowel, so add 는.' }),
  make({ ...modifier, id: 'ch27-d002', base: '찾다', answer: '찾는', meaning: 'that someone is looking for', wrong: ['찾으는', '찾아는', '찾다는'], explanation: 'Add 는 straight after the consonant. No 으 is needed.' }),
  make({ ...modifier, id: 'ch27-d003', base: '알다', answer: '아는', meaning: 'that someone knows', wrong: ['알는', '알으는', '알아는'], explanation: 'ㄹ drops before ㄴ: 알 + 는 → 아는.' }),
  make({ ...modifier, id: 'ch27-d004', base: '놀다', answer: '노는', meaning: 'who is playing', wrong: ['놀는', '놀으는', '놀아는'], explanation: 'ㄹ drops before ㄴ: 놀 + 는 → 노는.' }),
  make({ ...modifier, id: 'ch27-d005', base: '걷다', answer: '걷는', meaning: 'who is walking', wrong: ['걸는', '걸으는', '걷으는'], explanation: 'ㄷ changes only before a vowel. 는 starts with a consonant, so 걷 stays.' }),
  make({ ...modifier, id: 'ch27-d006', base: '돕다', answer: '돕는', meaning: 'who helps', wrong: ['도우는', '도와는', '돕으는'], explanation: 'ㅂ changes only before a vowel. 는 starts with a consonant, so 돕 stays.' }),
  make({ ...modifier, id: 'ch27-d007', base: '쓰다', answer: '쓰는', meaning: 'that someone uses or writes', wrong: ['써는', '쓰으는', '쓰다는'], explanation: 'Add 는 to the stem 쓰. 써 is only for -아요/어요 forms.' }),
  make({ ...modifier, id: 'ch27-d008', base: '공부하다', answer: '공부하는', meaning: 'who is studying', wrong: ['공부해는', '공부하으는', '공부하다는'], explanation: 'Add 는 to 하, not 해: 공부하는.' }),
  make({ ...experience, id: 'ch27-d009', base: '먹다', answer: '먹어 봤어요', meaning: 'have tried eating', wrong: ['먹아 봤어요', '먹 봤어요', '먹었어 봤어요'], explanation: 'The stem vowel is ㅓ, so add 어. The past goes on 보다 only.' }),
  make({ ...experience, id: 'ch27-d010', base: '가르치다', answer: '가르쳐 봤어요', meaning: 'have taught', wrong: ['가르치 봤어요', '가르치아 봤어요', '가르쳐어 봤어요'], explanation: '가르치 + 어 joins into 가르쳐.' }),
  make({ ...experience, id: 'ch27-d011', base: '찍다', answer: '찍어 봤어요', meaning: 'have taken (a photo)', wrong: ['찍아 봤어요', '찍 봤어요', '찍으 봤어요'], explanation: 'The stem vowel is ㅣ, so add 어: 찍어 봤어요.' }),
  make({ ...experience, id: 'ch27-d012', base: '걷다', answer: '걸어 봤어요', meaning: 'have walked', wrong: ['걷아 봤어요', '걸 봤어요', '걸아 봤어요'], explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel: 걸어 봤어요.' }),
  make({ ...experience, id: 'ch27-d013', base: '부르다', answer: '불러 봤어요', meaning: 'have sung or called', wrong: ['부르 봤어요', '부르어 봤어요', '불르 봤어요'], explanation: 'In 부르다, 르 changes before 어 and an extra ㄹ appears: 불러.' }),
  make({ ...experience, id: 'ch27-d014', base: '쓰다', answer: '써 봤어요', meaning: 'have used or written', wrong: ['쓰 봤어요', '쓰어 봤어요', '쓰아 봤어요'], explanation: 'ㅡ drops before 어: 쓰 + 어 → 써.' }),
  make({ ...experience, id: 'ch27-d015', base: '찾아가다', answer: '찾아가 봤어요', meaning: 'have gone to visit', wrong: ['찾아가어 봤어요', '찾아갔어 봤어요', '찾아가으 봤어요'], explanation: '가 already ends in ㅏ, so 가 + 아 becomes 가. The past goes on 보다 only.' }),
  make({ ...experience, id: 'ch27-d016', base: '연습하다', answer: '연습해 봤어요', meaning: 'have practiced', wrong: ['연습하 봤어요', '연습하어 봤어요', '연습했어 봤어요'], explanation: '하다 becomes 해: 연습해 봤어요.' }),
]
