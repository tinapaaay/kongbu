import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Form drills for Chapter 14's grammar: change a word into the right form.
 * Each wrong form is a mistake learners really make; forms that are also correct are never used as wrong answers.
 * Original practice written for Kongbu. See docs/content/chapter-14-review.md.
 */

const d = drillMaker('ch14')

export const chapter14Drills: Drill[] = [
  // ---------- grammar.eu-seyo-imperative ----------
  d({
    id: 'ch14-d001',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '앉다',
    ending: '-(으)세요',
    answer: '앉으세요',
    meaning: 'please sit down',
    wrong: ['앉세요', '앉아세요', '안즈세요'],
    explanation: '앉다 ends in a consonant, so it takes -으세요: 앉으세요.',
  }),
  d({
    id: 'ch14-d002',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '오다',
    ending: '-(으)세요',
    answer: '오세요',
    meaning: 'please come',
    wrong: ['오으세요', '와세요', '올세요'],
    explanation: '오다 ends in a vowel, so it takes -세요: 오세요.',
  }),
  d({
    id: 'ch14-d003',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '열다',
    ending: '-(으)세요',
    answer: '여세요',
    meaning: 'please open (it)',
    wrong: ['열으세요', '열세요', '여으세요'],
    explanation: '열다 ends in ㄹ. The ㄹ drops before -세요 and no 으 is added: 여세요.',
  }),
  d({
    id: 'ch14-d004',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '닫다',
    ending: '-(으)세요',
    answer: '닫으세요',
    meaning: 'please close (it)',
    wrong: ['닫세요', '다드세요', '닫아세요'],
    explanation: '닫다 (to close) is regular and ends in a consonant: 닫으세요.',
  }),
  d({
    id: 'ch14-d005',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '걷다',
    ending: '-(으)세요',
    answer: '걸으세요',
    meaning: 'please walk',
    wrong: ['걷으세요', '걸세요', '걷세요'],
    explanation: '걷다 changes ㄷ to ㄹ before 으: 걸으세요.',
  }),
  d({
    id: 'ch14-d006',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '듣다',
    ending: '-(으)세요',
    answer: '들으세요',
    meaning: 'please listen',
    wrong: ['듣으세요', '들세요', '드세요'],
    explanation: '듣다 changes ㄷ to ㄹ: 들으세요. 드세요 is the polite form of 먹다, a different word.',
  }),
  d({
    id: 'ch14-d007',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '기다리다',
    ending: '-(으)세요',
    answer: '기다리세요',
    meaning: 'please wait',
    wrong: ['기다리으세요', '기다려세요', '기다릴세요'],
    explanation: '기다리다 ends in a vowel, so it takes -세요: 기다리세요.',
  }),
  d({
    id: 'ch14-d008',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '건너가다',
    ending: '-(으)세요',
    answer: '건너가세요',
    meaning: 'please cross',
    wrong: ['건너가으세요', '건너갈세요', '건너가서요'],
    explanation: '건너가다 ends in a vowel: 건너가세요.',
  }),
  d({
    id: 'ch14-d009',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '읽다',
    ending: '-(으)세요',
    answer: '읽으세요',
    meaning: 'please read',
    wrong: ['읽세요', '일그세요', '읽어세요'],
    explanation: '읽다 ends in a consonant, so it takes -으세요, and the spelling keeps 읽.',
  }),
  d({
    id: 'ch14-d010',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.eu-seyo-imperative',
    base: '만들다',
    ending: '-(으)세요',
    answer: '만드세요',
    meaning: 'please make (it)',
    wrong: ['만들으세요', '만들세요', '만드으세요'],
    explanation: '만들다 ends in ㄹ, which drops before -세요: 만드세요.',
  }),
]
