import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Form drills for Chapter 12's grammar: change a word into the right form.
 * Each wrong form is a mistake learners really make; forms that are also correct are never used as wrong answers.
 * Original practice written for Kongbu. See docs/content/chapter-12-review.md.
 */

const d = drillMaker('ch12')

export const chapter12Drills: Drill[] = [
  // ---------- grammar.a-eoseo-reason ----------
  d({
    id: 'ch12-d001',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '막히다',
    ending: '-아서/어서',
    answer: '막혀서',
    meaning: 'because (the road) is jammed',
    wrong: ['막히서', '막하서', '막혔어서'],
    explanation: '막히다 ends in ㅣ, so ㅣ + 어 joins into ㅕ: 막혀서. Never put the past before -아서/어서.',
  }),
  d({
    id: 'ch12-d002',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '늦다',
    ending: '-아서/어서',
    answer: '늦어서',
    meaning: "because (I'm) late",
    wrong: ['늦아서', '늦었어서', '늦서'],
    explanation: 'The vowel of 늦다 is ㅡ, so it takes -어서: 늦어서. Say 늦어서 미안해요, not 늦었어서.',
  }),
  d({
    id: 'ch12-d003',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '피곤하다',
    ending: '-아서/어서',
    answer: '피곤해서',
    meaning: "because (I'm) tired",
    wrong: ['피곤하서', '피곤했어서', '피곤하어서'],
    explanation: 'Every -하다 word becomes -해서: 피곤해서.',
  }),
  d({
    id: 'ch12-d004',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '멀다',
    ending: '-아서/어서',
    answer: '멀어서',
    meaning: "because it's far",
    wrong: ['멀아서', '머러서', '멀서'],
    explanation: 'The vowel of 멀다 is ㅓ, so it takes -어서. The spelling keeps ㄹ: 멀어서.',
  }),
  d({
    id: 'ch12-d005',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '가깝다',
    ending: '-아서/어서',
    answer: '가까워서',
    meaning: "because it's close",
    wrong: ['가깝어서', '가까와서', '가깝아서'],
    explanation: '가깝다 is an ㅂ word: ㅂ becomes 우, and 우 + 어 joins into 워: 가까워서.',
  }),
  d({
    id: 'ch12-d006',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '바쁘다',
    ending: '-아서/어서',
    answer: '바빠서',
    meaning: "because (I'm) busy",
    wrong: ['바쁘어서', '바뻐서', '바쁘서'],
    explanation: 'The ㅡ of 바쁘다 drops, and the vowel before it (ㅏ) picks -아: 바빠서.',
  }),
  d({
    id: 'ch12-d007',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '아프다',
    ending: '-아서/어서',
    answer: '아파서',
    meaning: "because (I'm) sick",
    wrong: ['아퍼서', '아프어서', '아팠어서'],
    explanation: 'The ㅡ of 아프다 drops, and ㅏ before it picks -아: 아파서. No past before -아서.',
  }),
  d({
    id: 'ch12-d008',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '오다',
    ending: '-아서/어서',
    answer: '와서',
    meaning: 'because (it) comes (비가 와서: because it rains)',
    wrong: ['오아서', '오어서', '왔어서'],
    explanation: '오다 has ㅗ, so it takes -아서, and ㅗ + 아 joins into 와: 와서.',
  }),
  d({
    id: 'ch12-d009',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '춥다',
    ending: '-아서/어서',
    answer: '추워서',
    meaning: "because it's cold",
    wrong: ['춥어서', '추와서', '춥아서'],
    explanation: '춥다 is an ㅂ word: ㅂ becomes 우, and 우 + 어 joins into 워: 추워서.',
  }),
  d({
    id: 'ch12-d010',
    reviewStatus: 'ai-reviewed',
    conceptId: 'grammar.a-eoseo-reason',
    base: '마시다',
    ending: '-아서/어서',
    answer: '마셔서',
    meaning: 'because (I) drink',
    wrong: ['마시서', '마사서', '마셨어서'],
    explanation: '마시다 ends in ㅣ, so ㅣ + 어 joins into ㅕ: 마셔서.',
  }),
]
