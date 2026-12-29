import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch44')
const better = { conceptId: 'grammar.ayaget', ending: '-아야겠/어야겠-' }
const purpose = { conceptId: 'grammar.dorok', ending: '-도록' }

/** Original draft practice; pending teacher review. */
export const chapter44Drills: Drill[] = [
  make({ ...better, id: 'ch44-d001', base: '가다', answer: '가야겠어요', meaning: 'I’d better go', wrong: ['가아야겠어요', '간야겠어요', '가겠야요'], explanation: '가 and 아 join into one: 가야겠어요.' }),
  make({ ...better, id: 'ch44-d002', base: '먹다', answer: '먹어야겠어요', meaning: 'I’d better eat', wrong: ['먹아야겠어요', '먹야겠어요', '먹으야겠어요'], explanation: 'The vowel is ㅓ, so add 어야겠어요: 먹어야겠어요.' }),
  make({ ...better, id: 'ch44-d003', base: '공부하다', answer: '공부해야겠어요', meaning: 'I’d better study', wrong: ['공부하야겠어요', '공부하어야겠어요', '공부해아야겠어요'], explanation: '하다 becomes 해야겠어요: 공부해야겠어요.' }),
  make({ ...better, id: 'ch44-d004', base: '듣다', answer: '들어야겠어요', meaning: 'I’d better listen', wrong: ['듣어야겠어요', '들아야겠어요', '들으야겠어요'], explanation: 'ㄷ changes to ㄹ before a vowel: 들어야겠어요.' }),
  make({ ...better, id: 'ch44-d005', base: '쓰다', answer: '써야겠어요', meaning: 'I’d better write it', wrong: ['쓰어야겠어요', '쓰야겠어요', '싸야겠어요'], explanation: 'ㅡ drops before 어: 써야겠어요.' }),
  make({ ...better, id: 'ch44-d006', base: '바꾸다', answer: '바꿔야겠어요', meaning: 'I’d better change it', wrong: ['바꾸야겠어요', '바까야겠어요', '바꾸아야겠어요'], explanation: 'ㅜ and 어 join into ㅝ: 바꿔야겠어요.' }),
  make({ ...better, id: 'ch44-d007', base: '줍다', answer: '주워야겠어요', meaning: 'I’d better pick it up', wrong: ['줍어야겠어요', '주와야겠어요', '주우야겠어요'], explanation: 'ㅂ changes to 우, and 우 and 어 join: 주워야겠어요.' }),
  make({ ...better, id: 'ch44-d008', base: '자르다', answer: '잘라야겠어요', meaning: 'I’d better cut it', wrong: ['자르아야겠어요', '자라야겠어요', '잘러야겠어요'], explanation: '르 changes to ㄹ라 after ㅏ: 잘라야겠어요.' }),
  make({ ...purpose, id: 'ch44-d009', base: '자다', answer: '자도록', meaning: 'so that someone sleeps', wrong: ['잘도록', '자는도록', '잔도록'], explanation: 'Add 도록 straight to the stem: 자도록.' }),
  make({ ...purpose, id: 'ch44-d010', base: '듣다', answer: '듣도록', meaning: 'so that someone listens', wrong: ['들도록', '들으도록', '듣는도록'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣도록.' }),
  make({ ...purpose, id: 'ch44-d011', base: '만들다', answer: '만들도록', meaning: 'so that someone makes it', wrong: ['만드도록', '만들으도록', '만든도록'], explanation: 'Add 도록 straight to the stem. ㄹ stays: 만들도록.' }),
  make({ ...purpose, id: 'ch44-d012', base: '늦지 않다', answer: '늦지 않도록', meaning: 'so as not to be late', wrong: ['늦지 않은도록', '늦지 않으도록', '늦지 않는도록'], explanation: 'Add 도록 straight to 않: 늦지 않도록.' }),
  make({ ...purpose, id: 'ch44-d013', base: '볼 수 있다', answer: '볼 수 있도록', meaning: 'so that someone can see', wrong: ['볼 수 있는도록', '볼 수 있을도록', '볼 수 있어도록'], explanation: 'Add 도록 straight to 있: 볼 수 있도록.' }),
  make({ ...purpose, id: 'ch44-d014', base: '돕다', answer: '돕도록', meaning: 'so that someone helps', wrong: ['도우도록', '도와도록', '돕으도록'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕도록.' }),
  make({ ...purpose, id: 'ch44-d015', base: '다치지 않다', answer: '다치지 않도록', meaning: 'so that no one gets hurt', wrong: ['다치지 않을도록', '다치지 않은도록', '다치지 않아도록'], explanation: 'Add 도록 straight to 않: 다치지 않도록.' }),
  make({ ...purpose, id: 'ch44-d016', base: '이해하다', answer: '이해하도록', meaning: 'so that someone understands', wrong: ['이해해도록', '이해할도록', '이해한도록'], explanation: 'Add 도록 to 하, not 해: 이해하도록.' }),
]
