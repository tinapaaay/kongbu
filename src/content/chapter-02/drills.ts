import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/** Original draft noun-predicate practice; no drills for the plain ownership particle. */
const d = drillMaker('ch2')

export const chapter2Drills: Drill[] = [
  d({
    id: 'ch2-d001', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '볼펜', ending: '이에요/예요', answer: '볼펜이에요',
    meaning: 'is a ballpoint pen',
    wrong: ['볼펜예요', '볼펜이예요', '볼펜에요'],
    explanation: 'The last syllable ends in ㄴ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d002', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '달력', ending: '이에요/예요', answer: '달력이에요',
    meaning: 'is a calendar',
    wrong: ['달력예요', '달력이예요', '달력에요'],
    explanation: 'The last syllable ends in ㄱ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d003', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '안경', ending: '이에요/예요', answer: '안경이에요',
    meaning: 'are glasses',
    wrong: ['안경예요', '안경이예요', '안경에요'],
    explanation: 'The last syllable ends in ㅇ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d004', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '가족사진', ending: '이에요/예요', answer: '가족사진이에요',
    meaning: 'is a family picture',
    wrong: ['가족사진예요', '가족사진이예요', '가족사진에요'],
    explanation: 'The last syllable ends in ㄴ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d005', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '여권', ending: '이에요/예요', answer: '여권이에요',
    meaning: 'is a passport',
    wrong: ['여권예요', '여권이예요', '여권에요'],
    explanation: 'The last syllable ends in ㄴ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d006', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '지갑', ending: '이에요/예요', answer: '지갑이에요',
    meaning: 'is a wallet',
    wrong: ['지갑예요', '지갑이예요', '지갑에요'],
    explanation: 'The last syllable ends in ㅂ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d007', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '가방', ending: '이에요/예요', answer: '가방이에요',
    meaning: 'is a bag',
    wrong: ['가방예요', '가방이예요', '가방에요'],
    explanation: 'The last syllable ends in ㅇ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d008', reviewStatus: 'draft', conceptId: 'grammar.ieyo-yeyo',
    base: '이불', ending: '이에요/예요', answer: '이불이에요',
    meaning: 'is a blanket',
    wrong: ['이불예요', '이불이예요', '이불에요'],
    explanation: 'The last syllable ends in ㄹ. Retain the copula’s 이 before 에요; keep the noun and its ending together.',
  }),
  d({
    id: 'ch2-d009', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '연필', ending: '이/가 아니에요', answer: '연필이 아니에요',
    meaning: 'is not a pencil',
    wrong: ['연필가 아니에요', '연필이 아니예요', '연필이아니에요'],
    explanation: 'After a final consonant, use 이. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d010', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '거울', ending: '이/가 아니에요', answer: '거울이 아니에요',
    meaning: 'is not a mirror',
    wrong: ['거울가 아니에요', '거울이 아니예요', '거울이아니에요'],
    explanation: 'After a final consonant, use 이. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d011', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '여권', ending: '이/가 아니에요', answer: '여권이 아니에요',
    meaning: 'is not a passport',
    wrong: ['여권가 아니에요', '여권이 아니예요', '여권이아니에요'],
    explanation: 'After a final consonant, use 이. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d012', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '안경', ending: '이/가 아니에요', answer: '안경이 아니에요',
    meaning: 'are not glasses',
    wrong: ['안경가 아니에요', '안경이 아니예요', '안경이아니에요'],
    explanation: 'After a final consonant, use 이. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d013', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '시계', ending: '이/가 아니에요', answer: '시계가 아니에요',
    meaning: 'is not a clock or watch',
    wrong: ['시계이 아니에요', '시계가 아니예요', '시계가아니에요'],
    explanation: 'After a vowel, use 가. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d014', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '가위', ending: '이/가 아니에요', answer: '가위가 아니에요',
    meaning: 'are not scissors',
    wrong: ['가위이 아니에요', '가위가 아니예요', '가위가아니에요'],
    explanation: 'After a vowel, use 가. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d015', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '휴지', ending: '이/가 아니에요', answer: '휴지가 아니에요',
    meaning: 'is not toilet paper',
    wrong: ['휴지이 아니에요', '휴지가 아니예요', '휴지가아니에요'],
    explanation: 'After a vowel, use 가. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
  d({
    id: 'ch2-d016', reviewStatus: 'draft', conceptId: 'grammar.i-ga-anieyo',
    base: '열쇠', ending: '이/가 아니에요', answer: '열쇠가 아니에요',
    meaning: 'is not a key',
    wrong: ['열쇠이 아니에요', '열쇠가 아니예요', '열쇠가아니에요'],
    explanation: 'After a vowel, use 가. Keep a space before the separate negative adjective, whose standard polite spelling uses 에요 rather than 예요.',
  }),
]
