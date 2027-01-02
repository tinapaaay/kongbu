import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for -(스)ㅂ니다: consonant stems, vowel stems, 하다 verbs and the past (+ 습니다).
 * Wrong forms are real mistakes: the wrong ending for the stem (먹니다, 가습니다), the old spelling 읍니다, building on
 * the -아요/어요 form (봐습니다, 마셥니다), doubling the ㅂ (갑습니다), and spelling by sound (익습니다). No drills for
 * 에서: it is a plain particle.
 */
const d = drillMaker('ch6')

export const chapter6Drills: Drill[] = [
  d({
    id: 'ch6-d001', conceptId: 'grammar.seumnida-formal',
    base: '먹다', ending: '-(스)ㅂ니다', answer: '먹습니다',
    meaning: 'eat (formal)',
    wrong: ['먹읍니다', '먹니다', '먹어습니다'],
    explanation: 'The stem 먹 ends in a consonant, so it takes 습니다. 읍니다 is an old spelling no longer used.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d002', conceptId: 'grammar.seumnida-formal',
    base: '씻다', ending: '-(스)ㅂ니다', answer: '씻습니다',
    meaning: 'wash (formal)',
    wrong: ['씻니다', '씻읍니다', '씻어습니다'],
    explanation: 'A consonant stem takes 습니다. Don’t build on 씻어요: the formal ending goes straight on the stem.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d003', conceptId: 'grammar.seumnida-formal',
    base: '읽다', ending: '-(스)ㅂ니다', answer: '읽습니다',
    meaning: 'read (formal)',
    wrong: ['읽니다', '익습니다', '읽읍니다'],
    explanation: 'The stem keeps both final consonants (ㄺ) in writing, then adds 습니다, even though it sounds like 익씀니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d004', conceptId: 'grammar.seumnida-formal',
    base: '보다', ending: '-(스)ㅂ니다', answer: '봅니다',
    meaning: 'see, watch (formal)',
    wrong: ['보습니다', '봐습니다', '봅습니다'],
    explanation: 'A vowel stem puts ㅂ under the last syllable and adds 니다. Only one ㅂ, and no 스.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d005', conceptId: 'grammar.seumnida-formal',
    base: '가다', ending: '-(스)ㅂ니다', answer: '갑니다',
    meaning: 'go (formal)',
    wrong: ['가습니다', '갑습니다', '가니다'],
    explanation: 'The stem 가 ends in a vowel, so ㅂ goes under it: 갑, then 니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d006', conceptId: 'grammar.seumnida-formal',
    base: '일어나다', ending: '-(스)ㅂ니다', answer: '일어납니다',
    meaning: 'get up (formal)',
    wrong: ['일어나습니다', '일어납습니다', '일어나니다'],
    explanation: 'The last syllable 나 is a vowel, so it becomes 납 and takes 니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d007', conceptId: 'grammar.seumnida-formal',
    base: '마시다', ending: '-(스)ㅂ니다', answer: '마십니다',
    meaning: 'drink (formal)',
    wrong: ['마셥니다', '마시습니다', '마시니다'],
    explanation: 'The ending goes on the stem 마시, not on 마셔요, so the vowel stays ㅣ: 십, then 니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d008', conceptId: 'grammar.seumnida-formal',
    base: '출근하다', ending: '-(스)ㅂ니다', answer: '출근합니다',
    meaning: 'go to work (formal)',
    wrong: ['출근하습니다', '출근햅니다', '출근해습니다'],
    explanation: 'A 하다 verb ends in the vowel ㅏ, so 하 becomes 합 and takes 니다. Don’t build on 해요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d009', conceptId: 'grammar.seumnida-formal',
    base: '먹다', ending: '-았/었습니다', answer: '먹었습니다',
    meaning: 'ate (formal)',
    wrong: ['먹었니다', '먹었읍니다', '먹았습니다'],
    explanation: 'Past first, then the formal ending: 먹 + 었 + 습니다. 었 ends in ㅆ, a consonant, so it always takes 습니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch6-d010', conceptId: 'grammar.seumnida-formal',
    base: '퇴근하다', ending: '-았/었습니다', answer: '퇴근했습니다',
    meaning: 'left work (formal)',
    wrong: ['퇴근했니다', '퇴근하았습니다', '퇴근해었습니다'],
    explanation: 'A 하다 verb becomes 했 in the past, and 했 ends in ㅆ, so it takes 습니다.',
    typed: { also: ['퇴근하였습니다'] },
  }),
]
