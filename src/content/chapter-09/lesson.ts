import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.131/134 exactly, English included.
 * All teaching prose and examples are original; none reuse the book's dialogues or exercises.
 */
export const chapter9Lesson: Lesson = {
  chapterId: 'ch9',
  objectives: [
    { ko: '주세요', en: 'Order food and drinks at a restaurant or shop.' },
    { ko: '하나, 둘, 셋', en: 'Count things and people with native Korean numbers and counting words.' },
    { ko: '하고', en: 'List two things together, and say who you do something with.' },
  ],
  vocabulary: [
    {
      titleKo: '음식', titleEn: 'Food',
      conceptId: 'vocabulary.korean-dishes', textbookRef: { volume: 1, page: 131 },
      items: [
        { ko: '비빔밥', en: 'bibimbap' },
        { ko: '김밥', en: 'gimbap' },
        { ko: '우동', en: 'udon' },
        { ko: '라면', en: 'ramen' },
        { ko: '김치찌개', en: 'kimchi-jjigae (kimchi stew)' },
        { ko: '된장찌개', en: 'doenjang-jjigae (soybean paste stew)' },
        { ko: '불고기', en: 'bulgogi' },
        { ko: '돈가스', en: 'pork cutlet' },
        { ko: '자장면', en: 'black-bean-sauce noodles' },
        { ko: '탕수육', en: 'sweet and sour pork' },
        { ko: '피자', en: 'pizza' },
        { ko: '치킨', en: 'chicken' },
      ],
    },
    {
      titleKo: '좋아하다·맛있다', titleEn: 'Likes and taste',
      conceptId: 'vocabulary.food-likes', textbookRef: { volume: 1, page: 131 },
      items: [
        { ko: '좋아하다', en: 'to like' },
        { ko: '싫어하다', en: 'to dislike' },
        { ko: '맛있다', en: 'to be delicious' },
        { ko: '맛없다', en: 'to be not delicious' },
        { ko: '좀', en: 'please' },
      ],
    },
    {
      titleKo: '숫자', titleEn: 'Numbers',
      conceptId: 'vocabulary.native-numbers', textbookRef: { volume: 1, page: 134 },
      items: [
        { ko: '하나', en: 'one' },
        { ko: '둘', en: 'two' },
        { ko: '셋', en: 'three' },
        { ko: '넷', en: 'four' },
        { ko: '다섯', en: 'five' },
        { ko: '여섯', en: 'six' },
        { ko: '일곱', en: 'seven' },
        { ko: '여덟', en: 'eight' },
        { ko: '아홉', en: 'nine' },
        { ko: '열', en: 'ten' },
      ],
    },
    {
      titleKo: '분류사', titleEn: 'Classifiers',
      conceptId: 'vocabulary.counters', textbookRef: { volume: 1, page: 134 },
      items: [
        { ko: '개', en: 'unit (thing)' },
        { ko: '명', en: 'unit (person)' },
        { ko: '분', en: 'unit (person/honorific)' },
        { ko: '마리', en: 'unit (animal)' },
        { ko: '권', en: 'unit (volume)' },
        { ko: '공기', en: 'bowl' },
        { ko: '그릇', en: 'dish' },
        { ko: '접시', en: 'plate' },
        { ko: '잔', en: 'cup' },
        { ko: '병', en: 'bottle' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.juseyo-request', pattern: '주세요', meaningEn: 'please give me …; I’d like …',
      explanationEn: 'Put 주세요 after the thing you want: 라면 주세요 (Ramen, please). To say how many, the order is thing, number, counting word, then 주세요. Use the native numbers (하나, 둘, 셋 …) with counting words, and 하나, 둘, 셋, 넷 get shorter right before one: 한, 두, 세, 네.',
      rules: [
        { when: 'One thing', form: 'noun + 주세요', example: '탕수육 주세요' },
        { when: 'How many', form: 'noun + number + counting word + 주세요', example: '라면 두 개 주세요' },
        { when: '1–4 before a counting word', form: '하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네', example: '한 잔 / 두 병 / 세 개 / 네 명' },
        { when: 'Softer', form: 'add 좀 before 주세요', example: '휴지 좀 주세요' },
        { when: 'One more thing', form: 'noun + 도 + 주세요', example: '김밥도 주세요' },
      ],
      examples: [
        { ko: '자장면 주세요.', en: 'Black-bean-sauce noodles, please.', highlight: '주세요' },
        { ko: '된장찌개 두 그릇 주세요.', en: 'Two soybean paste stews, please.', highlight: '두 그릇' },
        { ko: '주스 한 병 주세요.', en: 'A bottle of juice, please.', highlight: '한 병' },
        { ko: '여기 휴지 좀 주세요.', en: 'Some tissues here, please.', highlight: '좀' },
      ],
      notes: [
        '다섯 to 열 never change: 다섯 개, 여섯 명, 열 잔.',
        'Use the counting word that fits: 개 for things, 명 for people, 분 for people you respect, 마리 for animals (and a whole chicken), 권 for books, 잔 for cups, 병 for bottles. 그릇 is any dish of food; 공기 is the small rice bowl and 접시 a plate.',
        'To ask how many, use 몇 with the counting word: 몇 개, 몇 명, 몇 잔.',
        'Learn these restaurant phrases whole; their grammar comes later. 어서 오세요 (Welcome), 뭐 드시겠어요? (What would you like?), 네, 알겠습니다 (Okay, understood), 맛있게 드세요 (Enjoy your meal).',
      ],
      textbookRef: { volume: 1, page: 132 },
    },
    {
      conceptId: 'grammar.hago-and-with', pattern: '하고', meaningEn: 'and (between nouns); with',
      explanationEn: 'Put 하고 between two nouns to list them: 라면하고 김밥 (ramen and gimbap). After a person, 하고 means “with”: 형하고 먹었어요 (I ate with my older brother). 하고 never changes, whatever sound the noun ends in.',
      rules: [
        { when: 'Two things', form: 'A하고 B, then the particle on B', example: '라면하고 김밥을 먹었어요' },
        { when: 'Doing something with someone', form: 'person + 하고 + action', example: '형하고 공원에서 산책했어요' },
        { when: 'Written or formal, after a consonant', form: 'noun + 과', example: '탕수육과 자장면' },
        { when: 'Written or formal, after a vowel', form: 'noun + 와', example: '김치찌개와 된장찌개' },
      ],
      examples: [
        { ko: '점심에 라면하고 김밥을 먹었어요.', en: 'I had ramen and gimbap for lunch.', highlight: '라면하고' },
        { ko: '주말에 형하고 공원에서 산책했어요.', en: 'At the weekend I went for a walk in the park with my older brother.', highlight: '형하고' },
        { ko: '김치찌개와 된장찌개', en: 'Kimchi stew and soybean paste stew (as written on a menu)', highlight: '김치찌개와' },
      ],
      notes: [
        'Only the last noun takes 이/가 or 을/를: 라면하고 김밥을, not 라면을하고 김밥을.',
        'In everyday speech use 하고. You will see 와/과 on menus, signs and in writing.',
        'With a counting word, 하고 goes after the counter: 커피 두 잔하고 빵 한 개.',
      ],
      textbookRef: { volume: 1, page: 135 },
    },
  ],
  culture: {
    conceptId: 'culture.korean-meals', titleKo: '한국인의 식사', titleEn: 'Korean meals',
    paragraphs: [
      'A Korean meal is built around rice (밥), a soup or stew (국 or 찌개) and several small side dishes (반찬) such as kimchi and seasoned vegetables. Each person has their own rice and often their own soup; the side dishes sit in the middle and everyone shares them.',
      'At most Korean restaurants the side dishes come free with your order, and you can usually ask for more. Some places have a self-service corner (셀프) where you refill them yourself.',
      'Many restaurants, cafés and fast-food shops now take orders at a kiosk. You pick the menu item and how many, choose any options, then pay by card or phone. The receipt shows your order number; wait for it to be called or shown on the screen.',
      'At many workplaces, coworkers eat lunch together, often in the company cafeteria. Sharing a meal is an easy way to get to know the team, and 맛있게 드세요 before you start is always welcome.',
    ],
    textbookRef: { volume: 1, page: 137 },
  },
}
