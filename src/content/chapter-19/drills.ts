import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'
const make = drillMaker('ch19')

/** Original draft content; pending Korean teacher review. */
export const chapter19Drills: Drill[] = [
make({
  id: 'ch19-d001',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '찾다',
  ending: '-아/어 보다',
  answer: '찾아 보다',
  meaning: 'trying looking for something',
  wrong: [
    '찾어 보다',
    '찾으어 보다',
    '찾았어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['찾아보다'] },
}),
make({
  id: 'ch19-d002',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '입다',
  ending: '-아/어 보다',
  answer: '입어 보다',
  meaning: 'trying wearing clothes',
  wrong: [
    '입아 보다',
    '이벼 보다',
    '입었어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['입어보다'] },
}),
make({
  id: 'ch19-d003',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '연습하다',
  ending: '-아/어 보다',
  answer: '연습해 보다',
  meaning: 'trying practicing',
  wrong: [
    '연습하 보다',
    '연습허 보다',
    '연습했어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['연습하여 보다'] },
}),
make({
  id: 'ch19-d004',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '씻다',
  ending: '-아/어 보다',
  answer: '씻어 보다',
  meaning: 'trying washing',
  wrong: [
    '씻아 보다',
    '씨서 보다',
    '씻었어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['씻어보다'] },
}),
make({
  id: 'ch19-d005',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '썰다',
  ending: '-아/어 보다',
  answer: '썰어 보다',
  meaning: 'trying slicing',
  wrong: [
    '썰아 보다',
    '써러 보다',
    '썰었어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['썰어보다'] },
}),
make({
  id: 'ch19-d006',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '굽다',
  ending: '-아/어 보다',
  answer: '구워 보다',
  meaning: 'trying grilling',
  wrong: [
    '굽어 보다',
    '굽아 보다',
    '구웠어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['구워보다'] },
}),
make({
  id: 'ch19-d007',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '쓰다',
  ending: '-아/어 보다',
  answer: '써 보다',
  meaning: 'trying wearing a hat',
  wrong: [
    '쓰어 보다',
    '쓰아 보다',
    '썼어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['써보다'] },
}),
make({
  id: 'ch19-d008',
  conceptId: 'grammar.a-eo-boda-try',
  reviewStatus: 'draft',
  base: '볶다',
  ending: '-아/어 보다',
  answer: '볶아 보다',
  meaning: 'trying stir frying',
  wrong: [
    '볶어 보다',
    '보까 보다',
    '볶았어 보다'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 보다 to express trying the action.',
  typed: { also: ['볶아보다'] },
}),
make({
  id: 'ch19-d009',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '찾다',
  ending: '-아서/어서',
  answer: '찾아서',
  meaning: 'looking for something, then a linked action',
  wrong: [
    '찾어서',
    '찾으어서',
    '찾았어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d010',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '입다',
  ending: '-아서/어서',
  answer: '입어서',
  meaning: 'wearing clothes, then a linked action',
  wrong: [
    '입아서',
    '이벼서',
    '입었어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d011',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '연습하다',
  ending: '-아서/어서',
  answer: '연습해서',
  meaning: 'practicing, then a linked action',
  wrong: [
    '연습하서',
    '연습허서',
    '연습했어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: ['연습하여서'] },
}),
make({
  id: 'ch19-d012',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '씻다',
  ending: '-아서/어서',
  answer: '씻어서',
  meaning: 'washing, then a linked action',
  wrong: [
    '씻아서',
    '씨서서',
    '씻었어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d013',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '썰다',
  ending: '-아서/어서',
  answer: '썰어서',
  meaning: 'slicing, then a linked action',
  wrong: [
    '썰아서',
    '써러서',
    '썰었어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d014',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '굽다',
  ending: '-아서/어서',
  answer: '구워서',
  meaning: 'grilling, then a linked action',
  wrong: [
    '굽어서',
    '굽아서',
    '구웠어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d015',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '쓰다',
  ending: '-아서/어서',
  answer: '써서',
  meaning: 'wearing a hat, then a linked action',
  wrong: [
    '쓰어서',
    '쓰아서',
    '썼어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
}),
make({
  id: 'ch19-d016',
  conceptId: 'grammar.a-eoseo-sequence',
  reviewStatus: 'draft',
  base: '볶다',
  ending: '-아서/어서',
  answer: '볶아서',
  meaning: 'stir frying, then a linked action',
  wrong: [
    '볶어서',
    '보까서',
    '볶았어서'
  ],
  explanation: 'Use the regular 아/어 form, including the verb’s vowel change or irregular stem. Then add 서. Tense goes on the final predicate in this sequence pattern.',
  typed: { also: [] },
})
]
