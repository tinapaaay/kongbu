import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch29')
const can = { conceptId: 'grammar.eul-su-itda', ending: '-(으)ㄹ 수 있다' }
const mustNot = { conceptId: 'grammar.eumyeon-an-doeda', ending: '-(으)면 안 되다' }

/** Original draft practice; pending teacher review. */
export const chapter29Drills: Drill[] = [
  make({ ...can, id: 'ch29-d001', base: '앉다', answer: '앉을 수 있어요', meaning: 'can sit', wrong: ['앉 수 있어요', '앉으 수 있어요', '앉는 수 있어요'], explanation: 'The stem ends in a consonant, so add 을: 앉을 수 있어요.' }),
  make({ ...can, id: 'ch29-d002', base: '보다', answer: '볼 수 있어요', meaning: 'can see or watch', wrong: ['보을 수 있어요', '보 수 있어요', '본 수 있어요'], explanation: 'The stem ends in a vowel, so 보 + ㄹ → 볼.' }),
  make({ ...can, id: 'ch29-d003', base: '살다', answer: '살 수 있어요', meaning: 'can live', wrong: ['살을 수 있어요', '사을 수 있어요', '살으 수 있어요'], explanation: 'The stem already ends in ㄹ, so nothing is added: 살 수 있어요.' }),
  make({ ...can, id: 'ch29-d004', base: '듣다', answer: '들을 수 있어요', meaning: 'can listen or hear', wrong: ['듣을 수 있어요', '들 수 있어요', '듣으 수 있어요'], explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel: 들을 수 있어요.' }),
  make({ ...can, id: 'ch29-d005', base: '돕다', answer: '도울 수 있어요', meaning: 'can help', wrong: ['돕을 수 있어요', '도을 수 있어요', '돕울 수 있어요'], explanation: 'In 돕다, ㅂ changes to 우 before 을: 도우 + ㄹ → 도울.' }),
  make({ ...can, id: 'ch29-d006', base: '주차하다', answer: '주차할 수 있어요', meaning: 'can park', wrong: ['주차하을 수 있어요', '주차해 수 있어요', '주차하 수 있어요'], explanation: 'The stem ends in a vowel, so 하 + ㄹ → 할.' }),
  make({ ...can, id: 'ch29-d007', base: '빌리다', answer: '빌릴 수 있어요', meaning: 'can borrow', wrong: ['빌리을 수 있어요', '빌려 수 있어요', '빌리 수 있어요'], explanation: 'The stem ends in a vowel, so 리 + ㄹ → 릴.' }),
  make({ ...can, id: 'ch29-d008', base: '받다', answer: '받을 수 있어요', meaning: 'can receive', wrong: ['받 수 있어요', '받으 수 있어요', '받아 수 있어요'], explanation: 'The stem ends in a consonant, so add 을: 받을 수 있어요.' }),
  make({ ...mustNot, id: 'ch29-d009', base: '뛰다', answer: '뛰면 안 돼요', meaning: 'must not run', wrong: ['뛰으면 안 돼요', '뛰어면 안 돼요', '뛸면 안 돼요'], explanation: 'The stem ends in a vowel, so add 면.' }),
  make({ ...mustNot, id: 'ch29-d010', base: '찍다', answer: '찍으면 안 돼요', meaning: 'must not take (a photo)', wrong: ['찍면 안 돼요', '찍어면 안 돼요', '찍을면 안 돼요'], explanation: 'The stem ends in a consonant, so add 으면.' }),
  make({ ...mustNot, id: 'ch29-d011', base: '놀다', answer: '놀면 안 돼요', meaning: 'must not play', wrong: ['놀으면 안 돼요', '노면 안 돼요', '놀아면 안 돼요'], explanation: 'A stem ending in ㄹ takes 면, with no 으: 놀면.' }),
  make({ ...mustNot, id: 'ch29-d012', base: '걷다', answer: '걸으면 안 돼요', meaning: 'must not walk', wrong: ['걷으면 안 돼요', '걷면 안 돼요', '걸면 안 돼요'], explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel: 걸으면.' }),
  make({ ...mustNot, id: 'ch29-d013', base: '눕다', answer: '누우면 안 돼요', meaning: 'must not lie down', wrong: ['눕으면 안 돼요', '눕면 안 돼요', '누으면 안 돼요'], explanation: 'In 눕다, ㅂ changes to 우 before a vowel: 누우면.' }),
  make({ ...mustNot, id: 'ch29-d014', base: '늦다', answer: '늦으면 안 돼요', meaning: 'must not be late', wrong: ['늦면 안 돼요', '늦어면 안 돼요', '늦을면 안 돼요'], explanation: 'The stem ends in a consonant, so add 으면.' }),
  make({ ...mustNot, id: 'ch29-d015', base: '사용하다', answer: '사용하면 안 돼요', meaning: 'must not use', wrong: ['사용하으면 안 돼요', '사용해면 안 돼요', '사용할면 안 돼요'], explanation: 'Add 면 to 하, not 해: 사용하면.' }),
  make({ ...mustNot, id: 'ch29-d016', base: '만지다', answer: '만지면 안 돼요', meaning: 'must not touch', wrong: ['만지으면 안 돼요', '만져면 안 돼요', '만질면 안 돼요'], explanation: 'The stem ends in a vowel, so add 면.' }),
]
