import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch28')
const after = { conceptId: 'grammar.go-naseo', ending: '-고 나서' }
const knowHow = { conceptId: 'grammar.eul-jul-alda', ending: '-(으)ㄹ 줄 알다' }

/** Original draft practice; pending teacher review. */
export const chapter28Drills: Drill[] = [
  make({ ...after, id: 'ch28-d001', base: '씻다', answer: '씻고 나서', meaning: 'after washing', wrong: ['씻으고 나서', '씻어고 나서', '씻었고 나서'], explanation: 'Add 고 나서 straight to the stem 씻.' }),
  make({ ...after, id: 'ch28-d002', base: '듣다', answer: '듣고 나서', meaning: 'after listening', wrong: ['들고 나서', '들어고 나서', '듣으고 나서'], explanation: 'ㄷ changes only before a vowel. 고 starts with a consonant, so 듣 stays.' }),
  make({ ...after, id: 'ch28-d003', base: '만들다', answer: '만들고 나서', meaning: 'after making', wrong: ['만드고 나서', '만들으고 나서', '만들어고 나서'], explanation: 'ㄹ stays before ㄱ: 만들고 나서.' }),
  make({ ...after, id: 'ch28-d004', base: '쓰다', answer: '쓰고 나서', meaning: 'after using or writing', wrong: ['써고 나서', '쓰으고 나서', '썼고 나서'], explanation: 'Add 고 나서 to the stem 쓰. 써 is only for -아요/어요 forms.' }),
  make({ ...after, id: 'ch28-d005', base: '청소하다', answer: '청소하고 나서', meaning: 'after cleaning', wrong: ['청소해고 나서', '청소하으고 나서', '청소했고 나서'], explanation: 'Add 고 나서 to 하, not 해 or 했.' }),
  make({ ...after, id: 'ch28-d006', base: '돕다', answer: '돕고 나서', meaning: 'after helping', wrong: ['도우고 나서', '도와고 나서', '돕으고 나서'], explanation: 'ㅂ changes only before a vowel. 고 starts with a consonant, so 돕 stays.' }),
  make({ ...after, id: 'ch28-d007', base: '마시다', answer: '마시고 나서', meaning: 'after drinking', wrong: ['마셔고 나서', '마시으고 나서', '마셨고 나서'], explanation: 'Add 고 나서 to the stem 마시. Only the last verb shows the past.' }),
  make({ ...after, id: 'ch28-d008', base: '닫다', answer: '닫고 나서', meaning: 'after closing', wrong: ['닫으고 나서', '닫아고 나서', '달고 나서'], explanation: 'Add 고 나서 straight to the stem 닫.' }),
  make({ ...knowHow, id: 'ch28-d009', base: '입다', answer: '입을 줄 알아요', meaning: 'know how to put on', wrong: ['입 줄 알아요', '입으 줄 알아요', '입어 줄 알아요'], explanation: 'The stem ends in a consonant, so add 을: 입을 줄 알아요.' }),
  make({ ...knowHow, id: 'ch28-d010', base: '굽다', answer: '구울 줄 알아요', meaning: 'know how to grill or bake', wrong: ['굽을 줄 알아요', '구을 줄 알아요', '굽울 줄 알아요'], explanation: 'In 굽다, ㅂ changes to 우 before a vowel: 구우 + ㄹ → 구울.' }),
  make({ ...knowHow, id: 'ch28-d011', base: '놀다', answer: '놀 줄 알아요', meaning: 'know how to have fun', wrong: ['놀을 줄 알아요', '노을 줄 알아요', '놀으 줄 알아요'], explanation: 'The stem already ends in ㄹ, so nothing is added: 놀 줄 알아요.' }),
  make({ ...knowHow, id: 'ch28-d012', base: '걷다', answer: '걸을 줄 알아요', meaning: 'know how to walk', wrong: ['걷을 줄 알아요', '걸 줄 알아요', '걷으 줄 알아요'], explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel: 걸을 줄 알아요.' }),
  make({ ...knowHow, id: 'ch28-d013', base: '쓰다', answer: '쓸 줄 알아요', meaning: 'know how to use or write', wrong: ['쓰을 줄 알아요', '써 줄 알아요', '쓰 줄 알아요'], explanation: 'The stem ends in a vowel, so add ㄹ: 쓸 줄 알아요.' }),
  make({ ...knowHow, id: 'ch28-d014', base: '운전하다', answer: '운전할 줄 알아요', meaning: 'know how to drive', wrong: ['운전하을 줄 알아요', '운전해 줄 알아요', '운전하 줄 알아요'], explanation: 'The stem ends in a vowel, so 하 + ㄹ → 할.' }),
  make({ ...knowHow, id: 'ch28-d015', base: '고치다', answer: '고칠 줄 알아요', meaning: 'know how to fix', wrong: ['고치을 줄 알아요', '고쳐 줄 알아요', '고치 줄 알아요'], explanation: 'The stem ends in a vowel, so 치 + ㄹ → 칠.' }),
  make({ ...knowHow, id: 'ch28-d016', base: '부르다', answer: '부를 줄 알아요', meaning: 'know how to sing or call', wrong: ['부르을 줄 알아요', '불러 줄 알아요', '불를 줄 알아요'], explanation: '르 changes only before 아/어. Here, just add ㄹ: 부를.' }),
]
