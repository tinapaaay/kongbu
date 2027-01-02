import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original form practice, all draft. Ten items per form-changing grammar point.
 * Each wrong form is a mistake learners really make. Some -는 것 items offer the past or future form (간 것, 갈 것):
 * real words, but not the ending the drill asks for.
 */
const d = drillMaker('ch18')

export const chapter18Drills: Drill[] = [
  // -는 것: add 는 directly, except that a final ㄹ is dropped.
  d({
    id: 'ch18-d001', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '가다', ending: '-는 것', answer: '가는 것', meaning: 'going (as an activity)',
    wrong: ['간 것', '갈 것', '가은 것'],
    explanation: 'Add 는 to 가-. 간 것 is about the past and 갈 것 is about the future.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d002', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '먹다', ending: '-는 것', answer: '먹는 것', meaning: 'eating (as an activity)',
    wrong: ['먹은 것', '먹을 것', '먹으는 것'],
    explanation: 'Add 는 straight after the consonant, with no 으. 먹은 것 is about the past and 먹을 것 is about the future.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d003', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '읽다', ending: '-는 것', answer: '읽는 것', meaning: 'reading (as an activity)',
    wrong: ['읽은 것', '읽을 것', '익는 것'],
    explanation: 'Keep ㄺ in the spelling, then add 는. 읽은 것 is about the past and 읽을 것 is about the future.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d004', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '배우다', ending: '-는 것', answer: '배우는 것', meaning: 'learning (as an activity)',
    wrong: ['배운 것', '배울 것', '배워는 것'],
    explanation: 'Add 는 to 배우-, not to 배워. 배운 것 is about the past and 배울 것 is about the future.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d005', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '듣다', ending: '-는 것', answer: '듣는 것', meaning: 'listening (as an activity)',
    wrong: ['들는 것', '들은 것', '들으는 것'],
    explanation: 'ㄷ changes to ㄹ only before a vowel. 는 starts with ㄴ, so ㄷ stays. 들은 것 is about the past.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d006', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '놀다', ending: '-는 것', answer: '노는 것', meaning: 'playing; spending time for fun',
    wrong: ['놀는 것', '놀은 것', '놀으는 것'],
    explanation: '놀- loses its ㄹ before 는. No 으 is added.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d007', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '만들다', ending: '-는 것', answer: '만드는 것', meaning: 'making something (as an activity)',
    wrong: ['만들는 것', '만들은 것', '만드은 것'],
    explanation: '만들- loses its ㄹ before 는. Verbs take 는 here, not 은.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d008', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '열다', ending: '-는 것', answer: '여는 것', meaning: 'opening something (as an activity)',
    wrong: ['열는 것', '열은 것', '열으는 것'],
    explanation: '열- loses its ㄹ before 는. No 으 is added.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d009', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '치다', ending: '-는 것', answer: '치는 것', meaning: 'hitting; playing (e.g. piano or tennis)',
    wrong: ['친 것', '칠 것', '쳐는 것'],
    explanation: 'Add 는 to 치-, not to 쳐. 친 것 is about the past and 칠 것 is about the future.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d010', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '춤추다', ending: '-는 것', answer: '춤추는 것', meaning: 'dancing (as an activity)',
    wrong: ['춤춘 것', '춤출 것', '춤춰는 것'],
    explanation: 'Add 는 to 춤추-, not to 춤춰. 춤춘 것 is about the past and 춤출 것 is about the future.',
    typed: { also: [] },
  }),
  // -(으)ㄹ까요?: suggestions, not guesses. No contracted or otherwise valid alternative is a distractor.
  d({
    id: 'ch18-d011', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '가다', ending: '-(으)ㄹ까요?', answer: '갈까요?', meaning: 'Shall we go?',
    wrong: ['가을까요?', '갈가요?', '가까요?'],
    explanation: '가- ends in a vowel, so ㄹ joins it, then 까요 with ㄲ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d012', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '보다', ending: '-(으)ㄹ까요?', answer: '볼까요?', meaning: 'Shall we watch?',
    wrong: ['보을까요?', '볼가요?', '보까요?'],
    explanation: '보- ends in a vowel, so ㄹ joins it. No 을 is needed.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d013', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '치다', ending: '-(으)ㄹ까요?', answer: '칠까요?', meaning: 'Shall we play? (e.g. piano or tennis)',
    wrong: ['치을까요?', '칠가요?', '치까요?'],
    explanation: '치- ends in a vowel, so ㄹ joins it, then 까요 with ㄲ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d014', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '배우다', ending: '-(으)ㄹ까요?', answer: '배울까요?', meaning: 'Shall we learn?',
    wrong: ['배우을까요?', '배울가요?', '배우까요?'],
    explanation: '배우- ends in a vowel, so ㄹ joins the last syllable.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d015', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '찍다', ending: '-(으)ㄹ까요?', answer: '찍을까요?', meaning: 'Shall we take a photo?',
    wrong: ['찍을가요?', '찍까요?', '찌글까요?'],
    explanation: '찍- ends in a consonant, so it takes 을까요. Keep ㄱ in the spelling.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d016', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '읽다', ending: '-(으)ㄹ까요?', answer: '읽을까요?', meaning: 'Shall we read?',
    wrong: ['읽을가요?', '읽까요?', '일글까요?'],
    explanation: '읽- ends in a consonant, so it takes 을까요. Keep ㄺ together.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d017', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '놀다', ending: '-(으)ㄹ까요?', answer: '놀까요?', meaning: 'Shall we play or spend time together?',
    wrong: ['놀을까요?', '놀가요?', '노을까요?'],
    explanation: '놀- already ends in ㄹ, so it keeps ㄹ and adds only 까요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d018', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '만들다', ending: '-(으)ㄹ까요?', answer: '만들까요?', meaning: 'Shall we make it?',
    wrong: ['만들을까요?', '만들가요?', '만드까요?'],
    explanation: '만들- already ends in ㄹ, so it keeps ㄹ and adds only 까요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d019', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '열다', ending: '-(으)ㄹ까요?', answer: '열까요?', meaning: 'Shall I open it?',
    wrong: ['열을까요?', '열가요?', '여을까요?'],
    explanation: '열- already ends in ㄹ, so it keeps ㄹ and adds only 까요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch18-d020', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '쉬다', ending: '-(으)ㄹ까요?', answer: '쉴까요?', meaning: 'Shall we rest?',
    wrong: ['쉬을까요?', '쉴가요?', '쉬까요?'],
    explanation: '쉬- ends in a vowel, so ㄹ joins it, then 까요 with ㄲ.',
    typed: { also: [] },
  }),
]
