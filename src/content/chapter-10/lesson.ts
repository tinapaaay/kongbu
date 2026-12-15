import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.141/144 exactly, English included.
 * All teaching prose and examples are original; none reuse the book's dialogues or exercises.
 */
export const chapter10Lesson: Lesson = {
  chapterId: 'ch10',
  objectives: [
    { ko: '크다, 싸다, 싱싱하다', en: 'Describe things in a shop: size, price, weight and freshness.' },
    { ko: '-네요', en: 'React to something you have just noticed: “Oh, it’s cheap!”' },
    { ko: '-아/어 주세요', en: 'Ask a shop owner to do something for you: wrap it, put it in a bag, give a discount.' },
  ],
  vocabulary: [
    {
      titleKo: '상태 관련 어휘', titleEn: 'Description words',
      conceptId: 'vocabulary.item-descriptions', textbookRef: { volume: 1, page: 141 },
      items: [
        { ko: '크다', en: 'to be big' },
        { ko: '작다', en: 'to be small' },
        { ko: '싱싱하다', en: 'to be fresh' },
        { ko: '상하다', en: 'to be spoiled' },
        { ko: '많다', en: 'to be many/much' },
        { ko: '적다', en: 'to be few' },
        { ko: '싸다', en: 'to be cheap' },
        { ko: '비싸다', en: 'to be expensive' },
        { ko: '가볍다', en: 'to be light' },
        { ko: '무겁다', en: 'to be heavy' },
        { ko: '길다', en: 'to be long' },
        { ko: '짧다', en: 'to be short' },
      ],
    },
    {
      titleKo: '과일·상자·원', titleEn: 'Fruit and shop words',
      conceptId: 'vocabulary.fruit-and-shop-words', textbookRef: { volume: 1, page: 141 },
      items: [
        { ko: '과일', en: 'fruit' },
        { ko: '수박', en: 'watermelon' },
        { ko: '딸기', en: 'strawberry' },
        { ko: '오렌지', en: 'orange' },
        { ko: '상자', en: 'box' },
        { ko: '잘', en: 'well' },
        { ko: '원', en: 'won (Korean currency)' },
      ],
    },
    {
      titleKo: '화폐 및 물품 구매', titleEn: 'Currency and purchasing items',
      conceptId: 'vocabulary.money-and-paying', textbookRef: { volume: 1, page: 144 },
      items: [
        { ko: '지폐', en: 'banknote' },
        { ko: '동전', en: 'coin' },
        { ko: '돈', en: 'money' },
        { ko: '백', en: 'hundred' },
        { ko: '천', en: 'thousand' },
        { ko: '만', en: 'ten thousand' },
        { ko: '현금', en: 'cash' },
        { ko: '신용카드', en: 'credit card' },
        { ko: '상품권', en: 'gift certificate' },
        { ko: '값/가격', en: 'price' },
        { ko: '값을 깎다', en: 'to bargain' },
        { ko: '계산하다', en: 'to pay' },
        { ko: '넣다', en: 'to put in' },
        { ko: '포장하다/싸다', en: 'to wrap up' },
        { ko: '바꾸다/교환하다', en: 'to exchange' },
        { ko: '환불하다', en: 'to refund' },
      ],
    },
    {
      titleKo: '바지·신발·종이 가방', titleEn: 'More shopping words',
      conceptId: 'vocabulary.shopping-extra-words', textbookRef: { volume: 1, page: 144 },
      items: [
        { ko: '바지', en: 'pants' },
        { ko: '들다', en: 'to hold' },
        { ko: '어지럽다', en: 'to be messy' },
        { ko: '함께', en: 'together' },
        { ko: '신발', en: 'shoes' },
        { ko: '닫다', en: 'to close' },
        { ko: '종이 가방', en: 'paper bag' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neyo-exclamation', pattern: '-네요', meaningEn: 'oh, …!; reacting to something you have just seen, heard or felt',
      explanationEn: 'Put -네요 on a verb or describing word stem when you notice something right now and react to it: a price, the weather, someone’s skill. It sounds warm and a little surprised. The stem never changes, except that a final ㄹ drops.',
      rules: [
        { when: 'Most stems', form: 'stem + 네요', example: '싸다 → 싸네요' },
        { when: 'Stem ends in ㄹ', form: 'drop ㄹ, add 네요', example: '길다 → 기네요' },
        { when: 'ㅂ words', form: 'keep ㅂ', example: '가볍다 → 가볍네요' },
        { when: 'Nouns', form: 'noun + (이)네요', example: '만 원이네요' },
        { when: 'Something already over', form: '-았/었네요', example: '많이 샀네요' },
      ],
      examples: [
        { ko: '이 가방이 정말 가볍네요.', en: 'Oh, this bag is really light!', highlight: '가볍네요' },
        { ko: '오늘 시장에 사람이 많네요.', en: 'There are a lot of people at the market today!', highlight: '많네요' },
        { ko: '한국어를 정말 잘하네요.', en: 'You speak Korean really well!', highlight: '잘하네요' },
        { ko: '와, 과일이 정말 싱싱하네요.', en: 'Wow, the fruit looks really fresh!', highlight: '싱싱하네요' },
      ],
      notes: [
        'Use -네요 for what you notice now, not for plain facts about yourself: 저는 학생이에요, not 저는 학생이네요.',
        'In Chapter 7, ㅂ words changed before 아/어 (무거워요). 네 starts with a consonant, so the ㅂ stays: 무겁네요.',
        'ㄹ drops before ㄴ, ㅂ and ㅅ, so 길다 → 기네요 and 만들다 → 만드네요.',
        'Say it out loud: 많네요 sounds like [만네요] and 맛있네요 like [마신네요]. Spell them the dictionary way.',
      ],
      textbookRef: { volume: 1, page: 142 },
    },
    {
      conceptId: 'grammar.a-eo-juseyo', pattern: '-아/어 주세요', meaningEn: 'please do … for me',
      explanationEn: 'Chapter 9’s 주세요 asks for a thing. -아/어 주세요 asks someone to do an action for you. Make the -아요/어요 form you already know, drop 요, and add 주세요: 닫아요 → 닫아 주세요.',
      rules: [
        { when: 'Last vowel ㅏ or ㅗ', form: 'stem + 아 주세요', example: '닫다 → 닫아 주세요' },
        { when: 'Any other vowel', form: 'stem + 어 주세요', example: '넣다 → 넣어 주세요' },
        { when: '하다 verbs', form: '해 주세요', example: '포장하다 → 포장해 주세요' },
        { when: 'Vowels that join', form: 'same as -아요/어요', example: '오다 → 와 주세요 / 바꾸다 → 바꿔 주세요' },
      ],
      examples: [
        { ko: '사과를 종이 가방에 넣어 주세요.', en: 'Please put the apples in a paper bag.', highlight: '넣어 주세요' },
        { ko: '이 시계 좀 포장해 주세요.', en: 'Please wrap up this watch.', highlight: '포장해 주세요' },
        { ko: '이것하고 이것 계산해 주세요.', en: 'I’d like to pay for this and this, please.', highlight: '계산해 주세요' },
      ],
      notes: [
        'Add 좀 to sound softer: 좀 깎아 주세요 (please give me a little discount).',
        'Stems ending in ㅡ drop it, just as in -아요/어요: 쓰다 → 써 주세요.',
        'ㄹ stays here, because 어 starts with a vowel: 들다 → 들어 주세요.',
        'Prices use 일, 이, 삼 with 백, 천 and 만: 이만 오천 원 is 25,000 won. Ask the price with the fixed phrase 얼마예요? (How much is it?).',
      ],
      textbookRef: { volume: 1, page: 145 },
    },
  ],
  culture: {
    conceptId: 'culture.unmanned-stores', titleKo: '무인 판매점', titleEn: 'Unmanned stores',
    paragraphs: [
      'Korea has many shops with no staff inside (무인 판매점). You pick what you want, scan it at a machine and pay yourself, usually by card or phone. Many are open all day and all night.',
      'Some sell a bit of everything, like a small supermarket or convenience store. Others sell only one thing: ice cream, snacks, instant noodles, fruit or bottled water. There are also unmanned laundromats, cafés and photo booths.',
      'For newcomers they are easy to use: the screen shows pictures and prices, so you need little Korean. Look for 셀프 계산 (pay by yourself).',
      'Cameras record everything, and owners do check them. Scan every item, even late at night when no one is around, and keep the receipt until you are home.',
    ],
    textbookRef: { volume: 1, page: 147 },
  },
}
