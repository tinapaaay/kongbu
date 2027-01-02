import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for Chapter 8. -(으)시-: consonant, vowel and ㄹ stems, a 하다 verb, the special
 * respectful verbs and the formal -(으)십니다. -고: verbs, describing words, a ㅂ word and a noun + 이다. Wrong forms
 * are real mistakes: the wrong 으 choice (읽세요, 가으세요), keeping ㄹ (살으세요), adding 세요 to a verb that has
 * its own respectful word (자세요), building on the -아요/어요 form (봐세요, 커고) and over-applying a change
 * (기고, 귀여워고).
 */
const d = drillMaker('ch8')

export const chapter8Drills: Drill[] = [
  // ---------- grammar.eusi-honorific ----------
  d({
    id: 'ch8-d001', conceptId: 'grammar.eusi-honorific',
    base: '읽다', ending: '-(으)세요', answer: '읽으세요',
    meaning: '(a respected person) reads',
    wrong: ['읽세요', '읽어세요', '읽으어요'],
    explanation: 'The stem ends in a consonant, so it takes 으세요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d002', conceptId: 'grammar.eusi-honorific',
    base: '보다', ending: '-(으)세요', answer: '보세요',
    meaning: '(a respected person) watches',
    wrong: ['보으세요', '봐세요', '보셔세요'],
    explanation: 'A vowel stem takes 세요 directly. Don’t build on 봐요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d003', conceptId: 'grammar.eusi-honorific',
    base: '가다', ending: '-(으)세요', answer: '가세요',
    meaning: '(a respected person) goes',
    wrong: ['가으세요', '갑세요', '가셔세요'],
    explanation: '가 ends in a vowel, so no 으: just add 세요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d004', conceptId: 'grammar.eusi-honorific',
    base: '살다', ending: '-(으)세요', answer: '사세요',
    meaning: '(a respected person) lives',
    wrong: ['살으세요', '살세요', '사으세요'],
    explanation: 'A stem ending in ㄹ drops the ㄹ, then takes 세요 like a vowel stem.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d005', conceptId: 'grammar.eusi-honorific',
    base: '길다', ending: '-(으)세요', answer: '기세요',
    meaning: '(a respected person’s hair) is long',
    wrong: ['길으세요', '길세요', '기으세요'],
    explanation: '길 ends in ㄹ, so the ㄹ drops before 세요: 머리가 기세요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d006', conceptId: 'grammar.eusi-honorific',
    base: '크다', ending: '-(으)세요', answer: '크세요',
    meaning: '(a respected person) is tall',
    wrong: ['크으세요', '커세요', '크시어요'],
    explanation: '크 ends in a vowel, so it takes 세요 with no 으: 키가 크세요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d007', conceptId: 'grammar.eusi-honorific',
    base: '일하다', ending: '-(으)세요', answer: '일하세요',
    meaning: '(a respected person) works',
    wrong: ['일해세요', '일하으세요', '일하셔세요'],
    explanation: '하다 verbs take 세요 on 하: 일하세요. Don’t start from 일해요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d008', conceptId: 'grammar.eusi-honorific',
    base: '자다', ending: '-(으)세요', answer: '주무세요',
    meaning: '(a respected person) sleeps',
    wrong: ['자세요', '자으세요', '주무셔세요'],
    explanation: '자다 has its own respectful word, 주무시다, so use that instead of adding 세요.',
  }),
  d({
    id: 'ch8-d009', conceptId: 'grammar.eusi-honorific',
    base: '먹다', ending: '-(으)세요', answer: '드세요',
    meaning: '(a respected person) eats',
    wrong: ['먹세요', '드으세요', '드셔세요'],
    explanation: '먹다 becomes 드시다 (or 잡수시다) for a respected person.',
  }),
  d({
    id: 'ch8-d010', conceptId: 'grammar.eusi-honorific',
    base: '있다', ending: '-(으)세요', answer: '계세요',
    meaning: '(a respected person) is somewhere',
    wrong: ['있으세요', '있세요', '계으세요'],
    explanation: 'For where a respected person is, 있다 becomes 계시다.',
  }),
  d({
    id: 'ch8-d011', conceptId: 'grammar.eusi-honorific',
    base: '말하다', ending: '-(으)세요', answer: '말씀하세요',
    meaning: '(a respected person) speaks',
    wrong: ['말하으세요', '말씀해세요', '말씀하으세요'],
    explanation: 'Use the respectful 말씀하시다, then 하 + 세요.',
  }),
  d({
    id: 'ch8-d012', conceptId: 'grammar.eusi-honorific',
    base: '읽다', ending: '-(으)십니다', answer: '읽으십니다',
    meaning: '(a respected person) reads (formal)',
    wrong: ['읽십니다', '읽으습니다', '읽어십니다'],
    explanation: 'The formal respectful ending is 으십니다 after a consonant.',
    typed: { also: [] },
  }),

  // ---------- grammar.go-and ----------
  d({
    id: 'ch8-d013', conceptId: 'grammar.go-and',
    base: '크다', ending: '-고', answer: '크고',
    meaning: 'is tall, and …',
    wrong: ['커고', '크어고', '큰고'],
    explanation: '-고 goes straight on the stem. Don’t build on 커요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d014', conceptId: 'grammar.go-and',
    base: '길다', ending: '-고', answer: '길고',
    meaning: 'is long, and …',
    wrong: ['기고', '길어고', '길으고'],
    explanation: 'The ㄹ only drops before ㄴ, ㅂ or ㅅ. Before 고 it stays.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d015', conceptId: 'grammar.go-and',
    base: '먹다', ending: '-고', answer: '먹고',
    meaning: 'eat, and then …',
    wrong: ['먹어고', '먹으고', '먹구'],
    explanation: 'Just the stem + 고. 먹구 is how it sometimes sounds, but write 먹고.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d016', conceptId: 'grammar.go-and',
    base: '친절하다', ending: '-고', answer: '친절하고',
    meaning: 'is kind, and …',
    wrong: ['친절해고', '친절고', '친절하구'],
    explanation: '하다 words keep 하 before 고. Don’t start from 친절해요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d017', conceptId: 'grammar.go-and',
    base: '귀엽다', ending: '-고', answer: '귀엽고',
    meaning: 'is cute, and …',
    wrong: ['귀여워고', '귀여우고', '귀엽어고'],
    explanation: '고 starts with a consonant, so the ㅂ stays: no change to 워.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d018', conceptId: 'grammar.go-and',
    base: '재미있다', ending: '-고', answer: '재미있고',
    meaning: 'is interesting, and …',
    wrong: ['재미있어고', '재미있으고', '재미이고'],
    explanation: 'Keep the whole stem 재미있 and add 고.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d019', conceptId: 'grammar.go-and',
    base: '닦다', ending: '-고', answer: '닦고',
    meaning: 'wipe, and then …',
    wrong: ['닦아고', '닥고', '닦으고'],
    explanation: 'The stem keeps its ㄲ in writing, then adds 고, even though it sounds like 닥꼬.',
    typed: { also: [] },
  }),
  d({
    id: 'ch8-d020', conceptId: 'grammar.go-and',
    base: '학생이다', ending: '-고', answer: '학생이고',
    meaning: 'is a student, and …',
    wrong: ['학생고', '학생이에고', '학생이어고'],
    explanation: 'A noun ending in a consonant keeps 이 before 고.',
    typed: { also: [] },
  }),
]
