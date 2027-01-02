import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for Chapter 10. -네요: plain stems, ㄹ dropping (기네요, 만드네요), ㅂ and ㅡ words that
 * stay whole, and words spelled differently from how they sound (많네요, 맛있네요). -아/어 주세요: 아/어 choice, 하다
 * verbs, joined vowels (와, 바꿔, 봐) and ㄹ staying (들어). Wrong forms are real mistakes: building on the -아요/어요
 * form (커네요, 싸요네요), spelling by sound (만네요, 장네요, 드러), the wrong 아/어, and 헤 for 해.
 */
const d = drillMaker('ch10')

export const chapter10Drills: Drill[] = [
  // ---------- grammar.neyo-exclamation ----------
  d({
    id: 'ch10-d001', conceptId: 'grammar.neyo-exclamation',
    base: '크다', ending: '-네요', answer: '크네요',
    meaning: '(that’s) big!',
    wrong: ['커네요', '큰네요', '크내요'],
    explanation: '네요 goes straight on the stem; nothing changes.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d002', conceptId: 'grammar.neyo-exclamation',
    base: '싸다', ending: '-네요', answer: '싸네요',
    meaning: '(that’s) cheap!',
    wrong: ['싸요네요', '싼네요', '싸네여'],
    explanation: 'Add 네요 to the stem, not to the -아요 form.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d003', conceptId: 'grammar.neyo-exclamation',
    base: '맛있다', ending: '-네요', answer: '맛있네요',
    meaning: '(this is) delicious!',
    wrong: ['맛있어네요', '맛인네요', '맛있으네요'],
    explanation: 'It sounds like [마신네요], but keep the dictionary spelling.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d004', conceptId: 'grammar.neyo-exclamation',
    base: '길다', ending: '-네요', answer: '기네요',
    meaning: '(that’s) long!',
    wrong: ['길네요', '길으네요', '길어네요'],
    explanation: 'A final ㄹ drops before ㄴ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d005', conceptId: 'grammar.neyo-exclamation',
    base: '무겁다', ending: '-네요', answer: '무겁네요',
    meaning: '(that’s) heavy!',
    wrong: ['무거워네요', '무거우네요', '무겁으네요'],
    explanation: 'The ㅂ only changes before 아/어. Before 네 it stays.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d006', conceptId: 'grammar.neyo-exclamation',
    base: '많다', ending: '-네요', answer: '많네요',
    meaning: '(there are) a lot!',
    wrong: ['많아네요', '만네요', '많으네요'],
    explanation: 'It sounds like [만네요], but the ㅎ is still written.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d007', conceptId: 'grammar.neyo-exclamation',
    base: '만들다', ending: '-네요', answer: '만드네요',
    meaning: '(you) make it (well)!',
    wrong: ['만들네요', '만들으네요', '만들어네요'],
    explanation: '만들다 ends in ㄹ, and ㄹ drops before ㄴ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d008', conceptId: 'grammar.neyo-exclamation',
    base: '싱싱하다', ending: '-네요', answer: '싱싱하네요',
    meaning: '(it’s) fresh!',
    wrong: ['싱싱해네요', '싱싱해요네요', '싱싱한네요'],
    explanation: 'Keep 하 as it is; don’t build on 해요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d009', conceptId: 'grammar.neyo-exclamation',
    base: '예쁘다', ending: '-네요', answer: '예쁘네요',
    meaning: '(that’s) pretty!',
    wrong: ['예뻐네요', '예쁜네요', '예쁘으네요'],
    explanation: 'ㅡ only drops before 아/어. Before 네 the stem stays whole.',
    typed: { also: [] },
  }),
  d({
    id: 'ch10-d010', conceptId: 'grammar.neyo-exclamation',
    base: '작다', ending: '-네요', answer: '작네요',
    meaning: '(that’s) small!',
    wrong: ['작아네요', '장네요', '작으네요'],
    explanation: 'It sounds like [장네요]. No 으 is added before 네요.',
    typed: { also: [] },
  }),
  // ---------- grammar.a-eo-juseyo ----------
  d({
    id: 'ch10-d011', conceptId: 'grammar.a-eo-juseyo',
    base: '넣다', ending: '-아/어 주세요', answer: '넣어 주세요',
    meaning: 'please put (it) in',
    wrong: ['넣아 주세요', '너어 주세요', '넣으 주세요'],
    explanation: 'The last vowel is ㅓ, so it takes 어, and ㅎ is still written.',
    typed: { also: ['넣어주세요'] },
  }),
  d({
    id: 'ch10-d012', conceptId: 'grammar.a-eo-juseyo',
    base: '닫다', ending: '-아/어 주세요', answer: '닫아 주세요',
    meaning: 'please close (it)',
    wrong: ['닫어 주세요', '다다 주세요', '닫으 주세요'],
    explanation: 'The last vowel is ㅏ, so it takes 아.',
    typed: { also: ['닫아주세요'] },
  }),
  d({
    id: 'ch10-d013', conceptId: 'grammar.a-eo-juseyo',
    base: '바꾸다', ending: '-아/어 주세요', answer: '바꿔 주세요',
    meaning: 'please exchange (it)',
    wrong: ['바꾸아 주세요', '바꽈 주세요', '바꿔요 주세요'],
    explanation: 'ㅜ and 어 join into ㅝ, as in the -어요 form. Drop 요 before 주세요.',
    typed: { also: ['바꿔주세요', '바꾸어 주세요', '바꾸어주세요'] },
  }),
  d({
    id: 'ch10-d014', conceptId: 'grammar.a-eo-juseyo',
    base: '포장하다', ending: '-아/어 주세요', answer: '포장해 주세요',
    meaning: 'please wrap (it) up',
    wrong: ['포장하어 주세요', '포장하아 주세요', '포장헤 주세요'],
    explanation: '하다 becomes 해. Watch the spelling: 해, not 헤.',
    typed: { also: ['포장하여 주세요'] },
  }),
  d({
    id: 'ch10-d015', conceptId: 'grammar.a-eo-juseyo',
    base: '들다', ending: '-아/어 주세요', answer: '들어 주세요',
    meaning: 'please hold (it)',
    wrong: ['드러 주세요', '들아 주세요', '드어 주세요'],
    explanation: 'ㄹ stays before a vowel. It sounds like [드러], but write the whole stem: 들 + 어.',
    typed: { also: ['들어주세요'] },
  }),
  d({
    id: 'ch10-d016', conceptId: 'grammar.a-eo-juseyo',
    base: '오다', ending: '-아/어 주세요', answer: '와 주세요',
    meaning: 'please come',
    wrong: ['오아 주세요', '와요 주세요', '오어 주세요'],
    explanation: 'ㅗ and 아 join into ㅘ, as in the -아요 form.',
    typed: { also: ['와주세요'] },
  }),
  d({
    id: 'ch10-d017', conceptId: 'grammar.a-eo-juseyo',
    base: '계산하다', ending: '-아/어 주세요', answer: '계산해 주세요',
    meaning: 'please ring (it) up',
    wrong: ['계산하어 주세요', '계산헤 주세요', '계산하 주세요'],
    explanation: 'Every 하다 verb becomes 해 before 주세요.',
    typed: { also: ['계산하여 주세요'] },
  }),
  d({
    id: 'ch10-d018', conceptId: 'grammar.a-eo-juseyo',
    base: '환불하다', ending: '-아/어 주세요', answer: '환불해 주세요',
    meaning: 'please refund (it)',
    wrong: ['환불하어 주세요', '환불헤 주세요', '환불하아 주세요'],
    explanation: 'A 하다 verb: 하 becomes 해.',
    typed: { also: ['환불하여 주세요'] },
  }),
  d({
    id: 'ch10-d019', conceptId: 'grammar.a-eo-juseyo',
    base: '씻다', ending: '-아/어 주세요', answer: '씻어 주세요',
    meaning: 'please wash (it)',
    wrong: ['씻아 주세요', '씨서 주세요', '씻으 주세요'],
    explanation: 'The last vowel is ㅣ, so it takes 어. Keep the ㅅ written on the stem.',
    typed: { also: ['씻어주세요'] },
  }),
  d({
    id: 'ch10-d020', conceptId: 'grammar.a-eo-juseyo',
    base: '보다', ending: '-아/어 주세요', answer: '봐 주세요',
    meaning: 'please look (at it)',
    wrong: ['보아요 주세요', '바 주세요', '보어 주세요'],
    explanation: 'ㅗ and 아 join into ㅘ.',
    typed: { also: ['봐주세요', '보아 주세요', '보아주세요'] },
  }),
]
