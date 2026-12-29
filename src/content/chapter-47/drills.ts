import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch47')
const during = { conceptId: 'grammar.neun-dongane', ending: '-는 동안에' }
const decide = { conceptId: 'grammar.giro-hada', ending: '-기로 하다' }

/** Original draft practice; pending teacher review. */
export const chapter47Drills: Drill[] = [
  make({ ...during, id: 'ch47-d001', base: '가다', answer: '가는 동안에', meaning: 'while going', wrong: ['간 동안에', '갈 동안에', '가기 동안에'], explanation: 'Add 는 to the verb stem: 가는 동안에.' }),
  make({ ...during, id: 'ch47-d002', base: '먹다', answer: '먹는 동안에', meaning: 'while eating', wrong: ['먹은 동안에', '먹기 동안에', '먹어 동안에'], explanation: 'Add 는 to the verb stem: 먹는 동안에.' }),
  make({ ...during, id: 'ch47-d003', base: '만들다', answer: '만드는 동안에', meaning: 'while making it', wrong: ['만들는 동안에', '만든 동안에', '만들기 동안에'], explanation: 'ㄹ drops before 는: 만드는 동안에.' }),
  make({ ...during, id: 'ch47-d004', base: '듣다', answer: '듣는 동안에', meaning: 'while listening', wrong: ['들는 동안에', '들은 동안에', '듣기 동안에'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣는 동안에.' }),
  make({ ...during, id: 'ch47-d005', base: '놀다', answer: '노는 동안에', meaning: 'while playing', wrong: ['놀는 동안에', '논 동안에', '놀기 동안에'], explanation: 'ㄹ drops before 는: 노는 동안에.' }),
  make({ ...during, id: 'ch47-d006', base: '일하다', answer: '일하는 동안에', meaning: 'while working', wrong: ['일해는 동안에', '일하기 동안에', '일한는 동안에'], explanation: 'Add 는 to 하, not 해: 일하는 동안에.' }),
  make({ ...during, id: 'ch47-d007', base: '굽다', answer: '굽는 동안에', meaning: 'while grilling', wrong: ['구우는 동안에', '구운 동안에', '굽기 동안에'], explanation: 'ㅂ changes only before a vowel, so 굽 stays: 굽는 동안에.' }),
  make({ ...during, id: 'ch47-d008', base: '방학', answer: '방학 동안에', meaning: 'during the school break', wrong: ['방학는 동안에', '방학인 동안에', '방학하기 동안에'], explanation: '방학 is a noun, so just add 동안에: 방학 동안에.' }),
  make({ ...decide, id: 'ch47-d009', base: '가다', answer: '가기로 했어요', meaning: 'decided to go', wrong: ['가으로 했어요', '갈기로 했어요', '간기로 했어요'], explanation: 'Add 기로 하다 straight to the stem: 가기로 했어요.' }),
  make({ ...decide, id: 'ch47-d010', base: '먹다', answer: '먹기로 했어요', meaning: 'decided to eat it', wrong: ['먹으로 했어요', '먹으기로 했어요', '먹어기로 했어요'], explanation: 'Add 기로 하다 straight to the stem: 먹기로 했어요.' }),
  make({ ...decide, id: 'ch47-d011', base: '만들다', answer: '만들기로 했어요', meaning: 'decided to make it', wrong: ['만드기로 했어요', '만들으기로 했어요', '만들어기로 했어요'], explanation: 'Add 기로 하다 straight to the stem. ㄹ stays: 만들기로 했어요.' }),
  make({ ...decide, id: 'ch47-d012', base: '돕다', answer: '돕기로 했어요', meaning: 'decided to help', wrong: ['도우기로 했어요', '도와기로 했어요', '돕으기로 했어요'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕기로 했어요.' }),
  make({ ...decide, id: 'ch47-d013', base: '시작하다', answer: '시작하기로 했어요', meaning: 'decided to start', wrong: ['시작해기로 했어요', '시작할기로 했어요', '시작한기로 했어요'], explanation: 'Add 기로 to 하, not 해: 시작하기로 했어요.' }),
  make({ ...decide, id: 'ch47-d014', base: '쓰다', answer: '쓰기로 했어요', meaning: 'decided to use it', wrong: ['써기로 했어요', '쓰으기로 했어요', '쓸기로 했어요'], explanation: 'Add 기로 하다 straight to the stem: 쓰기로 했어요.' }),
  make({ ...decide, id: 'ch47-d015', base: '가지 않다', answer: '가지 않기로 했어요', meaning: 'decided not to go', wrong: ['가지 않으기로 했어요', '가지 않아기로 했어요', '가지 않는기로 했어요'], explanation: 'Add 기로 하다 straight to 않: 가지 않기로 했어요.' }),
  make({ ...decide, id: 'ch47-d016', base: '만나다', answer: '만나기로 했어요', meaning: 'arranged to meet', wrong: ['만날기로 했어요', '만난기로 했어요', '만나으기로 했어요'], explanation: 'Add 기로 하다 straight to the stem: 만나기로 했어요.' }),
]
