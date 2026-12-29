import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter44Lesson: Lesson = {
  chapterId: 'ch44',
  objectives: [
    { ko: '하천과 땅에서 하는 일을 말해요.', en: 'Talk about work on streams and on the ground.' },
    { ko: '상황을 보고 해야 할 일을 말해요.', en: 'Say what needs to be done after seeing the situation.' },
    { ko: '무엇을 위해 하는지 목적을 말해요.', en: 'Say the purpose of what you do.' },
  ],
  vocabulary: [
    {
      titleKo: '하천과 흙', titleEn: 'Streams and soil',
      conceptId: 'vocabulary.dredging', textbookRef: { volume: 2, page: 147 },
      items: [
        { ko: '하천', en: 'stream' },
        { ko: '수로', en: 'waterway' },
        { ko: '흙/토사', en: 'soil/sediment' },
        { ko: '침전물', en: 'silt' },
        { ko: '쌓이다', en: 'to pile up' },
        { ko: '흐르다', en: 'to flow' },
        { ko: '굳다', en: 'to harden' },
        { ko: '딱딱하다', en: 'to be hard' },
        { ko: '부드럽다', en: 'to be soft' },
      ],
    },
    {
      titleKo: '준설 작업', titleEn: 'Dredging work',
      conceptId: 'vocabulary.dredging', textbookRef: { volume: 2, page: 147 },
      items: [
        { ko: '준설하다', en: 'to dredge' },
        { ko: '퍼내다', en: 'to excavate' },
        { ko: '제거하다/긁어내다', en: 'to remove/scrape off' },
        { ko: '빨아들이다/흡입하다', en: 'to suck up' },
        { ko: '물을 뿌리다', en: 'to spray water' },
        { ko: '물을 빼다', en: 'to drain water' },
        { ko: '토사를 처리하다', en: 'to handle sediment' },
        { ko: '펌프', en: 'pump' },
        { ko: '호스', en: 'hose' },
        { ko: '고압', en: 'high pressure' },
      ],
    },
    {
      titleKo: '계획하기', titleEn: 'Planning',
      conceptId: 'vocabulary.dredging', textbookRef: { volume: 2, page: 147 },
      items: [
        { ko: '구역', en: 'district' },
        { ko: '나누다', en: 'to divide' },
        { ko: '미루다', en: 'to postpone' },
        { ko: '주문량', en: 'order quantity' },
        { ko: '어서', en: 'quickly' },
        { ko: '그동안', en: 'in the meantime' },
      ],
    },
    {
      titleKo: '관 설치', titleEn: 'Laying pipes',
      conceptId: 'vocabulary.water-sewage-works', textbookRef: { volume: 2, page: 150 },
      items: [
        { ko: '땅을 파다(터파기)', en: 'to excavate the ground' },
        { ko: '관을 배치하다', en: 'to place the pipes' },
        { ko: '관을 연결하다', en: 'to connect the pipes' },
        { ko: '채우다', en: 'to fill up' },
        { ko: '메우다', en: 'to fill in' },
        { ko: '되메우기', en: 'backfilling' },
        { ko: '다지다', en: 'to compact' },
        { ko: '핸드 램머', en: 'hand rammer' },
        { ko: '흙을 깎다(절토)', en: 'to cut the soil' },
        { ko: '흙을 쌓다(성토)', en: 'to pile the soil' },
      ],
    },
    {
      titleKo: '상태와 위치', titleEn: 'Conditions and positions',
      conceptId: 'vocabulary.water-sewage-works', textbookRef: { volume: 2, page: 150 },
      items: [
        { ko: '균열이 생기다', en: 'to have cracks' },
        { ko: '누수가 발생하다', en: 'to have leaks' },
        { ko: '진행되다', en: 'to have progressed' },
        { ko: '주위', en: 'surroundings' },
        { ko: '가까이', en: 'nearby' },
        { ko: '제자리', en: 'in place' },
        { ko: '너비', en: 'width' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.ayaget',
      pattern: '-아야겠/어야겠-',
      meaningEn: 'I’d better …, … will have to …',
      explanationEn: 'Use -아야겠어요 when you look at the situation and decide what needs to be done: “It’s cold, so I’d better close the window”. It is softer than -아야 돼요, because it is your own judgment.',
      rules: [
        { when: 'ㅏ or ㅗ in the last syllable', form: '-아야겠-', example: '사다 → 사야겠어요' },
        { when: 'Other vowels', form: '-어야겠-', example: '먹다 → 먹어야겠어요' },
        { when: '하다', form: '해야겠-', example: '운동하다 → 운동해야겠어요' },
      ],
      examples: [
        { ko: '우유가 없네요. 마트에 가야겠어요.', en: 'We’re out of milk. I’ll have to go to the store.', highlight: '가야겠어요' },
        { ko: '머리가 아파서 좀 쉬어야겠어요.', en: 'I have a headache, so I’d better rest.', highlight: '쉬어야겠어요' },
      ],
      notes: [
        'It often comes after -네요 or -아서/어서: first what you noticed, then what you will do.',
        'About another person, it is advice: 살이 빠졌네요. 많이 드셔야겠어요.',
        'Don’t use it for a rule. A sign says 안전모를 써야 합니다, not 써야겠습니다.',
        'The sound changes are the same as in -아야/어야: 듣다 → 들어야겠어요, 쓰다 → 써야겠어요, 돕다 → 도와야겠어요.',
      ],
      textbookRef: { volume: 2, page: 148 },
    },
    {
      conceptId: 'grammar.dorok',
      pattern: '-도록',
      meaningEn: 'so that …',
      explanationEn: 'Attach -도록 to a verb to say the purpose of what comes next: “Write big so that everyone can read it”. The two parts can have different subjects.',
      rules: [
        { when: 'Any verb stem', form: '-도록', example: '듣다 → 듣도록' },
        { when: 'So that something doesn’t happen', form: '-지 않도록', example: '늦다 → 늦지 않도록' },
        { when: 'So that someone can', form: '-(으)ㄹ 수 있도록', example: '쉬다 → 쉴 수 있도록' },
      ],
      examples: [
        { ko: '모두 들을 수 있도록 크게 말해 주세요.', en: 'Please speak loudly so that everyone can hear.', highlight: '들을 수 있도록' },
        { ko: '감기에 걸리지 않도록 조심하세요.', en: 'Be careful not to catch a cold.', highlight: '걸리지 않도록' },
      ],
      notes: [
        'The stem never changes, because 도 starts with a consonant: 만들다 → 만들도록, 돕다 → 돕도록.',
        '-(으)려고 needs the same subject, and an order can’t follow it. -도록 has neither limit: 아기가 자도록 불을 끄세요.',
        '-게 after a verb can mean nearly the same thing: 아기가 자게 불을 끄세요. -도록 is a little more formal and is common in work instructions.',
        'It can also mean “until”: 밤늦도록 이야기했어요.',
      ],
      textbookRef: { volume: 2, page: 151 },
    },
  ],
  culture: {
    conceptId: 'culture.large-scale-projects',
    titleKo: '한국의 대규모 토목 공사',
    titleEn: 'Korea’s Large-scale Civil Engineering',
    paragraphs: [
      'Civil engineering (토목) means building things that everyone uses, such as roads, railways, airports, bridges, and dams.',
      'Incheon International Airport was built by filling in the sea between islands. Incheon Bridge, opened in 2009, connects the airport with Songdo. The bridge is about 21 km long.',
      'Geoga Bridge, opened in 2010, connects Busan and Geoje. Part of the road goes through a tunnel under the sea.',
      'Korean companies have also worked abroad. One famous project brought water across the desert in Libya.',
    ],
    textbookRef: { volume: 2, page: 153 },
  },
}
