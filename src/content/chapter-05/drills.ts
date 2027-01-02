import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for -았/었-: ㅏ/ㅗ stems, other vowels, consonant-final stems and 하다 verbs, all from
 * Chapter 4's verbs. Wrong forms are real mistakes: the other vowel (가었어요), no merging (자았어요), forgetting the past
 * (마셔요), and spelling ㅆ as ㅅ or by sound (갓어요, 머겄어요). Uncontracted forms that are still correct (보았어요)
 * are never offered as wrong. No drills for 에 (time): it is a plain particle.
 */
const d = drillMaker('ch5')

export const chapter5Drills: Drill[] = [
  d({
    id: 'ch5-d001', conceptId: 'grammar.at-eot-past',
    base: '자다', ending: '-았/었어요', answer: '잤어요',
    meaning: 'slept',
    wrong: ['자았어요', '자었어요', '잣어요'],
    explanation: 'The last vowel is ㅏ, so it takes 았, and ㅏ + 았 merge into one syllable. The final consonant is a double ㅆ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d002', conceptId: 'grammar.at-eot-past',
    base: '가다', ending: '-았/었어요', answer: '갔어요',
    meaning: 'went',
    wrong: ['가았어요', '가었어요', '갓어요'],
    explanation: 'ㅏ takes 았, and the two ㅏ sounds merge. Write the double ㅆ, even though a single ㅅ sounds the same.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d003', conceptId: 'grammar.at-eot-past',
    base: '오다', ending: '-았/었어요', answer: '왔어요',
    meaning: 'came',
    wrong: ['오았어요', '오었어요', '왓어요'],
    explanation: 'ㅗ takes 았, and ㅗ + 았 merge into ㅘ with a double ㅆ underneath.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d004', conceptId: 'grammar.at-eot-past',
    base: '보다', ending: '-았/었어요', answer: '봤어요',
    meaning: 'watched, saw',
    wrong: ['보었어요', '봐요', '봣어요'],
    explanation: 'ㅗ takes 았, not 었, and ㅗ + 았 merge into ㅘ. Without ㅆ the form is present, not past.',
    typed: { also: ['보았어요'] },
  }),
  d({
    id: 'ch5-d005', conceptId: 'grammar.at-eot-past',
    base: '먹다', ending: '-았/었어요', answer: '먹었어요',
    meaning: 'ate',
    wrong: ['먹았어요', '먹어요', '머겄어요'],
    explanation: 'The vowel is ㅓ, so it takes 었. The stem ends in ㄱ, so nothing merges; keep ㄱ under 머 even though it sounds like 거.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d006', conceptId: 'grammar.at-eot-past',
    base: '읽다', ending: '-았/었어요', answer: '읽었어요',
    meaning: 'read (in the past)',
    wrong: ['읽았어요', '읽어요', '일겄어요'],
    explanation: 'The vowel is ㅣ, so it takes 었, and the stem keeps both final consonants (ㄺ) in writing.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d007', conceptId: 'grammar.at-eot-past',
    base: '마시다', ending: '-았/었어요', answer: '마셨어요',
    meaning: 'drank',
    wrong: ['마시았어요', '마셔요', '마싰어요'],
    explanation: 'ㅣ takes 었, and ㅣ + 었 merge into ㅕ, with ㅆ under it. The form without ㅆ is present.',
    typed: { also: ['마시었어요'] },
  }),
  d({
    id: 'ch5-d008', conceptId: 'grammar.at-eot-past',
    base: '쉬다', ending: '-았/었어요', answer: '쉬었어요',
    meaning: 'took a break',
    wrong: ['쉬았어요', '쉬어요', '쉈어요'],
    explanation: 'ㅟ is not ㅏ or ㅗ, so it takes 었, and these vowels stay in two syllables.',
    typed: { also: [] },
  }),
  d({
    id: 'ch5-d009', conceptId: 'grammar.at-eot-past',
    base: '일하다', ending: '-았/었어요', answer: '일했어요',
    meaning: 'worked',
    wrong: ['일하았어요', '일하었어요', '일해요'],
    explanation: 'Every 하다 verb swaps 하다 for 했어요 in the past. 하 doesn’t follow the ㅏ rule.',
    typed: { also: ['일하였어요'] },
  }),
  d({
    id: 'ch5-d010', conceptId: 'grammar.at-eot-past',
    base: '공부하다', ending: '-았/었어요', answer: '공부했어요',
    meaning: 'studied',
    wrong: ['공부하았어요', '공부해었어요', '공부해요'],
    explanation: 'A 하다 verb keeps the noun and swaps 하다 for 했어요. Don’t add a second vowel after 해.',
    typed: { also: ['공부하였어요'] },
  }),
]
