import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 1 (Self Introduction). Original scripts using only grammar taught through
 * Chapter 1; none reuse the book's dialogues or its p.59 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch1')

export const chapter1Listening: ListeningItem[] = [
  l({
    id: 'ch1-l001', conceptId: 'vocabulary.countries',
    promptEn: 'Listen. Where is the man from?',
    script: [{ speaker: 'man', ko: '저는 베트남 사람입니다.' }],
    scriptEn: 'I am from Vietnam.',
    choices: ['태국', '베트남', '중국', '필리핀'], correctChoiceId: 'b',
    explanation: '베트남 사람 is a person from Vietnam.',
  }),
  l({
    id: 'ch1-l002', conceptId: 'vocabulary.introductions',
    promptEn: 'Listen. When would the woman say this?',
    script: [{ speaker: 'woman', ko: '처음 뵙겠습니다. 잘 부탁드립니다.' }],
    scriptEn: 'Nice to meet you. I look forward to working with you.',
    choices: ['When she meets someone for the first time', 'When she leaves work', 'When she says sorry', 'When she says thank you'], correctChoiceId: 'a',
    explanation: '처음 뵙겠습니다 and 잘 부탁드립니다 are set phrases for a first meeting.',
  }),
  l({
    id: 'ch1-l003', conceptId: 'grammar.imnida',
    promptEn: 'Listen. Where is the man from?',
    script: [
      { speaker: 'woman', ko: '미얀마 사람입니까?' },
      { speaker: 'man', ko: '아니요, 저는 라오스 사람입니다.' },
    ],
    scriptEn: 'Woman: Are you from Myanmar? Man: No, I am from Laos.',
    choices: ['미얀마', '캄보디아', '인도네시아', '라오스'], correctChoiceId: 'd',
    explanation: '입니까? asks, and 아니요 says no to Myanmar. Then 라오스 사람입니다 gives his country, Laos.',
  }),
  l({
    id: 'ch1-l004', conceptId: 'vocabulary.occupations',
    promptEn: 'Listen. What is the woman’s job?',
    script: [{ speaker: 'woman', ko: '저는 간호사입니다.' }],
    scriptEn: 'I am a nurse.',
    choices: ['의사', '요리사', '간호사', '점원'], correctChoiceId: 'c',
    explanation: '간호사 is a nurse. 의사, a doctor, also works in a hospital but is a different job.',
  }),
  l({
    id: 'ch1-l005', conceptId: 'grammar.eun-neun',
    promptEn: 'Listen. What is Tun Tun’s job?',
    script: [{ speaker: 'man', ko: '저는 목수입니다. 툰툰 씨는 운전기사입니다.' }],
    scriptEn: 'I am a carpenter. Tun Tun is a driver.',
    choices: ['목수', '운전기사', '기술자', '농부'], correctChoiceId: 'b',
    explanation: '은/는 marks who each sentence is about. 저는 goes with 목수, and 툰툰 씨는 goes with 운전기사 (driver).',
  }),
  l({
    id: 'ch1-l006', conceptId: 'culture.greetings',
    promptEn: 'Listen. What is polite for the man to do as he says this?',
    script: [{ speaker: 'man', ko: '선생님, 안녕하세요?' }],
    scriptEn: 'Hello, teacher.',
    choices: ['Bow to his teacher', 'Wave to his teacher with one hand', 'Bow to his doctor', 'Wave to a child'], correctChoiceId: 'a',
    explanation: '선생님 is a teacher. You greet a teacher politely, with 안녕하세요? and a bow.',
  }),
  l({
    id: 'ch1-l007', conceptId: 'vocabulary.introductions',
    promptEn: 'Listen. What is the man’s nationality?',
    script: [{ speaker: 'man', ko: '이름은 카말입니다. 국적은 스리랑카입니다.' }],
    scriptEn: 'My name is Kamal. My nationality is Sri Lankan.',
    choices: ['파키스탄', '네팔', '스리랑카', '방글라데시'], correctChoiceId: 'c',
    explanation: '국적 is nationality, and 이름 is name. His 국적 is 스리랑카.',
  }),
  l({
    id: 'ch1-l008', conceptId: 'grammar.imnida',
    promptEn: 'Listen. Which is true about the woman?',
    script: [
      { speaker: 'man', ko: '경찰관입니까?' },
      { speaker: 'woman', ko: '네, 경찰관입니다. 저는 한국 사람입니다.' },
    ],
    scriptEn: 'Man: Are you a police officer? Woman: Yes, I am a police officer. I am Korean.',
    choices: ['She is a Korean firefighter.', 'She is a police officer from China.', 'She is a Korean teacher.', 'She is a Korean police officer.'], correctChoiceId: 'd',
    explanation: '네 says yes to 경찰관입니까?, so she is a police officer. 한국 사람입니다 adds that she is Korean.',
  }),
]
