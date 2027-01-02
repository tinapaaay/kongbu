import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for -아요/어요: ㅏ/ㅗ stems, other vowels, consonant-final stems and 하다 verbs.
 * Wrong forms are real mistakes: the other ending, a missing or unmerged vowel, 요 on the dictionary form,
 * and spelling a form as it sounds. Uncontracted forms that are still correct (보아요, 마시어요) are never offered as wrong.
 * No drills for 을/를: it is a plain particle.
 */
const d = drillMaker('ch4')

export const chapter4Drills: Drill[] = [
  d({
    id: 'ch4-d001', conceptId: 'grammar.a-eoyo-polite',
    base: '자다', ending: '-아요/어요', answer: '자요',
    meaning: 'sleep / am sleeping',
    wrong: ['자아요', '자어요', '자다요'],
    explanation: 'The last vowel is ㅏ, so it takes 아요, and ㅏ + 아 merge into a single ㅏ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d002', conceptId: 'grammar.a-eoyo-polite',
    base: '일하다', ending: '-아요/어요', answer: '일해요',
    meaning: 'work / am working',
    wrong: ['일하요', '일하아요', '일하어요'],
    explanation: 'Every verb that ends in 하다 swaps 하다 for 해요. Don’t treat 하 like an ordinary ㅏ syllable.',
    typed: { also: ['일하여요'] },
  }),
  d({
    id: 'ch4-d003', conceptId: 'grammar.a-eoyo-polite',
    base: '쉬다', ending: '-아요/어요', answer: '쉬어요',
    meaning: 'take a break / am taking a break',
    wrong: ['쉬아요', '쉬요', '쉬여요'],
    explanation: 'ㅟ is not ㅏ or ㅗ, so it takes 어요, and these two vowels stay separate. Don’t write 여 for 어.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d004', conceptId: 'grammar.a-eoyo-polite',
    base: '마시다', ending: '-아요/어요', answer: '마셔요',
    meaning: 'drink / am drinking',
    wrong: ['마시요', '마시아요', '마시다요'],
    explanation: 'The last vowel is ㅣ, so it takes 어요, and ㅣ + 어 merge into ㅕ. 요 never goes straight onto the stem or the dictionary form.',
    typed: { also: ['마시어요'] },
  }),
  d({
    id: 'ch4-d005', conceptId: 'grammar.a-eoyo-polite',
    base: '보다', ending: '-아요/어요', answer: '봐요',
    meaning: 'watch / am watching',
    wrong: ['보요', '보어요', '바요'],
    explanation: 'The last vowel is ㅗ, so it takes 아요, and ㅗ + 아 merge into ㅘ. Keep the ㅗ inside the new vowel.',
    typed: { also: ['보아요'] },
  }),
  d({
    id: 'ch4-d006', conceptId: 'grammar.a-eoyo-polite',
    base: '먹다', ending: '-아요/어요', answer: '먹어요',
    meaning: 'eat / am eating',
    wrong: ['먹아요', '먹요', '머거요'],
    explanation: 'The vowel is ㅓ, so it takes 어요. The stem ends in ㄱ, so nothing merges; keep ㄱ under 머 even though it sounds like 거.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d007', conceptId: 'grammar.a-eoyo-polite',
    base: '읽다', ending: '-아요/어요', answer: '읽어요',
    meaning: 'read / am reading',
    wrong: ['읽아요', '읽요', '일거요'],
    explanation: 'The vowel is ㅣ, so it takes 어요. Keep both final consonants (ㄺ) in the spelling, even though you hear 일거.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d008', conceptId: 'grammar.a-eoyo-polite',
    base: '오다', ending: '-아요/어요', answer: '와요',
    meaning: 'come / am coming',
    wrong: ['오요', '오어요', '와아요'],
    explanation: 'The vowel is ㅗ, so it takes 아요, and ㅗ + 아 merge into ㅘ. Once merged, don’t add another 아.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d009', conceptId: 'grammar.a-eoyo-polite',
    base: '공부하다', ending: '-아요/어요', answer: '공부해요',
    meaning: 'study / am studying',
    wrong: ['공부하요', '공부하어요', '공부요'],
    explanation: 'A 하다 verb keeps the noun and swaps 하다 for 해요. Dropping 하 entirely leaves just the noun.',
    typed: { also: ['공부하여요'] },
  }),
  d({
    id: 'ch4-d010', conceptId: 'grammar.a-eoyo-polite',
    base: '가다', ending: '-아요/어요', answer: '가요',
    meaning: 'go / am going',
    wrong: ['가아요', '가어요', '가다요'],
    explanation: 'The last vowel is ㅏ, so it takes 아요, and ㅏ + 아 merge into a single ㅏ.',
    typed: { also: [] },
  }),
  // ---------- 을/를 (the short 우율 for 우유를 is also used, so it is never offered as wrong): draft, pending teacher review ----------
  d({
    id: 'ch4-d011', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '밥', ending: '을/를', answer: '밥을',
    meaning: 'rice (as the object)',
    wrong: ['밥를', '밥 을', '바블'],
    explanation: '밥 ends in ㅂ, so it takes 을. Write the noun as it is spelled, even though the sound moves over.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d012', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '우유', ending: '을/를', answer: '우유를',
    meaning: 'milk (as the object)',
    wrong: ['우유을', '우유 를', '우유으를'],
    explanation: '우유 ends in a vowel, so it takes 를. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d013', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '책', ending: '을/를', answer: '책을',
    meaning: 'a book (as the object)',
    wrong: ['책를', '책 을', '채글'],
    explanation: '책 ends in ㄱ, so it takes 을. Write the noun as it is spelled, even though the sound moves over.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d014', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '커피', ending: '을/를', answer: '커피를',
    meaning: 'coffee (as the object)',
    wrong: ['커피을', '커피 를', '커피으를'],
    explanation: '커피 ends in a vowel, so it takes 를. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d015', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '물', ending: '을/를', answer: '물을',
    meaning: 'water (as the object)',
    wrong: ['물를', '물 을', '물으를'],
    explanation: '물 ends in ㄹ, so it takes 을. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d016', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '사과', ending: '을/를', answer: '사과를',
    meaning: 'an apple (as the object)',
    wrong: ['사과을', '사과 를', '사과으를'],
    explanation: '사과 ends in a vowel, so it takes 를. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d017', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '빵', ending: '을/를', answer: '빵을',
    meaning: 'bread (as the object)',
    wrong: ['빵를', '빵 을', '빵으를'],
    explanation: '빵 ends in ㅇ, so it takes 을. No space before it.',
    typed: { also: [] },
  }),
  d({
    id: 'ch4-d018', reviewStatus: 'draft', conceptId: 'grammar.eul-reul',
    base: '영화', ending: '을/를', answer: '영화를',
    meaning: 'a movie (as the object)',
    wrong: ['영화을', '영화 를', '영화으를'],
    explanation: '영화 ends in a vowel, so it takes 를. No space before it.',
    typed: { also: [] },
  }),
]
