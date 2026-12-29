import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter49Lesson: Lesson = {
  chapterId: 'ch49',
  objectives: [
    { ko: '광산의 장소와 일을 말해요.', en: 'Name the places and jobs in a mine.' },
    { ko: '전에 하던 일이나 쓰던 물건을 말해요.', en: 'Talk about things you used to do or use.' },
    { ko: '어떤 일 때문에 못 한 일을 설명해요.', en: 'Explain what you couldn’t do because you were busy with something else.' },
  ],
  vocabulary: [
    {
      titleKo: '갱도', titleEn: 'Tunnels',
      conceptId: 'vocabulary.tunnel-facilities', textbookRef: { volume: 2, page: 197 },
      items: [
        { ko: '갱구', en: 'tunnel entrance' },
        { ko: '갱도', en: 'tunnel' },
        { ko: '사갱', en: 'shaft' },
        { ko: '수갱', en: 'drainage shaft' },
        { ko: '수평갱', en: 'horizontal shaft' },
        { ko: '막장/채광장', en: 'mine/mining site' },
        { ko: '티플링실', en: 'tippling room' },
        { ko: '선탄장', en: 'coal washery' },
      ],
    },
    {
      titleKo: '광산의 사람과 장비', titleEn: 'People and equipment',
      conceptId: 'vocabulary.tunnel-facilities', textbookRef: { volume: 2, page: 197 },
      items: [
        { ko: '광부', en: 'miner' },
        { ko: '일손', en: 'worker' },
        { ko: '인차', en: 'mantrip' },
        { ko: '광차', en: 'mine cart' },
        { ko: '권양기', en: 'winch' },
        { ko: '탄광', en: 'coal mining' },
        { ko: '석탄', en: 'coal' },
        { ko: '석회석', en: 'limestone' },
      ],
    },
    {
      titleKo: '채광 작업', titleEn: 'Mining work',
      conceptId: 'vocabulary.mining-transport', textbookRef: { volume: 2, page: 200 },
      items: [
        { ko: '바위에 구멍을 뚫다', en: 'to drill a hole in the rock' },
        { ko: '폭약을 설치하다', en: 'to install explosives' },
        { ko: '발파하다/폭파하다', en: 'to blast' },
        { ko: '버력을 골라내다', en: 'to pick out impurities' },
        { ko: '지주를 세우다', en: 'to set up supports' },
        { ko: '레일을 깔다', en: 'to lay rails' },
        { ko: '석탄을 부수다/깨다', en: 'to break up coal' },
        { ko: '석탄을 퍼 올리다', en: 'to scoop up coal' },
        { ko: '채탄', en: 'coal mining' },
        { ko: '간격', en: 'space, interval' },
        { ko: '덩어리', en: 'lump' },
      ],
    },
    {
      titleKo: '채광 도구', titleEn: 'Mining tools',
      conceptId: 'vocabulary.mining-transport', textbookRef: { volume: 2, page: 200 },
      items: [
        { ko: '착암기', en: 'rock drill' },
        { ko: '함마(해머)', en: 'sledgehammer' },
        { ko: '컨베이어', en: 'conveyor belt' },
        { ko: '스크레이퍼', en: 'scraper' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.deon-modifier',
      pattern: '-던',
      meaningEn: 'that used to …, that was …-ing',
      explanationEn: 'Use -던 before a noun to look back at something from the past: something you used to do again and again, or something you had started and not finished.',
      rules: [
        { when: 'Verb: used to do, or not finished', form: '-던', example: '쓰다 → 쓰던 컴퓨터' },
        { when: 'Adjective: how it was before', form: '-던', example: '작다 → 작던 아이' },
      ],
      examples: [
        { ko: '여기가 제가 어렸을 때 다니던 학교예요.', en: 'This is the school I used to go to when I was little.', highlight: '다니던' },
        { ko: '마시던 커피가 어디 갔어요?', en: 'Where is the coffee I was drinking?', highlight: '마시던' },
      ],
      notes: [
        'Compare 먹은 빵 (bread I ate, all gone) and 먹던 빵 (bread I was eating, some is left).',
        'The stem never changes, because 던 starts with a consonant: 듣다 → 듣던, 만들다 → 만들던.',
        '-았/었던 is for something that happened once or is completely over: 작년에 갔던 식당.',
        'Don’t confuse it with -던데요 (Chapter 34), which ends a sentence and tells what you noticed.',
      ],
      textbookRef: { volume: 2, page: 198 },
    },
    {
      conceptId: 'grammar.neurago',
      pattern: '-느라고',
      meaningEn: 'because I was (busy) …-ing',
      explanationEn: 'Use -느라고 to say that you spent your time or effort on one thing, so something else went wrong or didn’t get done. It is often an excuse or an apology.',
      rules: [
        { when: 'Verb stem', form: '-느라고', example: '보다 → 보느라고' },
        { when: 'Verb stem ending in ㄹ (ㄹ drops)', form: '-느라고', example: '만들다 → 만드느라고' },
      ],
      examples: [
        { ko: '영화를 보느라고 잠을 못 잤어요.', en: 'I was watching a movie, so I didn’t get any sleep.', highlight: '보느라고' },
        { ko: '시험공부를 하느라고 바빴어요.', en: 'I was busy studying for a test.', highlight: '하느라고' },
      ],
      notes: [
        'The person must be the same in both parts, and it must be something that person chose to do. For weather or accidents, use -아서/어서.',
        'Never put the past before it: 자느라고 못 들었어요, not 잤느라고.',
        'Don’t end with an order or suggestion.',
        '고 can be left out: 자느라 못 들었어요. A kind thing to say is 일하느라 수고하셨어요. (“Thank you for all your work.”)',
      ],
      textbookRef: { volume: 2, page: 201 },
    },
  ],
  culture: {
    conceptId: 'culture.connecting-wires',
    titleKo: '전선 접속 방법',
    titleEn: 'Connecting Electric Wires',
    paragraphs: [
      'The textbook shows how two electric wires (전선) are joined. This page is only for learning the words. In Korea, electrical work should be done by qualified people.',
      'You need safety gloves (안전 장갑), long-nosed pliers, and a ruler. The most important step comes first: cut the power (전원) before you touch a wire. Wet hands or a live wire can cause an electric shock (감전).',
      'The cover (피복) is taken off the ends, the copper wires (구리선) are twisted together tightly, and the end is pressed flat with the pliers.',
      'If you see a broken wire at work, don’t touch it. Tell others and call the person in charge: 전선이 끊어졌어요. 만지지 마세요!',
    ],
    textbookRef: { volume: 2, page: 203 },
  },
}
