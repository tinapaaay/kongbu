import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/** Original form practice, all draft. Ten items per form-changing grammar point. */
const d = drillMaker('ch18')

export const chapter18Drills: Drill[] = [
  // -는 것: add 는 directly, except that a final ㄹ is dropped.
  d({
    id: 'ch18-d001', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '가다', ending: '-는 것', answer: '가는 것', meaning: 'going (as an activity)',
    wrong: ['가으는 것', '가느 것', '가는으 것'],
    explanation: 'Remove 다 and attach 는 directly to the vowel-final stem. Keep a space before the noun 것.',
  }),
  d({
    id: 'ch18-d002', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '먹다', ending: '-는 것', answer: '먹는 것', meaning: 'eating (as an activity)',
    wrong: ['먹으는 것', '머그는 것', '먹느 것'],
    explanation: 'A consonant-final stem takes 는 without 으. Keep the dictionary stem spelling rather than spelling its sound.',
  }),
  d({
    id: 'ch18-d003', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '읽다', ending: '-는 것', answer: '읽는 것', meaning: 'reading (as an activity)',
    wrong: ['읽으는 것', '일그는 것', '읽느 것'],
    explanation: 'Retain the final consonant cluster and add 는 directly. No extra vowel is needed before ㄴ.',
  }),
  d({
    id: 'ch18-d004', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '배우다', ending: '-는 것', answer: '배우는 것', meaning: 'learning (as an activity)',
    wrong: ['배우으는 것', '배우느 것', '배우는으 것'],
    explanation: 'The vowel-final stem takes 는 directly. The ending still needs its final ㄴ.',
  }),
  d({
    id: 'ch18-d005', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '듣다', ending: '-는 것', answer: '듣는 것', meaning: 'listening (as an activity)',
    wrong: ['들는 것', '들으는 것', '듣느는 것'],
    explanation: 'Before this consonant-starting ending, keep the final ㄷ. Do not insert 으 or another syllable.',
  }),
  d({
    id: 'ch18-d006', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '놀다', ending: '-는 것', answer: '노는 것', meaning: 'playing; spending time for fun',
    wrong: ['놀는 것', '노으는 것', '노느 것'],
    explanation: 'Drop a stem-final ㄹ before 는. Do not replace that consonant with an extra vowel.',
  }),
  d({
    id: 'ch18-d007', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '만들다', ending: '-는 것', answer: '만드는 것', meaning: 'making something (as an activity)',
    wrong: ['만들는 것', '만드으는 것', '만드느 것'],
    explanation: 'Remove the final ㄹ of the stem before adding 는. The remaining syllable does not need 으.',
  }),
  d({
    id: 'ch18-d008', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '열다', ending: '-는 것', answer: '여는 것', meaning: 'opening something (as an activity)',
    wrong: ['열는 것', '열으는 것', '여는으 것'],
    explanation: 'A ㄹ-final stem loses ㄹ before 는. Keep 것 separate from the conjugated verb.',
  }),
  d({
    id: 'ch18-d009', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '치다', ending: '-는 것', answer: '치는 것', meaning: 'hitting; playing (e.g. piano or tennis)',
    wrong: ['치으는 것', '치느 것', '치는으 것'],
    explanation: 'Attach 는 to the stem without adding 으. Which activity is meant depends on the instrument or sport named with it.',
  }),
  d({
    id: 'ch18-d010', reviewStatus: 'draft', conceptId: 'grammar.neun-geot',
    base: '춤추다', ending: '-는 것', answer: '춤추는 것', meaning: 'dancing (as an activity)',
    wrong: ['춤추으는 것', '춤추느 것', '춤추는으 것'],
    explanation: 'This vowel-final verb takes 는 directly after removing 다. Do not add a second ending syllable.',
  }),
  // -(으)ㄹ까요?: suggestions, not guesses. No contracted or otherwise valid alternative is a distractor.
  d({
    id: 'ch18-d011', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '가다', ending: '-(으)ㄹ까요?', answer: '갈까요?', meaning: 'Shall we go?',
    wrong: ['가을까요?', '갈가요?', '가ㄹ까요?'],
    explanation: 'On a vowel-final stem, ㄹ becomes the final consonant of the last syllable. The polite question ending uses ㄲ.',
  }),
  d({
    id: 'ch18-d012', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '보다', ending: '-(으)ㄹ까요?', answer: '볼까요?', meaning: 'Shall we watch?',
    wrong: ['보을까요?', '볼가요?', '보ㄹ까요?'],
    explanation: 'Attach ㄹ to the vowel-final stem rather than writing it separately or inserting 을.',
  }),
  d({
    id: 'ch18-d013', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '치다', ending: '-(으)ㄹ까요?', answer: '칠까요?', meaning: 'Shall we play? (e.g. piano or tennis)',
    wrong: ['치을까요?', '칠가요?', '치ㄹ까요?'],
    explanation: 'The stem has no final consonant, so ㄹ joins its last syllable. Keep the double consonant in 까요.',
  }),
  d({
    id: 'ch18-d014', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '배우다', ending: '-(으)ㄹ까요?', answer: '배울까요?', meaning: 'Shall we learn?',
    wrong: ['배우을까요?', '배울가요?', '배우ㄹ까요?'],
    explanation: 'Keep the stem vowel and attach ㄹ as its final consonant. An extra 으 is not used after a vowel.',
  }),
  d({
    id: 'ch18-d015', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '찍다', ending: '-(으)ㄹ까요?', answer: '찍을까요?', meaning: 'Shall we take a photo?',
    wrong: ['찍ㄹ까요?', '찍으을까요?', '찍을가요?'],
    explanation: 'A consonant-final stem other than ㄹ takes 을 before 까요. Write that vowel only once.',
  }),
  d({
    id: 'ch18-d016', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '읽다', ending: '-(으)ㄹ까요?', answer: '읽을까요?', meaning: 'Shall we read?',
    wrong: ['읽ㄹ까요?', '읽으을까요?', '읽을가요?'],
    explanation: 'The final consonant cluster requires 을 before 까요. Do not add a standalone ㄹ to the cluster.',
  }),
  d({
    id: 'ch18-d017', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '놀다', ending: '-(으)ㄹ까요?', answer: '놀까요?', meaning: 'Shall we play or spend time together?',
    wrong: ['놀을까요?', '놀ㄹ까요?', '놀으을까요?'],
    explanation: 'Keep the existing final ㄹ and add 까요 directly. There is no additional ㄹ or 으.',
  }),
  d({
    id: 'ch18-d018', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '만들다', ending: '-(으)ㄹ까요?', answer: '만들까요?', meaning: 'Shall we make it?',
    wrong: ['만들을까요?', '만들ㄹ까요?', '만들으을까요?'],
    explanation: 'Because the stem already ends in ㄹ, attach 까요 directly without another syllable.',
  }),
  d({
    id: 'ch18-d019', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '열다', ending: '-(으)ㄹ까요?', answer: '열까요?', meaning: 'Shall I open it?',
    wrong: ['열을까요?', '열ㄹ까요?', '열으을까요?'],
    explanation: 'The stem-final ㄹ remains before 까요. Adding 을 would incorrectly apply the rule for other consonants.',
  }),
  d({
    id: 'ch18-d020', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion',
    base: '쉬다', ending: '-(으)ㄹ까요?', answer: '쉴까요?', meaning: 'Shall we rest?',
    wrong: ['쉬을까요?', '쉴가요?', '쉬ㄹ까요?'],
    explanation: 'The vowel-final stem takes ㄹ as its final consonant. Use the double ㄲ in the question ending.',
  }),
]
