import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch37')
const even = { conceptId: 'grammar.a-eo-do-concession', ending: '-아도/어도' }
const together = { conceptId: 'grammar.jago-hada', ending: '-자고 하다' }

/** Original draft practice; pending teacher review. */
export const chapter37Drills: Drill[] = [
  make({ ...even, id: 'ch37-d001', base: '먹다', answer: '먹어도', meaning: 'even if I eat', wrong: ['먹도', '먹아도', '먹은도'], explanation: 'The stem vowel is ㅓ, so add 어도: 먹어도.' }),
  make({ ...even, id: 'ch37-d002', base: '가다', answer: '가도', meaning: 'even if I go', wrong: ['가어도', '가아도', '간도'], explanation: '가 + 아도 joins into 가도.' }),
  make({ ...even, id: 'ch37-d003', base: '덥다', answer: '더워도', meaning: 'even if it’s hot', wrong: ['덥어도', '더우도', '덥도'], explanation: 'ㅂ changes to 우: 더우 + 어도 → 더워도.' }),
  make({ ...even, id: 'ch37-d004', base: '바쁘다', answer: '바빠도', meaning: 'even if I’m busy', wrong: ['바쁘어도', '바쁘도', '바뻐도'], explanation: 'ㅡ drops, and the vowel before it is ㅏ, so add 아도: 바빠도.' }),
  make({ ...even, id: 'ch37-d005', base: '듣다', answer: '들어도', meaning: 'even if I listen', wrong: ['듣어도', '들도', '듣도'], explanation: 'ㄷ changes to ㄹ before 어도: 들어도.' }),
  make({ ...even, id: 'ch37-d006', base: '누르다', answer: '눌러도', meaning: 'even if I press it', wrong: ['누르어도', '누러도', '누르도'], explanation: 'In 누르다, 르 changes to ㄹㄹ before 어: 눌러도.' }),
  make({ ...even, id: 'ch37-d007', base: '공부하다', answer: '공부해도', meaning: 'even if I study', wrong: ['공부하도', '공부하어도', '공부한도'], explanation: '하다 becomes 해: 공부해도.' }),
  make({ ...even, id: 'ch37-d008', base: '마시다', answer: '마셔도', meaning: 'even if I drink', wrong: ['마시도', '마시아도', '마신도'], explanation: '마시 + 어도 joins into 마셔도.' }),
  make({ ...together, id: 'ch37-d009', base: '보다', answer: '보자고 했어요', meaning: 'suggested watching it', wrong: ['봅자고 했어요', '봐자고 했어요', '볼자고 했어요'], explanation: 'Add 자고 straight to the stem 보.' }),
  make({ ...together, id: 'ch37-d010', base: '듣다', answer: '듣자고 했어요', meaning: 'suggested listening', wrong: ['들자고 했어요', '들으자고 했어요', '들어자고 했어요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣자고 했어요.' }),
  make({ ...together, id: 'ch37-d011', base: '만들다', answer: '만들자고 했어요', meaning: 'suggested making it', wrong: ['만드자고 했어요', '만들어자고 했어요', '만듭자고 했어요'], explanation: 'Add 자고 straight to the stem. ㄹ stays: 만들자고 했어요.' }),
  make({ ...together, id: 'ch37-d012', base: '운동하다', answer: '운동하자고 했어요', meaning: 'suggested exercising', wrong: ['운동해자고 했어요', '운동합자고 했어요', '운동할자고 했어요'], explanation: 'Add 자고 to 하, not 해: 운동하자고 했어요.' }),
  make({ ...together, id: 'ch37-d013', base: '돕다', answer: '돕자고 했어요', meaning: 'suggested helping', wrong: ['도우자고 했어요', '도와자고 했어요', '돕으자고 했어요'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕자고 했어요.' }),
  make({ ...together, id: 'ch37-d014', base: '앉다', answer: '앉자고 했어요', meaning: 'suggested sitting down', wrong: ['앉으자고 했어요', '앉아자고 했어요', '앉을자고 했어요'], explanation: 'Add 자고 straight to the stem 앉.' }),
  make({ ...together, id: 'ch37-d015', base: '쉬다', answer: '쉬자고 했어요', meaning: 'suggested resting', wrong: ['쉽자고 했어요', '쉬어자고 했어요', '쉴자고 했어요'], explanation: 'Add 자고 straight to the stem 쉬.' }),
  make({ ...together, id: 'ch37-d016', base: '걷다', answer: '걷자고 했어요', meaning: 'suggested walking', wrong: ['걸자고 했어요', '걸으자고 했어요', '걸어자고 했어요'], explanation: 'ㄷ changes only before a vowel, so 걷 stays: 걷자고 했어요.' }),
]
