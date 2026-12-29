import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch54')
const ensure = { conceptId: 'grammar.dorok-hada', ending: '-도록 하다' }
const purpose = { conceptId: 'grammar.gi-wihae', ending: '-기 위해' }

/** Original draft practice; pending teacher review. */
export const chapter54Drills: Drill[] = [
  make({ ...ensure, id: 'ch54-d001', base: '확인하다', answer: '확인하도록 하세요', meaning: 'make sure to check', wrong: ['확인해도록 하세요', '확인한도록 하세요', '확인할도록 하세요'], explanation: 'Add 도록 to 하, not 해: 확인하도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d002', base: '먹다', answer: '먹도록 하세요', meaning: 'make sure to eat', wrong: ['먹으도록 하세요', '먹어도록 하세요', '먹는도록 하세요'], explanation: 'Add 도록 straight to the stem: 먹도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d003', base: '듣다', answer: '듣도록 하세요', meaning: 'make sure to listen', wrong: ['들도록 하세요', '들으도록 하세요', '들어도록 하세요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d004', base: '만들다', answer: '만들도록 하세요', meaning: 'make sure to make it', wrong: ['만드도록 하세요', '만들으도록 하세요', '만든도록 하세요'], explanation: 'Add 도록 straight to the stem. ㄹ stays: 만들도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d005', base: '쓰다', answer: '쓰도록 하세요', meaning: 'make sure to use it', wrong: ['써도록 하세요', '쓸도록 하세요', '쓴도록 하세요'], explanation: 'Add 도록 straight to the stem: 쓰도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d006', base: '늦지 않다', answer: '늦지 않도록 하세요', meaning: 'make sure not to be late', wrong: ['늦지 안도록 하세요', '늦지 않으도록 하세요', '늦지 않아도록 하세요'], explanation: 'Add 도록 straight to 않: 늦지 않도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d007', base: '돕다', answer: '돕도록 하세요', meaning: 'make sure to help', wrong: ['도우도록 하세요', '도와도록 하세요', '돕으도록 하세요'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕도록 하세요.' }),
  make({ ...ensure, id: 'ch54-d008', base: '쉬다', answer: '쉬도록 하세요', meaning: 'make sure to rest', wrong: ['쉬어도록 하세요', '쉰도록 하세요', '쉴도록 하세요'], explanation: 'Add 도록 straight to the stem: 쉬도록 하세요.' }),
  make({ ...purpose, id: 'ch54-d009', base: '배우다', answer: '배우기 위해', meaning: 'in order to learn', wrong: ['배워 위해', '배운 위해', '배우는 위해'], explanation: 'Add 기 위해 straight to the stem: 배우기 위해.' }),
  make({ ...purpose, id: 'ch54-d010', base: '읽다', answer: '읽기 위해', meaning: 'in order to read', wrong: ['읽으기 위해', '읽어 위해', '읽는 위해'], explanation: 'Add 기 위해 straight to the stem: 읽기 위해.' }),
  make({ ...purpose, id: 'ch54-d011', base: '살다', answer: '살기 위해', meaning: 'in order to live', wrong: ['사기 위해', '살으기 위해', '산 위해'], explanation: 'Add 기 위해 straight to the stem. ㄹ stays: 살기 위해.' }),
  make({ ...purpose, id: 'ch54-d012', base: '가족', answer: '가족을 위해', meaning: 'for my family', wrong: ['가족 위해', '가족기 위해', '가족이 위해'], explanation: '가족 is a noun, so use 을 위해: 가족을 위해.' }),
  make({ ...purpose, id: 'ch54-d013', base: '줄이다', answer: '줄이기 위해', meaning: 'in order to reduce it', wrong: ['줄여 위해', '줄인 위해', '줄이는 위해'], explanation: 'Add 기 위해 straight to the stem: 줄이기 위해.' }),
  make({ ...purpose, id: 'ch54-d014', base: '찾다', answer: '찾기 위해', meaning: 'in order to find it', wrong: ['찾으기 위해', '찾아 위해', '찾는 위해'], explanation: 'Add 기 위해 straight to the stem: 찾기 위해.' }),
  make({ ...purpose, id: 'ch54-d015', base: '늦지 않다', answer: '늦지 않기 위해', meaning: 'in order not to be late', wrong: ['늦지 않으기 위해', '늦지 안기 위해', '늦지 않은 위해'], explanation: 'Add 기 위해 straight to 않: 늦지 않기 위해.' }),
  make({ ...purpose, id: 'ch54-d016', base: '친구', answer: '친구를 위해', meaning: 'for a friend', wrong: ['친구을 위해', '친구 위해', '친구기 위해'], explanation: '친구 ends in a vowel, so use 를 위해: 친구를 위해.' }),
]
