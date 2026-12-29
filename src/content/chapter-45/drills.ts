import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch45')
const thinking = { conceptId: 'grammar.eulkka-hada', ending: '-(으)ㄹ까 하다' }
const not = { conceptId: 'grammar.ji-malgo', ending: '-지 말고' }

/** Original draft practice; pending teacher review. */
export const chapter45Drills: Drill[] = [
  make({ ...thinking, id: 'ch45-d001', base: '가다', answer: '갈까 해요', meaning: 'I’m thinking of going', wrong: ['가을까 해요', '가까 해요', '가는까 해요'], explanation: 'The stem ends in a vowel, so add ㄹ까: 갈까 해요.' }),
  make({ ...thinking, id: 'ch45-d002', base: '읽다', answer: '읽을까 해요', meaning: 'I’m thinking of reading', wrong: ['읽까 해요', '읽어까 해요', '읽는까 해요'], explanation: 'The stem ends in a consonant, so add 을까: 읽을까 해요.' }),
  make({ ...thinking, id: 'ch45-d003', base: '살다', answer: '살까 해요', meaning: 'I’m thinking of living there', wrong: ['살을까 해요', '사을까 해요', '살아까 해요'], explanation: 'The stem already ends in ㄹ, so add 까: 살까 해요.' }),
  make({ ...thinking, id: 'ch45-d004', base: '듣다', answer: '들을까 해요', meaning: 'I’m thinking of listening', wrong: ['듣을까 해요', '들까 해요', '듣까 해요'], explanation: 'ㄷ changes to ㄹ before 으: 들을까 해요.' }),
  make({ ...thinking, id: 'ch45-d005', base: '굽다', answer: '구울까 해요', meaning: 'I’m thinking of grilling', wrong: ['굽을까 해요', '구을까 해요', '굽까 해요'], explanation: 'ㅂ changes to 우: 구울까 해요.' }),
  make({ ...thinking, id: 'ch45-d006', base: '시작하다', answer: '시작할까 해요', meaning: 'I’m thinking of starting', wrong: ['시작하을까 해요', '시작해까 해요', '시작하까 해요'], explanation: '하 ends in a vowel, so add ㄹ까: 시작할까 해요.' }),
  make({ ...thinking, id: 'ch45-d007', base: '바꾸다', answer: '바꿀까 해요', meaning: 'I’m thinking of changing it', wrong: ['바꾸을까 해요', '바꿔까 해요', '바꾸까 해요'], explanation: 'The stem ends in a vowel, so add ㄹ까: 바꿀까 해요.' }),
  make({ ...thinking, id: 'ch45-d008', base: '찾다', answer: '찾을까 해요', meaning: 'I’m thinking of looking for it', wrong: ['찾까 해요', '찾아까 해요', '찾는까 해요'], explanation: 'The stem ends in a consonant, so add 을까: 찾을까 해요.' }),
  make({ ...not, id: 'ch45-d009', base: '가다', answer: '가지 말고', meaning: 'don’t go; instead …', wrong: ['간지 말고', '가 말고', '갈지 말고'], explanation: 'Add 지 말고 straight to the stem: 가지 말고.' }),
  make({ ...not, id: 'ch45-d010', base: '먹다', answer: '먹지 말고', meaning: 'don’t eat; instead …', wrong: ['먹으지 말고', '먹어지 말고', '먹는 말고'], explanation: 'Add 지 말고 straight to the stem: 먹지 말고.' }),
  make({ ...not, id: 'ch45-d011', base: '듣다', answer: '듣지 말고', meaning: 'don’t listen; instead …', wrong: ['들지 말고', '들으지 말고', '들어지 말고'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣지 말고.' }),
  make({ ...not, id: 'ch45-d012', base: '만들다', answer: '만들지 말고', meaning: 'don’t make; instead …', wrong: ['만드지 말고', '만들으지 말고', '만들어지 말고'], explanation: 'Add 지 말고 straight to the stem. ㄹ stays: 만들지 말고.' }),
  make({ ...not, id: 'ch45-d013', base: '눕다', answer: '눕지 말고', meaning: 'don’t lie down; instead …', wrong: ['누우지 말고', '누워지 말고', '눕으지 말고'], explanation: 'ㅂ changes only before a vowel, so 눕 stays: 눕지 말고.' }),
  make({ ...not, id: 'ch45-d014', base: '걱정하다', answer: '걱정하지 말고', meaning: 'don’t worry; instead …', wrong: ['걱정해지 말고', '걱정한지 말고', '걱정할지 말고'], explanation: 'Add 지 말고 to 하, not 해: 걱정하지 말고.' }),
  make({ ...not, id: 'ch45-d015', base: '물', answer: '물 말고', meaning: 'not water, but …', wrong: ['물지 말고', '물이지 말고', '물하지 말고'], explanation: '물 is a noun, so just add 말고: 물 말고.' }),
  make({ ...not, id: 'ch45-d016', base: '뛰다', answer: '뛰지 말고', meaning: 'don’t run; instead …', wrong: ['뛰어지 말고', '뛰으지 말고', '뛴지 말고'], explanation: 'Add 지 말고 straight to the stem: 뛰지 말고.' }),
]
