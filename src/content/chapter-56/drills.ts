import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch56')
const almost = { conceptId: 'grammar.eul-ppeonhada', ending: '-(으)ㄹ 뻔하다' }
const soon = { conceptId: 'grammar.jamaja', ending: '-자마자' }

/** Original draft practice; pending teacher review. */
export const chapter56Drills: Drill[] = [
  make({ ...almost, id: 'ch56-d001', base: '늦다', answer: '늦을 뻔했어요', meaning: 'was almost late', wrong: ['늦 뻔했어요', '늦은 뻔했어요', '늦는 뻔했어요'], explanation: 'The stem ends in a consonant, so add 을 뻔했어요: 늦을 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d002', base: '넘어지다', answer: '넘어질 뻔했어요', meaning: 'almost fell', wrong: ['넘어진 뻔했어요', '넘어져 뻔했어요', '넘어지을 뻔했어요'], explanation: 'The stem ends in a vowel, so add ㄹ 뻔했어요: 넘어질 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d003', base: '울다', answer: '울 뻔했어요', meaning: 'almost cried', wrong: ['울을 뻔했어요', '우는 뻔했어요', '운 뻔했어요'], explanation: 'The stem ends in ㄹ, so there is no extra 을: 울 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d004', base: '잊다', answer: '잊을 뻔했어요', meaning: 'almost forgot', wrong: ['잊 뻔했어요', '잊은 뻔했어요', '잊어 뻔했어요'], explanation: 'The stem ends in a consonant, so add 을 뻔했어요: 잊을 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d005', base: '다치다', answer: '다칠 뻔했어요', meaning: 'almost got hurt', wrong: ['다치을 뻔했어요', '다쳐 뻔했어요', '다친 뻔했어요'], explanation: 'The stem ends in a vowel, so add ㄹ 뻔했어요: 다칠 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d006', base: '사고가 나다', answer: '사고가 날 뻔했어요', meaning: 'almost had an accident', wrong: ['사고가 난 뻔했어요', '사고가 나을 뻔했어요', '사고가 나는 뻔했어요'], explanation: '나 ends in a vowel, so add ㄹ 뻔했어요: 날 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d007', base: '떨어지다', answer: '떨어질 뻔했어요', meaning: 'almost fell off', wrong: ['떨어진 뻔했어요', '떨어지는 뻔했어요', '떨어져 뻔했어요'], explanation: 'The stem ends in a vowel, so add ㄹ 뻔했어요: 떨어질 뻔했어요.' }),
  make({ ...almost, id: 'ch56-d008', base: '잃어버리다', answer: '잃어버릴 뻔했어요', meaning: 'almost lost it', wrong: ['잃어버린 뻔했어요', '잃어버려 뻔했어요', '잃어버리을 뻔했어요'], explanation: 'The stem ends in a vowel, so add ㄹ 뻔했어요: 잃어버릴 뻔했어요.' }),
  make({ ...soon, id: 'ch56-d009', base: '가다', answer: '가자마자', meaning: 'as soon as I go', wrong: ['갔자마자', '간자마자', '갈자마자'], explanation: 'Add 자마자 straight to the stem: 가자마자.' }),
  make({ ...soon, id: 'ch56-d010', base: '먹다', answer: '먹자마자', meaning: 'as soon as I eat', wrong: ['먹으자마자', '먹어자마자', '먹었자마자'], explanation: 'Add 자마자 straight to the stem: 먹자마자.' }),
  make({ ...soon, id: 'ch56-d011', base: '받다', answer: '받자마자', meaning: 'as soon as I get it', wrong: ['받으자마자', '받아자마자', '받은자마자'], explanation: 'Add 자마자 straight to the stem: 받자마자.' }),
  make({ ...soon, id: 'ch56-d012', base: '듣다', answer: '듣자마자', meaning: 'as soon as I hear it', wrong: ['들자마자', '들으자마자', '들었자마자'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣자마자.' }),
  make({ ...soon, id: 'ch56-d013', base: '만들다', answer: '만들자마자', meaning: 'as soon as I make it', wrong: ['만드자마자', '만들으자마자', '만든자마자'], explanation: 'Add 자마자 straight to the stem. ㄹ stays: 만들자마자.' }),
  make({ ...soon, id: 'ch56-d014', base: '눕다', answer: '눕자마자', meaning: 'as soon as I lie down', wrong: ['누우자마자', '누워자마자', '눕으자마자'], explanation: 'ㅂ changes only before a vowel, so 눕 stays: 눕자마자.' }),
  make({ ...soon, id: 'ch56-d015', base: '시작하다', answer: '시작하자마자', meaning: 'as soon as it starts', wrong: ['시작해자마자', '시작했자마자', '시작한자마자'], explanation: 'Add 자마자 to 하, not 해: 시작하자마자.' }),
  make({ ...soon, id: 'ch56-d016', base: '열다', answer: '열자마자', meaning: 'as soon as I open it', wrong: ['여자마자', '열으자마자', '열어자마자'], explanation: 'Add 자마자 straight to the stem. ㄹ stays: 열자마자.' }),
]
