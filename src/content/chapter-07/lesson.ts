import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.111/114 exactly, English included. All teaching prose and examples
 * are original; none reuse the book's dialogues or exercises.
 */
export const chapter7Lesson: Lesson = {
  chapterId: 'ch7',
  objectives: [
    { ko: '무슨 계절을 좋아해요?', en: 'Talk about the seasons and the one you like.' },
    { ko: '날씨가 어때요?', en: 'Ask and answer about the weather.' },
    { ko: '비가 안 와요', en: 'Say that something isn’t happening or isn’t true with 안.' },
  ],
  vocabulary: [
    {
      titleKo: '계절', titleEn: 'Seasons',
      conceptId: 'vocabulary.seasons', textbookRef: { volume: 1, page: 111 },
      items: [
        { ko: '계절', en: 'seasons' },
        { ko: '봄', en: 'spring' },
        { ko: '여름', en: 'summer' },
        { ko: '가을', en: 'fall/autumn' },
        { ko: '겨울', en: 'winter' },
      ],
    },
    {
      titleKo: '따뜻하다·덥다·시원하다·춥다', titleEn: 'How a season feels',
      conceptId: 'vocabulary.season-temperatures', textbookRef: { volume: 1, page: 111 },
      items: [
        { ko: '따뜻하다', en: 'to be warm' },
        { ko: '덥다', en: 'to be hot' },
        { ko: '시원하다', en: 'to be cool' },
        { ko: '춥다', en: 'to be cold' },
      ],
    },
    {
      titleKo: '쉽다·어렵다·너무·조금', titleEn: 'Describing things',
      conceptId: 'vocabulary.describing-words', textbookRef: { volume: 1, page: 111 },
      items: [
        { ko: '쉽다', en: 'to be easy' },
        { ko: '어렵다', en: 'to be difficult' },
        { ko: '차갑다', en: 'to be cold (for objects)' },
        { ko: '뜨겁다', en: 'to be hot (for objects)' },
        { ko: '너무', en: 'too (much)' },
        { ko: '조금', en: 'a little' },
        { ko: '영어', en: 'English' },
        { ko: '어때요?', en: 'How is it?' },
      ],
    },
    {
      titleKo: '날씨', titleEn: 'Weather',
      conceptId: 'vocabulary.weather', textbookRef: { volume: 1, page: 114 },
      items: [
        { ko: '날씨', en: 'weather' },
        { ko: '날씨가 좋다', en: 'to have good weather' },
        { ko: '날씨가 나쁘다', en: 'to have bad weather' },
        { ko: '맑다', en: 'to be clear' },
        { ko: '흐리다', en: 'to be cloudy' },
        { ko: '바람이 불다', en: 'to be windy' },
        { ko: '눈이 오다', en: 'to snow' },
        { ko: '눈이 그치다', en: 'to stop snowing' },
        { ko: '비가 오다', en: 'to rain' },
        { ko: '비가 그치다', en: 'to stop raining' },
      ],
    },
    {
      titleKo: '많이·정말·별로', titleEn: 'How much',
      conceptId: 'vocabulary.degree-words', textbookRef: { volume: 1, page: 114 },
      items: [
        { ko: '많이', en: 'many/much' },
        { ko: '정말', en: 'really/truly' },
        { ko: '별로', en: 'not really' },
        { ko: '여보세요?', en: 'hello? (on the phone)' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.b-irregular', pattern: "'ㅂ' 불규칙", meaningEn: 'words like 덥다 and 춥다 change ㅂ to 우 before a vowel',
      explanationEn: 'Many describing words whose stem ends in ㅂ (덥다, 춥다, 쉽다, 어렵다, 차갑다, 뜨겁다) drop the ㅂ and add 우 when the next ending starts with a vowel. Then 우 + 어요 joins into 워요: 덥 → 더우 → 더워요. Before an ending that starts with a consonant, like 습니다, nothing changes.',
      rules: [
        { when: 'Before -아요/어요', form: 'drop ㅂ, add 워요', example: '춥다 → 추워요 / 어렵다 → 어려워요' },
        { when: 'Before -았/었-', form: 'drop ㅂ, add 웠어요', example: '덥다 → 더웠어요' },
        { when: 'Before a consonant ending', form: 'keep ㅂ', example: '춥다 → 춥습니다' },
        { when: 'Regular ㅂ words', form: 'keep ㅂ, add 아요/어요', example: '입다 (to wear) → 입어요' },
      ],
      examples: [
        { ko: '어제는 정말 더웠어요.', en: 'It was really hot yesterday.', highlight: '더웠어요' },
        { ko: '이 책은 조금 어려워요.', en: 'This book is a little difficult.', highlight: '어려워요' },
        { ko: '우유가 너무 차가워요.', en: 'The milk is too cold.', highlight: '차가워요' },
        { ko: '오늘은 날씨가 춥습니다.', en: 'The weather is cold today.', highlight: '춥습니다' },
      ],
      notes: [
        'Not every ㅂ word changes. 입다 (to wear), 잡다 (to grab) and 좁다 (to be narrow) are regular: 입어요, 잡아요, 좁아요. Learn these few as exceptions.',
        'Use 덥다 and 춥다 for the weather or how your body feels, and 뜨겁다 and 차갑다 for things you touch, like food, drinks and water.',
        'Ask about anything with 어때요? (How is it?): 날씨가 어때요? 한국어 공부가 어때요?',
      ],
      textbookRef: { volume: 1, page: 112 },
    },
    {
      conceptId: 'grammar.an-negation', pattern: '안', meaningEn: 'not: put 안 before a verb or describing word',
      explanationEn: 'To say something doesn’t happen or isn’t so, put 안 right before the verb or describing word, with a space: 비가 와요 → 비가 안 와요. With a noun + 하다 verb, like 청소하다 or 공부하다, 안 goes between the noun and 하다: 청소 안 해요.',
      rules: [
        { when: 'Verbs and describing words', form: '안 + word', example: '안 와요 / 안 추워요' },
        { when: 'Noun + 하다 verbs', form: 'noun + 안 + 해요', example: '청소 안 해요 / 공부 안 해요' },
        { when: 'Past', form: '안 + past form', example: '안 갔어요 / 운동 안 했어요' },
        { when: 'Another way', form: 'stem + 지 않아요', example: '비가 오지 않아요' },
      ],
      examples: [
        { ko: '오늘은 눈이 안 와요.', en: 'It isn’t snowing today.', highlight: '안 와요' },
        { ko: '저는 주말에 청소 안 해요.', en: 'I don’t clean on weekends.', highlight: '청소 안 해요' },
        { ko: '어제 커피를 안 마셨어요.', en: 'I didn’t drink coffee yesterday.', highlight: '안 마셨어요' },
        { ko: '날씨가 별로 안 추워요.', en: 'The weather isn’t really cold.', highlight: '별로 안 추워요' },
      ],
      notes: [
        '좋아하다 (to like) is not a noun + 하다 verb, so 안 goes in front: 안 좋아해요.',
        '별로 (not really) goes with 안: 별로 안 더워요 means it isn’t very hot.',
        'Don’t use 안 with 이에요/예요 or 있어요. Say 이/가 아니에요 (Chapter 2) and 없어요 instead.',
        '-지 않아요 means the same as 안 and sounds a little more careful. You will meet it in writing and in formal speech.',
      ],
      textbookRef: { volume: 1, page: 115 },
    },
  ],
  culture: {
    conceptId: 'culture.korean-seasons', titleKo: '한국의 날씨', titleEn: 'Weather through Korea’s year',
    paragraphs: [
      'Korea has four clear seasons. Spring runs from about March to May, summer from June to August, fall from September to November and winter from December to February.',
      'Spring is mild, and parks fill with cherry blossoms in April. Some spring days bring fine dust (미세먼지) in the air, and many people check the daily dust level and wear a mask when it is high.',
      'Summer starts with the rainy season, 장마, usually from late June into July. After it, days are hot and humid, often above 30°C, and nights can stay too warm to sleep well. If you work outdoors or in a hot factory, drink water often and rest in the shade.',
      'Fall is clear and cool, with colorful leaves in the mountains, and many people call it the best season. Winter is cold and dry; in many places it can drop below −10°C, and the mountains get snow. An old saying, 삼한사온, describes winter weeks with about three cold days followed by four milder ones.',
    ],
    textbookRef: { volume: 1, page: 117 },
  },
}
