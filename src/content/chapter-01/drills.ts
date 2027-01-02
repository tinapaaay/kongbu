import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft practice; pending teacher review. Every wrong form is a spelling, spacing or particle mistake.
 * The spoken short form of 입니다 after a vowel (의삽니다) is correct Korean, so it is never offered as a wrong answer.
 */
const d = drillMaker('ch1')

export const chapter1Drills: Drill[] = [
  d({
    id: 'ch1-d001', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '학생', ending: '입니다', answer: '학생입니다',
    meaning: '(I) am a student',
    wrong: ['학생임니다', '학생 입니다', '학생습니다'],
    explanation: 'To tell, put 입니다 right after the noun, with no space. It sounds like [임니다] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d002', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '의사', ending: '입니다', answer: '의사입니다',
    meaning: '(I) am a doctor',
    wrong: ['의사임니다', '의사 입니다', '의사습니다'],
    explanation: 'To tell, put 입니다 right after the noun, with no space. It sounds like [임니다] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d003', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '회사원', ending: '입니까?', answer: '회사원입니까?',
    meaning: 'are (you) a company employee?',
    wrong: ['회사원임니까?', '회사원 입니까?', '회사원입니가?'],
    explanation: 'To ask, put 입니까? right after the noun, with no space. It sounds like [임니까] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d004', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '간호사', ending: '입니까?', answer: '간호사입니까?',
    meaning: 'are (you) a nurse?',
    wrong: ['간호사임니까?', '간호사 입니까?', '간호사입니가?'],
    explanation: 'To ask, put 입니까? right after the noun, with no space. It sounds like [임니까] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d005', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '농부', ending: '입니다', answer: '농부입니다',
    meaning: '(I) am a farmer',
    wrong: ['농부임니다', '농부 입니다', '농부습니다'],
    explanation: 'To tell, put 입니다 right after the noun, with no space. It sounds like [임니다] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d006', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '경찰관', ending: '입니까?', answer: '경찰관입니까?',
    meaning: 'are (you) a police officer?',
    wrong: ['경찰관임니까?', '경찰관 입니까?', '경찰관입니가?'],
    explanation: 'To ask, put 입니까? right after the noun, with no space. It sounds like [임니까] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d007', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '베트남 사람', ending: '입니다', answer: '베트남 사람입니다',
    meaning: '(I) am from Vietnam',
    wrong: ['베트남 사람임니다', '베트남 사람 입니다', '베트남 사람습니다'],
    explanation: 'To tell, put 입니다 right after the noun, with no space. It sounds like [임니다] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d008', reviewStatus: 'draft', conceptId: 'grammar.imnida',
    base: '한국 사람', ending: '입니까?', answer: '한국 사람입니까?',
    meaning: 'are (you) Korean?',
    wrong: ['한국 사람임니까?', '한국 사람 입니까?', '한국 사람입니가?'],
    explanation: 'To ask, put 입니까? right after the noun, with no space. It sounds like [임니까] but is written with ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d009', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '이름', ending: '은/는', answer: '이름은',
    meaning: 'name (as the topic)',
    wrong: ['이름는', '이름 은', '이르믄'],
    explanation: '이름 ends in ㅁ, so it takes 은. Write the noun as it is spelled, even though the sound moves over.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d010', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '저', ending: '은/는', answer: '저는',
    meaning: 'I (as the topic)',
    wrong: ['저은', '저 는', '제는'],
    explanation: '저 ends in a vowel, so it takes 는. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d011', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '선생님', ending: '은/는', answer: '선생님은',
    meaning: 'the teacher (as the topic)',
    wrong: ['선생님는', '선생님 은', '선생니믄'],
    explanation: '선생님 ends in ㅁ, so it takes 은. Write the noun as it is spelled, even though the sound moves over.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d012', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '의사', ending: '은/는', answer: '의사는',
    meaning: 'the doctor (as the topic)',
    wrong: ['의사은', '의사 는', '의사으는'],
    explanation: '의사 ends in a vowel, so it takes 는. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d013', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '한국', ending: '은/는', answer: '한국은',
    meaning: 'Korea (as the topic)',
    wrong: ['한국는', '한국 은', '한구근'],
    explanation: '한국 ends in ㄱ, so it takes 은. Write the noun as it is spelled, even though the sound moves over.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d014', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '요리사', ending: '은/는', answer: '요리사는',
    meaning: 'the cook (as the topic)',
    wrong: ['요리사은', '요리사 는', '요리사으는'],
    explanation: '요리사 ends in a vowel, so it takes 는. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d015', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '학생', ending: '은/는', answer: '학생은',
    meaning: 'the student (as the topic)',
    wrong: ['학생는', '학생 은', '학생으는'],
    explanation: '학생 ends in ㅇ, so it takes 은. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch1-d016', reviewStatus: 'draft', conceptId: 'grammar.eun-neun',
    base: '민수 씨', ending: '은/는', answer: '민수 씨는',
    meaning: 'Minsu (as the topic)',
    wrong: ['민수 씨은', '민수 씨 는', '민수 씨으는'],
    explanation: '민수 씨 ends in a vowel, so it takes 는. No space before it.',
    typed: { also: [] },
  }),
]
