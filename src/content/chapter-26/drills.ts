import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch26')
const permission = { conceptId: 'grammar.a-eo-do-doeda', ending: '-아도/어도 되다' }
const contrast = { conceptId: 'grammar.neunde-contrast', ending: '-는데/(으)ㄴ데' }

/** Original draft practice; pending teacher review. */
export const chapter26Drills: Drill[] = [
  make({ ...permission, id: 'ch26-d001', base: '사다', answer: '사도 돼요', meaning: 'may buy', wrong: ['사어도 돼요', '사으도 돼요', '사야도 돼요'], explanation: 'The stem 사 already ends in ㅏ, so 사 + 아도 becomes 사도.' }),
  make({ ...permission, id: 'ch26-d002', base: '입다', answer: '입어도 돼요', meaning: 'may wear', wrong: ['입아도 돼요', '입도 돼요', '이워도 돼요'], explanation: 'The stem vowel is ㅣ, so add 어도. ㅂ does not change in 입다.' }),
  make({ ...permission, id: 'ch26-d003', base: '바꾸다', answer: '바꿔도 돼요', meaning: 'may change or exchange', wrong: ['바꾸도 돼요', '바꾸아도 돼요', '바꿔어도 돼요'], explanation: '바꾸 + 어도 joins into 바꿔도.' }),
  make({ ...permission, id: 'ch26-d004', base: '마시다', answer: '마셔도 돼요', meaning: 'may drink', wrong: ['마시도 돼요', '마시아도 돼요', '마셔어도 돼요'], explanation: '마시 + 어도 joins into 마셔도.' }),
  make({ ...permission, id: 'ch26-d005', base: '사용하다', answer: '사용해도 돼요', meaning: 'may use', wrong: ['사용하도 돼요', '사용하어도 돼요', '사용해어도 돼요'], explanation: '하다 becomes 해, then add 도: 사용해도.' }),
  make({ ...permission, id: 'ch26-d006', base: '돕다', answer: '도와도 돼요', meaning: 'may help', wrong: ['돕아도 돼요', '도워도 돼요', '돕도 돼요'], explanation: 'In 돕다, ㅂ changes and joins 아 as 와: 도와도.' }),
  make({ ...permission, id: 'ch26-d007', base: '크다', answer: '커도 돼요', meaning: 'it is okay if it is big', wrong: ['크도 돼요', '크어도 돼요', '카도 돼요'], explanation: 'ㅡ drops before 어: 크 + 어도 → 커도. With an adjective, the meaning is “it is okay if…”' }),
  make({ ...permission, id: 'ch26-d008', base: '부르다', answer: '불러도 돼요', meaning: 'may call or sing', wrong: ['부르도 돼요', '부르어도 돼요', '불르도 돼요'], explanation: 'In 부르다, 르 changes before 어 and an extra ㄹ appears: 불러도.' }),
  make({ ...contrast, id: 'ch26-d009', base: '읽다', answer: '읽는데', meaning: 'someone reads, but…', wrong: ['읽은데', '읽으는데', '읽어는데'], explanation: '읽다 is an action verb, so add 는데 to the stem.' }),
  make({ ...contrast, id: 'ch26-d010', base: '살다', answer: '사는데', meaning: 'someone lives there, but…', wrong: ['살는데', '살은데', '살으는데'], explanation: 'ㄹ drops before ㄴ: 살 + 는데 → 사는데.' }),
  make({ ...contrast, id: 'ch26-d011', base: '있다', answer: '있는데', meaning: 'there is one, but…', wrong: ['있은데', '있으는데', '있어는데'], explanation: '있다 and 없다 take 는데, just like action verbs.' }),
  make({ ...contrast, id: 'ch26-d012', base: '높다', answer: '높은데', meaning: 'it is high, but…', wrong: ['높는데', '높으는데', '높아는데'], explanation: '높다 is an adjective and its stem ends in a consonant, so add 은데.' }),
  make({ ...contrast, id: 'ch26-d013', base: '느리다', answer: '느린데', meaning: 'it is slow, but…', wrong: ['느리는데', '느리은데', '느려은데'], explanation: '느리다 is an adjective and its stem ends in a vowel, so add ㄴ데.' }),
  make({ ...contrast, id: 'ch26-d014', base: '쉽다', answer: '쉬운데', meaning: 'it is easy, but…', wrong: ['쉽은데', '쉽는데', '쉬은데'], explanation: 'ㅂ changes to 우, then add ㄴ데: 쉬운데.' }),
  make({ ...contrast, id: 'ch26-d015', base: '달다', answer: '단데', meaning: 'it is sweet, but…', wrong: ['달은데', '달는데', '달데'], explanation: '달다 (sweet) is an adjective. ㄹ drops before ㄴ데: 단데.' }),
  make({ ...contrast, id: 'ch26-d016', base: '편하다', answer: '편한데', meaning: 'it is comfortable, but…', wrong: ['편하는데', '편하은데', '편해는데'], explanation: '편하다 is an adjective, so 하 takes ㄴ데: 편한데.' }),
]
