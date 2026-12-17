import type { Lesson } from '../schemas'

/** Draft. Word-list pairs match Book 1 pp.61/64 exactly; all teaching prose and examples are original. */
export const chapter2Lesson: Lesson = {
  chapterId: 'ch2',
  objectives: [
    { ko: '사무실 물건 이름', en: 'Identify everyday office objects and personal items.' },
    { ko: '이것·그것·저것', en: 'Choose an object word by its distance from the speaker and listener.' },
    { ko: '누구의 물건?', en: 'Say whose item it is and correct an identification politely.' },
  ],
  vocabulary: [
    {
      titleKo: '이것·그것·저것', titleEn: 'Words for pointing to objects',
      conceptId: 'vocabulary.demonstratives-daily-objects', textbookRef: { volume: 1, page: 61 },
      items: [
        { ko: '이것', en: 'this (thing)' },
        { ko: '저것', en: 'that (thing over there)' },
        { ko: '그것', en: 'that (thing)' },
        { ko: '무엇/뭐', en: 'what' },
      ],
    },
    {
      titleKo: '사무실 물건', titleEn: 'Office supplies',
      conceptId: 'vocabulary.office-supplies', textbookRef: { volume: 1, page: 61 },
      items: [
        { ko: '연필', en: 'pencil' },
        { ko: '볼펜', en: '(ballpoint) pen' },
        { ko: '가위', en: 'scissors' },
        { ko: '칼', en: 'boxcutter' },
        { ko: '시계', en: 'clock/watch' },
        { ko: '달력', en: 'calendar' },
        { ko: '컴퓨터', en: 'computer' },
        { ko: '안경', en: 'glasses' },
        { ko: '휴대폰/휴대전화', en: 'cell phone' },
        { ko: '계산기', en: 'calculator' },
        { ko: '컵', en: 'cup' },
      ],
    },
    {
      titleKo: '생활용품', titleEn: 'Daily necessities',
      conceptId: 'vocabulary.personal-necessities', textbookRef: { volume: 1, page: 64 },
      items: [
        { ko: '휴지', en: 'toilet paper' },
        { ko: '가족사진', en: 'family picture' },
        { ko: '여권', en: 'passport' },
        { ko: '지갑', en: 'wallet' },
        { ko: '열쇠', en: 'key' },
        { ko: '가방', en: 'bag' },
        { ko: '우산', en: 'umbrella' },
        { ko: '화장품', en: 'cosmetics (skin care)' },
        { ko: '거울', en: 'mirror' },
        { ko: '빗', en: 'brush' },
        { ko: '베개', en: 'pillow' },
        { ko: '이불', en: 'blanket' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.ieyo-yeyo', pattern: '이에요/예요', meaningEn: 'am, is, are; a polite everyday noun ending',
      explanationEn: 'Use this ending to identify a person or an object in ordinary polite conversation. After a noun with a final consonant, attach 이에요. After a vowel, the usual spoken form is 예요. Keep the noun and this ending together as one written word.',
      rules: [
        { when: 'Noun ends in a consonant', form: 'noun + 이에요', example: '거울 → 거울이에요' },
        { when: 'Noun ends in a vowel: usual contracted form', form: 'noun + 예요', example: '휴지 → 휴지예요' },
        { when: 'Asking rather than telling', form: 'Same ending + rising intonation', example: '제 물건이에요? / 제 물건이에요.' },
      ],
      examples: [
        { ko: '제 직업은 목수예요.', en: 'I am a carpenter by trade.', highlight: '목수예요' },
        { ko: '저는 회사원이에요. 이건 회사 물건이에요.', en: 'I am a company employee. This is company property.', highlight: '회사원이에요' },
        { ko: '선생님 물건은 컴퓨터예요?', en: 'Is the teacher’s item a computer?', highlight: '컴퓨터예요' },
      ],
      notes: [
        'Friendly does not mean impolite: 이에요/예요 still shows politeness to the listener. Use the formal 입니다 style from Chapter 1 for a presentation or formal meeting (p.62 side note).',
        'A question keeps the same written noun ending; raise your voice at the end. The question mark records the question in writing.',
        'Demonstratives (pp.61, 63): 이것 points near the speaker, 그것 can point near the listener or refer back to something already mentioned, and 저것 points away from both people. 무엇/뭐 asks the identity of a thing.',
        'The p.63 side note gives these topic contractions: 이것은 → 이건, 그것은 → 그건, 저것은 → 저건. It also gives subject contractions: 이것이 → 이게, 그것이 → 그게, 저것이 → 저게. The full forms remain useful in writing; the short forms are common in speech.',
        '예요 is a contraction of 이에요. A vowel-final noun can also retain the full 이에요 form; do not call that expanded form ungrammatical. Practice here uses the usual contracted form and never pits two valid alternatives against each other.',
      ],
      textbookRef: { volume: 1, page: 62 },
    },
    {
      conceptId: 'grammar.i-ga-anieyo', pattern: '이/가 아니에요', meaningEn: 'am not, is not, are not a particular thing',
      explanationEn: 'To reject an identification, put 이 or 가 after the noun being denied, then write the separate word 아니에요. Pick 이 after a final consonant and 가 after a vowel. The ending inside 아니에요 stays the same for either noun type.',
      rules: [
        { when: 'Noun being denied ends in a consonant', form: 'noun + 이 아니에요', example: '거울 → 거울이 아니에요' },
        { when: 'Noun being denied ends in a vowel', form: 'noun + 가 아니에요', example: '가위 → 가위가 아니에요' },
        { when: 'Formal statement: p.65 side note', form: 'noun + 이/가 아닙니다', example: '가위가 아니에요 → 가위가 아닙니다' },
      ],
      examples: [
        { ko: '제 가방은 회사 물건이 아니에요.', en: 'My bag is not company property.', highlight: '물건이 아니에요' },
        { ko: '저건 가위가 아니에요. 안경이에요.', en: 'That is not a pair of scissors. It is a pair of glasses.', highlight: '가위가 아니에요' },
        { ko: '저는 의사가 아닙니다.', en: 'I am not a doctor. (Formal)', highlight: '의사가 아닙니다' },
      ],
      notes: [
        'The p.65 side note contrasts everyday 이/가 아니에요 with formal 이/가 아닙니다. Both deny a noun identity; changing register does not change the noun particle.',
        'Write 아니에요, not 아니예요. It comes from 아니다, not from adding the noun ending 예요 to 아니.',
        'Keep the particle attached to its noun, but leave a space before the negative word: noun+particle / 아니에요.',
        'This pattern denies what something is. It is not the later pattern for saying that an object is absent.',
      ],
      textbookRef: { volume: 1, page: 65 },
    },
    {
      conceptId: 'grammar.ui-possession', pattern: '의', meaningEn: 'belonging to; associated with',
      explanationEn: 'Put 의 after the owner and before the item. The first noun can be a person or an organization. This particle can also connect related nouns, so it does not always mean legal ownership.',
      rules: [
        { when: 'Owner or organization + item', form: 'noun + 의 + noun', example: '선생님의 우산 / 회사의 컴퓨터' },
        { when: 'Polite first person', form: '저의 → 제', example: '저의 사무실 → 제 사무실' },
        { when: 'Casual first person / second person', form: '나의 → 내 / 너의 → 네', example: '나의 계산기 → 내 계산기' },
      ],
      examples: [
        { ko: '선생님의 우산', en: 'the teacher’s umbrella', highlight: '선생님의' },
        { ko: '회사의 컴퓨터', en: 'the company’s computer', highlight: '회사의' },
        { ko: '제 사무실', en: 'my office (polite first person)', highlight: '제' },
      ],
      notes: [
        'This is the ownership/relationship side note on p.66. It includes 저의 → 제, 나의 → 내 and 너의 → 네; the pronoun choice still matters when you shorten the phrase.',
        'In familiar ownership phrases, 의 can be omitted when the relationship is clear. Its omission is not a wrong-answer alternative to the full phrase.',
        'Keep 의 with the owner; leave a space before the next noun. The order is owner first, item second.',
      ],
      textbookRef: { volume: 1, page: 66 },
    },
  ],
  culture: {
    conceptId: 'culture.shopping-savings-korea', titleKo: '한국의 할인 행사', titleEn: 'Understanding shopping promotions in Korea',
    paragraphs: [
      'In Korean stores, a label such as 1+1 describes a bundle promotion: two eligible items for the price of one. A 2+1 offer means three eligible items for the price of two. The numbers describe items in the offer, not a percentage discount.',
      'A supermarket flyer can help you compare advertised prices and see when a promotion runs. Check that the item you choose matches the advertised offer; buying a larger bundle is useful only when you need that quantity.',
      'Korean online shops also use 할인 쿠폰, discount coupons. A coupon can lower an eligible order’s price, but it does not promise that every product or every shop has the same discount. Check its dates and conditions rather than assuming that it always includes free delivery.',
      'Used-item marketplaces offer another way to find household goods, furniture and electronics. People may arrange a local exchange. A second-hand listing and a shop’s coupon are different ways of buying, so compare the item’s condition as well as its price.',
    ],
    textbookRef: { volume: 1, page: 67 },
  },
}
