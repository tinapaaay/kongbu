import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter46Lesson: Lesson = {
  chapterId: 'ch46',
  objectives: [
    { ko: '동물과 먹이의 이름을 알아요.', en: 'Know the names of animals and their feed.' },
    { ko: '해 본 일과 안 해 본 일을 말해요.', en: 'Say what you have and haven’t done before.' },
    { ko: '다른 사람에게 일을 시키는 것을 말해요.', en: 'Talk about having someone else do something.' },
  ],
  vocabulary: [
    {
      titleKo: '동물', titleEn: 'Animals',
      conceptId: 'vocabulary.feeding-livestock', textbookRef: { volume: 2, page: 167 },
      items: [
        { ko: '소', en: 'cow' },
        { ko: '돼지', en: 'pig' },
        { ko: '닭', en: 'chicken' },
        { ko: '오리', en: 'duck' },
        { ko: '양', en: 'sheep' },
        { ko: '말', en: 'horse' },
        { ko: '토끼', en: 'rabbit' },
        { ko: '키우다', en: 'to raise' },
      ],
    },
    {
      titleKo: '농장', titleEn: 'Farms',
      conceptId: 'vocabulary.feeding-livestock', textbookRef: { volume: 2, page: 167 },
      items: [
        { ko: '농장', en: 'farm' },
        { ko: '양우', en: 'cattle farming' },
        { ko: '양돈', en: 'pig farming' },
        { ko: '양계', en: 'poultry farming' },
      ],
    },
    {
      titleKo: '먹이 주기', titleEn: 'Feeding',
      conceptId: 'vocabulary.feeding-livestock', textbookRef: { volume: 2, page: 167 },
      items: [
        { ko: '사료/먹이', en: 'feed/food' },
        { ko: '배합 사료', en: 'compound feed' },
        { ko: '조사료', en: 'coarse forage' },
        { ko: '짚', en: 'straw' },
        { ko: '급이기', en: 'feeder' },
        { ko: '급수기', en: 'waterer' },
        { ko: '사료조', en: 'feed bin' },
        { ko: '바가지', en: 'bowl with handle' },
        { ko: '계량컵', en: 'measuring cup' },
      ],
    },
    {
      titleKo: '축사', titleEn: 'Barns',
      conceptId: 'vocabulary.barn-cleaning', textbookRef: { volume: 2, page: 170 },
      items: [
        { ko: '소 농장/소 축사', en: 'cow farm/cow barn' },
        { ko: '돼지 농장/돼지 축사', en: 'pig farm/pig barn' },
        { ko: '닭 농장/양계장', en: 'chicken farm/poultry house' },
        { ko: '분뇨', en: 'manure' },
        { ko: '분뇨 탱크', en: 'manure tank' },
        { ko: '톱밥', en: 'sawdust' },
        { ko: '건초', en: 'hay' },
        { ko: '트랙터', en: 'tractor' },
      ],
    },
    {
      titleKo: '축사 청소', titleEn: 'Cleaning a barn',
      conceptId: 'vocabulary.barn-cleaning', textbookRef: { volume: 2, page: 170 },
      items: [
        { ko: '우방', en: 'stall' },
        { ko: '이동시키다', en: 'to move' },
        { ko: '치우다', en: 'to remove' },
        { ko: '물청소를 하다', en: 'to wash with water' },
        { ko: '분무기', en: 'sprayer' },
        { ko: '소독약을 뿌리다', en: 'to spray disinfectant' },
        { ko: '바닥을 말리다', en: 'to dry the floor' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eun-jeogi-itda',
      pattern: '-(으)ㄴ 적이 있다, 없다',
      meaningEn: 'have … before, have never …',
      explanationEn: 'Use -(으)ㄴ 적이 있어요 to say you have done something at some time in your life, and -(으)ㄴ 적이 없어요 to say you never have.',
      rules: [
        { when: 'Verb stem ending in a consonant', form: '-은 적이 있다/없다', example: '읽다 → 읽은 적이 있다' },
        { when: 'Verb stem ending in a vowel', form: '-ㄴ 적이 있다/없다', example: '보다 → 본 적이 있다' },
        { when: 'Verb stem ending in ㄹ (ㄹ drops)', form: '-ㄴ 적이 있다/없다', example: '살다 → 산 적이 있다' },
      ],
      examples: [
        { ko: '저는 부산에서 산 적이 있어요.', en: 'I have lived in Busan before.', highlight: '산 적이 있어요' },
        { ko: '한국 드라마를 본 적이 없어요.', en: 'I have never watched a Korean drama.', highlight: '본 적이 없어요' },
      ],
      notes: [
        'It is often used with -아/어 보다 (Chapter 27): 말을 타 본 적이 있어요?',
        'Use it for special experiences, not for things you do every day. 밥을 먹은 적이 있어요 sounds strange.',
        'It is about your experience, so don’t use it with an exact time like 어제. Say 어제 봤어요.',
        'ㄷ and ㅂ change before 은: 듣다 → 들은 적이, 굽다 → 구운 적이.',
      ],
      textbookRef: { volume: 2, page: 168 },
    },
    {
      conceptId: 'grammar.ge-hada',
      pattern: '-게 하다',
      meaningEn: 'make someone …, let someone …',
      explanationEn: 'Use -게 하다 when one person makes, has, or lets another person do something. The person who does the action takes 에게, 한테, or 이/가 or 을/를.',
      rules: [
        { when: 'Any verb stem', form: '-게 하다', example: '쉬다 → 쉬게 하다' },
        { when: 'Adjective stem (put something in that state)', form: '-게 하다', example: '깨끗하다 → 깨끗하게 하다' },
      ],
      examples: [
        { ko: '의사가 환자를 푹 쉬게 했어요.', en: 'The doctor had the patient get plenty of rest.', highlight: '쉬게 했어요' },
        { ko: '엄마가 동생에게 방을 청소하게 했어요.', en: 'Mom made my younger sibling clean the room.', highlight: '청소하게 했어요' },
      ],
      notes: [
        'It can mean “make” or “let”. The situation tells you which: 아이들을 밖에서 놀게 했어요. (“I let the children play outside.”)',
        'To stop someone from doing something, say 못 -게 하다: 뛰지 못하게 하세요, 못 들어오게 하세요.',
        '-(으)라고 하다 (Chapter 39) only tells what was said. -게 하다 tells what someone was made to do.',
        '-게 on an adjective (Chapter 31) is “in a … way”: 조용하게 하세요. (“Keep it quiet.”)',
      ],
      textbookRef: { volume: 2, page: 171 },
    },
  ],
  culture: {
    conceptId: 'culture.meat-consumption',
    titleKo: '한국의 육류 소비',
    titleEn: 'Korea’s Meat Consumption',
    paragraphs: [
      'Koreans eat much more meat than they did a few decades ago. According to the textbook, in 2023 the average person ate more meat than rice for the first time.',
      'Pork is eaten the most, and 삼겹살 (grilled pork belly) is one of the most famous dishes. Chicken and beef come next.',
      'Chicken is used in dishes such as 삼계탕 (chicken soup with ginseng), 닭갈비 (spicy stir-fried chicken), and fried chicken. 한우, beef from Korean cattle, is expensive and is often given as a gift.',
      'Some people eat less meat now because of health or the environment. If there is something you don’t eat, for any reason, you can say so: 저는 돼지고기를 안 먹어요.',
    ],
    textbookRef: { volume: 2, page: 173 },
  },
}
