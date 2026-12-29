import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter52Lesson: Lesson = {
  chapterId: 'ch52',
  objectives: [
    { ko: '재료를 보관하고 관리하는 일을 말해요.', en: 'Talk about storing and managing ingredients.' },
    { ko: '하지 못한 일을 아쉬워해요.', en: 'Say what you should have done but didn’t.' },
    { ko: '어떤 일을 한 후에 지난 시간을 말해요.', en: 'Say how long it has been since something happened.' },
  ],
  vocabulary: [
    {
      titleKo: '식재료 관리', titleEn: 'Managing ingredients',
      conceptId: 'vocabulary.managing-ingredients', textbookRef: { volume: 2, page: 227 },
      items: [
        { ko: '주문서를 확인하다', en: 'to check the order form' },
        { ko: '검수하다', en: 'to inspect' },
        { ko: '소분하다/나누다', en: 'to divide up/separate' },
        { ko: '개봉하다', en: 'to open' },
        { ko: '냉장 보관', en: 'refrigeration' },
        { ko: '냉동 보관', en: 'freezing' },
        { ko: '소비 기한', en: 'expiration date' },
        { ko: '대용량', en: 'bulk' },
        { ko: '식자재', en: 'food ingredients' },
        { ko: '소스', en: 'sauce' },
        { ko: '통조림', en: 'canned food' },
      ],
    },
    {
      titleKo: '주방용품', titleEn: 'Kitchen supplies',
      conceptId: 'vocabulary.managing-ingredients', textbookRef: { volume: 2, page: 227 },
      items: [
        { ko: '밀폐용기', en: 'airtight container' },
        { ko: '키친타월', en: 'paper towel' },
        { ko: '지퍼백', en: 'zipper bag' },
        { ko: '비닐랩', en: 'plastic wrap' },
        { ko: '위생백', en: 'sanitary bag' },
        { ko: '망', en: 'net' },
        { ko: '쿠킹호일', en: 'aluminum foil' },
        { ko: '신문지', en: 'newspaper' },
      ],
    },
    {
      titleKo: '재료의 상태', titleEn: 'Condition of ingredients',
      conceptId: 'vocabulary.managing-ingredients', textbookRef: { volume: 2, page: 227 },
      items: [
        { ko: '썩다', en: 'to rot' },
        { ko: '시들다', en: 'to wilt' },
        { ko: '녹다', en: 'to melt' },
        { ko: '싹이 나다', en: 'to sprout' },
      ],
    },
    {
      titleKo: '식품의 종류', titleEn: 'Kinds of food',
      conceptId: 'vocabulary.food-safety', textbookRef: { volume: 2, page: 230 },
      items: [
        { ko: '곡류', en: 'grains' },
        { ko: '해산물', en: 'seafood' },
        { ko: '육류', en: 'meats' },
        { ko: '유제품', en: 'dairy products' },
        { ko: '쌀', en: 'rice' },
        { ko: '조개', en: 'clam' },
        { ko: '치즈', en: 'cheese' },
      ],
    },
    {
      titleKo: '음식 안전', titleEn: 'Food safety',
      conceptId: 'vocabulary.food-safety', textbookRef: { volume: 2, page: 230 },
      items: [
        { ko: '실온', en: 'room temperature' },
        { ko: '부패하다/상하다', en: 'to rot/spoil' },
        { ko: '핏물이 생기다', en: 'to bleed' },
        { ko: '냄새가 나다', en: 'to smell' },
        { ko: '벌레가 생기다', en: 'to have bugs' },
        { ko: '곰팡이가 피다', en: 'to grow mold' },
        { ko: '세균이 번식하다', en: 'to produce bacteria' },
        { ko: '식중독에 걸리다', en: 'to get food poisoning' },
        { ko: '손질하다', en: 'to trim' },
        { ko: '해동하다/녹이다', en: 'to defrost/melt' },
        { ko: '개월', en: 'month' },
      ],
    },
    {
      titleKo: '주방 도구', titleEn: 'Kitchen utensils',
      conceptId: 'vocabulary.food-safety', textbookRef: { volume: 2, page: 230 },
      items: [
        { ko: '식칼', en: 'knife' },
        { ko: '도마', en: 'cutting board' },
        { ko: '국자', en: 'ladle' },
        { ko: '강판', en: 'grater' },
        { ko: '깎기(필러)', en: 'peeler' },
        { ko: '뒤집개', en: 'spatula' },
        { ko: '주걱', en: 'rice scoop' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.asseoya-haetneunde',
      pattern: '-았어야/었어야 했는데',
      meaningEn: 'should have …',
      explanationEn: 'Use -았어야/었어야 했는데 to say that something should have been done but wasn’t, and you’re sorry about it. You can stop after 했는데, and the listener understands the rest.',
      rules: [
        { when: 'ㅏ or ㅗ in the last syllable', form: '-았어야 했는데', example: '사다 → 샀어야 했는데' },
        { when: 'Other vowels', form: '-었어야 했는데', example: '읽다 → 읽었어야 했는데' },
        { when: '하다', form: '했어야 했는데', example: '말하다 → 말했어야 했는데' },
      ],
      examples: [
        { ko: '우산을 가져왔어야 했는데 깜빡했어요.', en: 'I should have brought an umbrella, but I forgot.', highlight: '가져왔어야 했는데' },
        { ko: '더 일찍 출발했어야 했는데…….', en: 'We should have left earlier…', highlight: '출발했어야 했는데' },
      ],
      notes: [
        'For something you shouldn’t have done, use -지 말았어야 했는데: 그 말을 하지 말았어야 했는데. (“I shouldn’t have said that.”)',
        'Compare -아야/어야 해요 (must do, now or later) with this pattern (should have, but it’s too late).',
        'To someone else it can sound like blame: 전화했어야지요. Use it about yourself when you apologize: 죄송합니다. 미리 말씀드렸어야 했는데…….',
      ],
      textbookRef: { volume: 2, page: 228 },
    },
    {
      conceptId: 'grammar.eun-ji',
      pattern: '-(으)ㄴ 지',
      meaningEn: 'since …, it’s been … since',
      explanationEn: 'Use -(으)ㄴ 지 with an amount of time to say how long it has been since something happened or began.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-은 지', example: '먹다 → 먹은 지' },
        { when: 'Stem ending in a vowel or ㄹ (ㄹ drops)', form: '-ㄴ 지', example: '오다 → 온 지, 살다 → 산 지' },
      ],
      examples: [
        { ko: '한국어를 배운 지 일 년이 됐어요.', en: 'It’s been a year since I started learning Korean.', highlight: '배운 지' },
        { ko: '결혼한 지 얼마나 됐어요?', en: 'How long have you been married?', highlight: '결혼한 지' },
      ],
      notes: [
        'The end is usually 되다, 지나다, or 넘다: 두 시간이 됐어요, 지났어요, 넘었어요.',
        'The usual question is -(으)ㄴ 지 얼마나 됐어요?',
        'Leave a space before 지. This 지 means time. In -는지 알아요? (“do you know if …”), it is written without a space.',
        'Compare -(으)ㄴ 후에: 먹은 후에 갔어요 (“I left after eating”). -(으)ㄴ 지 only counts the time.',
      ],
      textbookRef: { volume: 2, page: 231 },
    },
  ],
  culture: {
    conceptId: 'culture.k-food',
    titleKo: 'K-푸드 산업',
    titleEn: 'The K-Food Industry',
    paragraphs: [
      'Korean food is popular around the world: not only kimchi, bulgogi, and bibimbap, but also instant noodles (라면), dumplings, and dried seaweed (김).',
      'Instant noodles come in many flavors, some made for the tastes of other countries. Movies and social media have made some of them famous.',
      'Ready meals (레토르트 식품) such as samgyetang and stews are cooked in advance and keep for a long time. You only need to heat them for a few minutes.',
      'Check the date on the package. 소비 기한 is the last day that you can eat the food safely if you store it the right way.',
    ],
    textbookRef: { volume: 2, page: 233 },
  },
}
