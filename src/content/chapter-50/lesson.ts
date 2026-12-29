import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter50Lesson: Lesson = {
  chapterId: 'ch50',
  objectives: [
    { ko: '나무의 부분과 숲에서 하는 일을 말해요.', en: 'Name the parts of a tree and jobs in the forest.' },
    { ko: '하던 일을 멈추고 다른 일을 한 것을 말해요.', en: 'Say that you stopped one thing and did another.' },
    { ko: '다른 사람의 말을 짧게 전해요.', en: 'Pass on what someone said in a short form.' },
  ],
  vocabulary: [
    {
      titleKo: '나무', titleEn: 'Tree',
      conceptId: 'vocabulary.root-ball-wrapping', textbookRef: { volume: 2, page: 207 },
      items: [
        { ko: '나무', en: 'tree' },
        { ko: '잎', en: 'leaf' },
        { ko: '가지', en: 'branch' },
        { ko: '줄기', en: 'trunk' },
        { ko: '뿌리', en: 'root' },
        { ko: '잔뿌리', en: 'fine roots' },
        { ko: '아랫부분', en: 'lower part' },
        { ko: '분', en: 'root ball' },
      ],
    },
    {
      titleKo: '굴취와 분 감기', titleEn: 'Digging up and wrapping',
      conceptId: 'vocabulary.root-ball-wrapping', textbookRef: { volume: 2, page: 207 },
      items: [
        { ko: '톱', en: 'saw' },
        { ko: '뿌리 가위', en: 'root shears' },
        { ko: '마대', en: 'burlap bag' },
        { ko: '소형 굴착기', en: 'small excavator' },
        { ko: '밴드', en: 'band' },
        { ko: '표시하다', en: 'to mark' },
        { ko: '감다', en: 'to wrap' },
        { ko: '둥글다', en: 'to be round' },
        { ko: '쏟다', en: 'to spill' },
        { ko: '풀리다', en: 'to loosen' },
        { ko: '부러뜨리다', en: 'to break' },
      ],
    },
    {
      titleKo: '벌목 작업', titleEn: 'Logging work',
      conceptId: 'vocabulary.logging', textbookRef: { volume: 2, page: 210 },
      items: [
        { ko: '벌목', en: 'felling' },
        { ko: '조재', en: 'bucking' },
        { ko: '집재', en: 'log gathering' },
        { ko: '운재', en: 'log transporting' },
        { ko: '가지를 치다', en: 'to trim branches' },
        { ko: '토막을 내다', en: 'to cut into pieces' },
        { ko: '톱질하다', en: 'to saw' },
        { ko: '챙기다', en: 'to pack' },
      ],
    },
    {
      titleKo: '벌목 장비와 장소', titleEn: 'Logging equipment and places',
      conceptId: 'vocabulary.logging', textbookRef: { volume: 2, page: 210 },
      items: [
        { ko: '체인톱', en: 'chainsaw' },
        { ko: '하베스터', en: 'harvester' },
        { ko: '말뚝', en: 'stake' },
        { ko: '벌채지', en: 'logging site' },
        { ko: '집재장', en: 'log yard' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.daga',
      pattern: '-다가',
      meaningEn: 'while …, then …',
      explanationEn: 'Use -다가 when one action or state stops partway and something else happens: you stop to do another thing, or something happens in the middle.',
      rules: [
        { when: 'Verb or adjective stem', form: '-다가', example: '자다 → 자다가' },
      ],
      examples: [
        { ko: '숙제를 하다가 친구한테 전화했어요.', en: 'I was doing my homework, and then I called a friend.', highlight: '하다가' },
        { ko: '길을 걷다가 넘어졌어요.', en: 'I was walking down the street and fell.', highlight: '걷다가' },
      ],
      notes: [
        'The stem never changes, because 다 starts with a consonant: 듣다 → 듣다가, 만들다 → 만들다가.',
        'The same person does both actions.',
        'Compare -(으)면서 (Chapter 38), when both actions go on together. With -다가, the first one is interrupted.',
        '가 can be left out: 자다 깼어요. (“I was sleeping and woke up.”)',
      ],
      textbookRef: { volume: 2, page: 208 },
    },
    {
      conceptId: 'grammar.short-quotation',
      pattern: '-(느)ㄴ대요, -(으)래요, -재요',
      meaningEn: '(someone) says …',
      explanationEn: 'In conversation, -다고 해요 and the other reporting endings are usually shortened. Use them to pass on what someone told you.',
      rules: [
        { when: 'Statement, verb: stem ending in a consonant', form: '-는대요', example: '먹다 → 먹는대요' },
        { when: 'Statement, verb: stem ending in a vowel or ㄹ (ㄹ drops)', form: '-ㄴ대요', example: '가다 → 간대요' },
        { when: 'Statement, adjective', form: '-대요', example: '바쁘다 → 바쁘대요' },
        { when: 'Statement, past', form: '-았대요/었대요', example: '끝나다 → 끝났대요' },
        { when: 'Question, verb', form: '-(느)냬요', example: '가다 → 가냬요, 가느냬요' },
        { when: 'Order', form: '-(으)래요', example: '기다리다 → 기다리래요' },
        { when: 'Suggestion', form: '-재요', example: '보다 → 보재요' },
      ],
      examples: [
        { ko: '수미 씨가 내일 못 온대요.', en: 'Sumi says she can’t come tomorrow.', highlight: '온대요' },
        { ko: '선생님이 책을 읽으래요.', en: 'The teacher says to read the book.', highlight: '읽으래요' },
        { ko: '친구가 같이 영화를 보재요.', en: 'My friend suggests seeing a movie together.', highlight: '보재요' },
      ],
      notes: [
        'They come from the long forms: -다고 해요 (Chapter 34), -자고 해요 (37), -(으)라고 해요 (39), -느냐고/(으)냐고 해요 (42).',
        'With a noun, use -(이)래요: 학생이래요, 의사래요.',
        '대요 is for something you heard from others. -데요 sounds almost the same but tells what you saw or felt yourself.',
        'They are for speaking. In writing or formal reports, use the long forms.',
      ],
      textbookRef: { volume: 2, page: 211 },
    },
  ],
  culture: {
    conceptId: 'culture.forest-resources',
    titleKo: '한국의 산림 자원',
    titleEn: 'Korea’s Forest Resources',
    paragraphs: [
      'More than 60 percent of Korea’s land is mountains. In the past, many of them had few trees.',
      'The government and people planted trees for many years. April 5 is Arbor Day (식목일), a day for planting trees. It isn’t a day off now. Today most mountains are green.',
      'Forests give us wood, are home to animals and plants, and help clean the air. Many people hike and rest in them.',
      'Forest fires (산불) are most common in the dry spring. Don’t light fires or smoke on a mountain. If you see a fire, call 119 right away.',
    ],
    textbookRef: { volume: 2, page: 213 },
  },
}
