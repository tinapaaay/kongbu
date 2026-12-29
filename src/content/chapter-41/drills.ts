import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch41')
const either = { conceptId: 'grammar.geona', ending: '-거나' }
const onlyif = { conceptId: 'grammar.aya-eoya', ending: '-아야/어야' }

/** Original draft practice; pending teacher review. */
export const chapter41Drills: Drill[] = [
  make({ ...either, id: 'ch41-d001', base: '보다', answer: '보거나', meaning: 'watch or …', wrong: ['보으거나', '봐거나', '본거나'], explanation: 'Add 거나 straight to the stem: 보거나.' }),
  make({ ...either, id: 'ch41-d002', base: '먹다', answer: '먹거나', meaning: 'eat or …', wrong: ['먹으거나', '먹이나', '먹어거나'], explanation: 'Add 거나 straight to the stem: 먹거나.' }),
  make({ ...either, id: 'ch41-d003', base: '듣다', answer: '듣거나', meaning: 'listen or …', wrong: ['들거나', '들으거나', '들어거나'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣거나.' }),
  make({ ...either, id: 'ch41-d004', base: '만들다', answer: '만들거나', meaning: 'make or …', wrong: ['만드거나', '만들으거나', '만든거나'], explanation: 'Add 거나 straight to the stem. ㄹ stays: 만들거나.' }),
  make({ ...either, id: 'ch41-d005', base: '덥다', answer: '덥거나', meaning: 'hot or …', wrong: ['더우거나', '더워거나', '더운거나'], explanation: 'ㅂ changes only before a vowel, so 덥 stays: 덥거나.' }),
  make({ ...either, id: 'ch41-d006', base: '책', answer: '책이나', meaning: 'a book or …', wrong: ['책거나', '책나', '책이거나는'], explanation: '책 is a noun ending in a consonant, so add 이나: 책이나.' }),
  make({ ...either, id: 'ch41-d007', base: '우유', answer: '우유나', meaning: 'milk or …', wrong: ['우유이나', '우유와나', '우유으나'], explanation: '우유 is a noun ending in a vowel, so add 나: 우유나.' }),
  make({ ...either, id: 'ch41-d008', base: '청소하다', answer: '청소하거나', meaning: 'clean or …', wrong: ['청소해거나', '청소한거나', '청소이나'], explanation: 'Add 거나 to 하, not 해: 청소하거나.' }),
  make({ ...onlyif, id: 'ch41-d009', base: '가다', answer: '가야', meaning: 'only if you go', wrong: ['가아야', '간야', '갈야'], explanation: '가 and 아 join into one: 가야.' }),
  make({ ...onlyif, id: 'ch41-d010', base: '먹다', answer: '먹어야', meaning: 'only if you eat', wrong: ['먹아야', '먹야', '먹으야'], explanation: 'The vowel is ㅓ, so add 어야: 먹어야.' }),
  make({ ...onlyif, id: 'ch41-d011', base: '연습하다', answer: '연습해야', meaning: 'only if you practice', wrong: ['연습하야', '연습하어야', '연습해아야'], explanation: '하다 becomes 해야: 연습해야.' }),
  make({ ...onlyif, id: 'ch41-d012', base: '듣다', answer: '들어야', meaning: 'only if you listen', wrong: ['듣어야', '들아야', '들으야'], explanation: 'ㄷ changes to ㄹ before a vowel: 들어야.' }),
  make({ ...onlyif, id: 'ch41-d013', base: '돕다', answer: '도와야', meaning: 'only if you help', wrong: ['돕아야', '도워야', '도우야'], explanation: '돕다 changes to 도와: 도와야.' }),
  make({ ...onlyif, id: 'ch41-d014', base: '쓰다', answer: '써야', meaning: 'only if you use it', wrong: ['쓰어야', '쓰야', '싸야'], explanation: 'ㅡ drops before 어: 써야.' }),
  make({ ...onlyif, id: 'ch41-d015', base: '빠르다', answer: '빨라야', meaning: 'only if it is fast', wrong: ['빠르아야', '빠라야', '빨러야'], explanation: '르 changes to ㄹ라 after ㅏ: 빨라야.' }),
  make({ ...onlyif, id: 'ch41-d016', base: '마시다', answer: '마셔야', meaning: 'only if you drink it', wrong: ['마시야', '마사야', '마시아야'], explanation: 'ㅣ and 어 join into ㅕ: 마셔야.' }),
]
