import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for 이/가 있어요, 없어요: five consonant-final and five vowel-final nouns, five of each verb.
 * Wrong forms are real mistakes: the other particle, no space before 있어요/없어요, and either 에 (the place particle,
 * said about where something is) or 아니에요 (Chapter 2's "is not", said about what something is).
 * No drills for 에 (place): it is a plain particle that never changes form.
 */
const d = drillMaker('ch3')

export const chapter3Drills: Drill[] = [
  d({
    id: 'ch3-d001', conceptId: 'grammar.i-ga-itda-eopda',
    base: '우산', ending: '이/가 있어요', answer: '우산이 있어요',
    meaning: 'I have an umbrella / there is an umbrella',
    wrong: ['우산가 있어요', '우산이있어요', '우산에 있어요'],
    explanation: 'The noun ends in a consonant, so it takes 이. Leave a space before 있어요. 우산에 있어요 is about where something is (에 marks a place).',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d002', conceptId: 'grammar.i-ga-itda-eopda',
    base: '세탁기', ending: '이/가 없어요', answer: '세탁기가 없어요',
    meaning: 'there is no washer',
    wrong: ['세탁기이 없어요', '세탁기가없어요', '세탁기가 아니에요'],
    explanation: 'The noun ends in a vowel, so it takes 가. Leave a space before 없어요. 세탁기가 아니에요 says what something is not, not that it is missing.',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d003', conceptId: 'grammar.i-ga-itda-eopda',
    base: '에어컨', ending: '이/가 있어요', answer: '에어컨이 있어요',
    meaning: 'there is an air conditioner',
    wrong: ['에어컨가 있어요', '에어컨이있어요', '에어컨에 있어요'],
    explanation: 'The noun ends in a consonant, so it takes 이. Leave a space before 있어요. 에어컨에 있어요 is about where something is (에 marks a place).',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d004', conceptId: 'grammar.i-ga-itda-eopda',
    base: '소파', ending: '이/가 없어요', answer: '소파가 없어요',
    meaning: 'there is no sofa',
    wrong: ['소파이 없어요', '소파가없어요', '소파가 아니에요'],
    explanation: 'The noun ends in a vowel, so it takes 가. Leave a space before 없어요. 소파가 아니에요 says what something is not, not that it is missing.',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d005', conceptId: 'grammar.i-ga-itda-eopda',
    base: '식탁', ending: '이/가 있어요', answer: '식탁이 있어요',
    meaning: 'there is a table',
    wrong: ['식탁가 있어요', '식탁이있어요', '식탁에 있어요'],
    explanation: 'The noun ends in a consonant, so it takes 이. Leave a space before 있어요. 식탁에 있어요 is about where something is (에 marks a place).',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d006', conceptId: 'grammar.i-ga-itda-eopda',
    base: '냉장고', ending: '이/가 있어요', answer: '냉장고가 있어요',
    meaning: 'there is a refrigerator',
    wrong: ['냉장고이 있어요', '냉장고가있어요', '냉장고에 있어요'],
    explanation: 'The noun ends in a vowel, so it takes 가. Leave a space before 있어요. 냉장고에 있어요 is about where something is (에 marks a place).',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d007', conceptId: 'grammar.i-ga-itda-eopda',
    base: '지갑', ending: '이/가 없어요', answer: '지갑이 없어요',
    meaning: 'I don’t have a wallet',
    wrong: ['지갑가 없어요', '지갑이없어요', '지갑이 아니에요'],
    explanation: 'The noun ends in a consonant, so it takes 이. Leave a space before 없어요. 지갑이 아니에요 says what something is not, not that it is missing.',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d008', conceptId: 'grammar.i-ga-itda-eopda',
    base: '전자레인지', ending: '이/가 있어요', answer: '전자레인지가 있어요',
    meaning: 'there is a microwave',
    wrong: ['전자레인지이 있어요', '전자레인지가있어요', '전자레인지에 있어요'],
    explanation: 'The noun ends in a vowel, so it takes 가. Leave a space before 있어요. 전자레인지에 있어요 is about where something is (에 marks a place).',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d009', conceptId: 'grammar.i-ga-itda-eopda',
    base: '거울', ending: '이/가 없어요', answer: '거울이 없어요',
    meaning: 'there is no mirror',
    wrong: ['거울가 없어요', '거울이없어요', '거울이 아니에요'],
    explanation: 'The noun ends in a consonant, so it takes 이. Leave a space before 없어요. 거울이 아니에요 says what something is not, not that it is missing.',
    typed: { also: [] },
  }),
  d({
    id: 'ch3-d010', conceptId: 'grammar.i-ga-itda-eopda',
    base: '휴지', ending: '이/가 없어요', answer: '휴지가 없어요',
    meaning: 'there is no toilet paper',
    wrong: ['휴지이 없어요', '휴지가없어요', '휴지가 아니에요'],
    explanation: 'The noun ends in a vowel, so it takes 가. Leave a space before 없어요. 휴지가 아니에요 says what something is not, not that it is missing.',
    typed: { also: [] },
  }),
]
