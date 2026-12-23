import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter30Lesson: Lesson = {
  chapterId: 'ch30',
  objectives: [
    { ko: '스포츠 경기 관람에 대해 이야기해요.', en: 'Talk about going to watch sports.' },
    { ko: '지금 상황을 추측해서 말해요.', en: 'Make a guess about what is happening now.' },
    { ko: '한류에 대해 이야기해요.', en: 'Talk about the Korean Wave.' },
  ],
  vocabulary: [
    {
      titleKo: '경기장에서', titleEn: 'At the stadium',
      conceptId: 'vocabulary.watching-sports', textbookRef: { volume: 1, page: 341 },
      items: [
        { ko: '경기장', en: 'stadium' },
        { ko: '관람하다', en: 'to watch' },
        { ko: '관중', en: 'spectator' },
        { ko: '관중석', en: 'spectator seat' },
        { ko: '입장권', en: 'entry ticket' },
        { ko: '예매하다', en: 'to reserve (tickets)' },
      ],
    },
    {
      titleKo: '응원', titleEn: 'Cheering',
      conceptId: 'vocabulary.watching-sports', textbookRef: { volume: 1, page: 341 },
      items: [
        { ko: '프로 팀', en: 'professional team' },
        { ko: '응원단', en: 'cheering squad' },
        { ko: '응원가', en: 'cheering chant' },
        { ko: '응원하다', en: 'to cheer' },
        { ko: '유니폼', en: 'uniform' },
        { ko: '팬 클럽', en: 'fan club' },
        { ko: '인기', en: 'popularity' },
      ],
    },
    {
      titleKo: '한류', titleEn: 'The Korean Wave',
      conceptId: 'vocabulary.hallyu', textbookRef: { volume: 1, page: 344 },
      items: [
        { ko: 'K-팝', en: 'K-pop' },
        { ko: 'K-댄스', en: 'K-dance' },
        { ko: 'K-드라마', en: 'K-drama' },
        { ko: 'K-푸드', en: 'K-food' },
        { ko: 'K-뷰티', en: 'K-beauty' },
        { ko: 'K-웹툰', en: 'K-webtoon' },
        { ko: 'K-예능', en: 'K-variety show' },
      ],
    },
    {
      titleKo: '사람과 인기', titleEn: 'People and popularity',
      conceptId: 'vocabulary.hallyu', textbookRef: { volume: 1, page: 344 },
      items: [
        { ko: '가수', en: 'singer' },
        { ko: '아이돌', en: 'K-pop idol' },
        { ko: '배우', en: 'actor' },
        { ko: '단체', en: 'group' },
        { ko: '인기를 끌다', en: 'to gain popularity' },
        { ko: '영향을 주다', en: 'to influence' },
      ],
    },
    {
      titleKo: '노래와 춤', titleEn: 'Songs and dance',
      conceptId: 'vocabulary.hallyu', textbookRef: { volume: 1, page: 344 },
      items: [
        { ko: '따라 추다', en: 'to dance along' },
        { ko: '따라 부르다', en: 'to sing along' },
        { ko: '가사', en: 'lyrics' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-geot-gatda',
      pattern: '-는/(으)ㄴ 것 같다',
      meaningEn: 'I think, it seems, it looks like',
      explanationEn: 'Use this to make a guess about something happening now, or to give your opinion softly. Saying 비싼 것 같아요 (“I think it’s expensive”) is gentler than 비싸요.',
      rules: [
        { when: 'Verbs, and words with 있다/없다', form: '-는 것 같다', example: '자다 → 자는 것 같다' },
        { when: 'Adjective stem ends in a vowel', form: '-ㄴ 것 같다', example: '비싸다 → 비싼 것 같다' },
        { when: 'Adjective stem ends in a consonant other than ㄹ', form: '-은 것 같다', example: '좋다 → 좋은 것 같다' },
        { when: 'Stem ends in ㄹ', form: 'Drop ㄹ, then add -는 (verb) or -ㄴ (adjective)', example: '살다 → 사는 것 같다, 길다 → 긴 것 같다' },
      ],
      examples: [
        { ko: '옆집에서 피아노를 치는 것 같아요.', en: 'I think someone next door is playing the piano.', highlight: '치는 것 같아요' },
        { ko: '이 영화는 조금 긴 것 같아요.', en: 'I think this movie is a little long.', highlight: '긴 것 같아요' },
      ],
      notes: [
        'The first part is the noun-describing form you know: -는 for verbs (Chapter 27) and -(으)ㄴ for adjectives (Chapter 15).',
        'Adjectives ending in ㅂ change: 춥다 → 추운 것 같아요.',
        'Many Koreans say 것 같애요 when speaking, but the correct spelling is 것 같아요.',
      ],
      textbookRef: { volume: 1, page: 342 },
    },
    {
      conceptId: 'grammar.gi-swipda',
      pattern: '-기 쉽다, 어렵다',
      meaningEn: 'easy to do, difficult to do',
      explanationEn: 'Attach -기 to a verb, then add 쉽다 or 어렵다 to say that doing it is easy or difficult.',
      rules: [
        { when: 'Any verb stem, with or without a final consonant', form: '-기 쉽다/어렵다', example: '찾다 → 찾기 쉽다' },
      ],
      examples: [
        { ko: '이 단어는 외우기 쉬워요.', en: 'This word is easy to memorize.', highlight: '외우기 쉬워요' },
        { ko: '글씨가 작아서 읽기 어려워요.', en: 'The writing is small, so it’s hard to read.', highlight: '읽기 어려워요' },
      ],
      notes: [
        'The stem never changes, because 기 starts with a consonant: 듣다 → 듣기, 열다 → 열기.',
        '쉽다 becomes 쉬워요 and 어렵다 becomes 어려워요.',
        'You can use other adjectives in the same way: 좋다 (good), 싫다 (don’t want to), 힘들다 (hard), 편하다 (comfortable), 불편하다 (uncomfortable). 이 의자는 앉기 편해요.',
        '-는 것이 (Chapter 18) has the same meaning here: 찾기 어려워요, 찾는 것이 어려워요.',
      ],
      textbookRef: { volume: 1, page: 345 },
    },
  ],
  culture: {
    conceptId: 'culture.hallyu-culture',
    titleKo: '한류 문화',
    titleEn: 'Hallyu Culture',
    paragraphs: [
      '한류 (the Korean Wave) means the popularity of Korean culture in other countries. It includes music, dramas, movies, fashion, beauty products, and food.',
      'K-pop is known for many styles of music, group dances, and colorful stage shows. K-dramas are loved for their stories, acting, and beautiful scenes. For many fans abroad, a song or a drama is their first contact with the Korean language.',
      'Korean fashion and makeup are popular too, and visitors to Korea often buy skincare products to take home.',
      'Sports are another part of popular culture. Fans of professional teams sing cheering chants together, follow the cheering squad, and often eat during the game. You don’t need to know the rules to enjoy it, and it is a good outing with coworkers.',
    ],
    textbookRef: { volume: 1, page: 347 },
  },
}
