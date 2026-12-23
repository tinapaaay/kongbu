import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter29Lesson: Lesson = {
  chapterId: 'ch29',
  objectives: [
    { ko: '공공장소에서 지켜야 하는 예절을 말해요.', en: 'Talk about good manners in public places.' },
    { ko: '할 수 있는 일과 없는 일을 말해요.', en: 'Say what you can and can’t do.' },
    { ko: '하면 안 되는 행동을 말해요.', en: 'Say what is not allowed.' },
  ],
  vocabulary: [
    {
      titleKo: '공공장소에서', titleEn: 'In public places',
      conceptId: 'vocabulary.public-place-etiquette', textbookRef: { volume: 1, page: 331 },
      items: [
        { ko: '떠들다', en: 'to make noise' },
        { ko: '뛰어다니다', en: 'to run around' },
        { ko: '새치기하다', en: 'to cut in line' },
        { ko: '침을 뱉다', en: 'to spit' },
        { ko: '담배를 피우다', en: 'to smoke (a cigarette)' },
        { ko: '담배꽁초를 버리다', en: 'to toss away cigarette butts' },
        { ko: '음식물을 반입하다', en: 'to bring food or drinks' },
        { ko: '전시품을 만지다', en: 'to touch exhibits' },
      ],
    },
    {
      titleKo: '길에서', titleEn: 'On the street',
      conceptId: 'vocabulary.public-place-etiquette', textbookRef: { volume: 1, page: 331 },
      items: [
        { ko: '무단 횡단을 하다', en: 'to jaywalk' },
        { ko: '신호를 위반하다', en: 'to violate traffic signals' },
        { ko: '주차하다', en: 'to park' },
      ],
    },
    {
      titleKo: '장소', titleEn: 'Places',
      conceptId: 'vocabulary.public-place-etiquette', textbookRef: { volume: 1, page: 331 },
      items: [
        { ko: '도서관', en: 'library' },
        { ko: '박물관', en: 'museum' },
        { ko: '길', en: 'street' },
        { ko: '흡연 구역', en: 'smoking area' },
        { ko: '금연 구역', en: 'non-smoking area' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.public-place-etiquette', textbookRef: { volume: 1, page: 331 },
      items: [
        { ko: '잠깐', en: 'for a moment' },
        { ko: '먼저', en: 'first' },
      ],
    },
    {
      titleKo: '어른들께 하면 안 되는 행동', titleEn: 'Don’t do this to elders',
      conceptId: 'vocabulary.disrespectful-actions', textbookRef: { volume: 1, page: 334 },
      items: [
        { ko: '손을 흔들다', en: 'to wave (one’s) hands' },
        { ko: '반말을 하다', en: 'to speak using non-honorific language' },
        { ko: '다리를 꼬고 앉다', en: 'to sit cross-legged' },
        { ko: '이름을 부르다', en: 'to call by name' },
        { ko: '한 손으로 물건을 주다', en: 'to give things with one hand' },
      ],
    },
    {
      titleKo: '식사할 때 하면 안 되는 행동', titleEn: 'Don’t do this during meals',
      conceptId: 'vocabulary.disrespectful-actions', textbookRef: { volume: 1, page: 334 },
      items: [
        { ko: '소리를 내다', en: 'to make noise' },
        { ko: '밥그릇을 들고 먹다', en: 'to hold the rice bowl while eating' },
        { ko: '코를 풀다', en: 'to blow (one’s) nose' },
        { ko: '수저를 같이 들다', en: 'to hold the spoon and chopsticks together' },
        { ko: '어른보다 먼저 식사하다', en: 'to start eating before the elders' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.disrespectful-actions', textbookRef: { volume: 1, page: 334 },
      items: [
        { ko: '인사하다', en: 'to greet' },
        { ko: '지키다', en: 'to follow (rules)' },
        { ko: '자리', en: 'place' },
        { ko: '실수', en: 'mistake' },
        { ko: '또', en: 'also' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eul-su-itda',
      pattern: '-(으)ㄹ 수 있다, 없다',
      meaningEn: 'can, can’t',
      explanationEn: 'Attach -(으)ㄹ 수 있다 to a verb to say that something is possible, or that someone is able to do it. Use -(으)ㄹ 수 없다 when it is not possible or not allowed.',
      rules: [
        { when: 'Verb stem ends in a vowel', form: '-ㄹ 수 있다/없다', example: '빌리다 → 빌릴 수 있다' },
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-을 수 있다/없다', example: '앉다 → 앉을 수 있다' },
        { when: 'Verb stem ends in ㄹ', form: 'Keep the stem, then add 수 있다/없다', example: '살다 → 살 수 있다' },
      ],
      examples: [
        { ko: '은행에서 돈을 바꿀 수 있어요.', en: 'You can exchange money at the bank.', highlight: '바꿀 수 있어요' },
        { ko: '비가 많이 와서 축구를 할 수 없어요.', en: 'It’s raining a lot, so we can’t play soccer.', highlight: '할 수 없어요' },
      ],
      notes: [
        '-(으)ㄹ 줄 알다 (Chapter 28) is only about knowing how. -(으)ㄹ 수 있다 is also about whether the situation makes it possible: 수영할 줄 알지만 오늘은 수영할 수 없어요.',
        '못 (Chapter 13) is a shorter way to say -(으)ㄹ 수 없다: 못 가요, 갈 수 없어요.',
        'Some stems change before 을: 듣다 → 들을 수 있다, 돕다 → 도울 수 있다.',
      ],
      textbookRef: { volume: 1, page: 332 },
    },
    {
      conceptId: 'grammar.eumyeon-an-doeda',
      pattern: '-(으)면 안 되다',
      meaningEn: 'must not, not allowed to',
      explanationEn: 'Use -(으)면 안 되다 to say that something is not allowed or not acceptable. It is the opposite of -아도/어도 되다, which gives permission.',
      rules: [
        { when: 'Stem ends in a vowel or ㄹ', form: '-면 안 되다', example: '뛰다 → 뛰면 안 되다' },
        { when: 'Stem ends in a consonant other than ㄹ', form: '-으면 안 되다', example: '늦다 → 늦으면 안 되다' },
      ],
      examples: [
        { ko: '회의 시간에 늦으면 안 돼요.', en: 'You must not be late for the meeting.', highlight: '늦으면 안 돼요' },
        { ko: '여기에서 수영하면 안 됩니다.', en: 'You must not swim here.', highlight: '수영하면 안 됩니다' },
      ],
      notes: [
        '-지 마세요 tells someone directly not to do something. -(으)면 안 돼요 explains that it is against a rule or bad manners.',
        'As a question, it can ask for permission: 창문을 좀 열면 안 돼요? “Could I open the window?”',
        'Spelling: 되 + 어요 is 돼요, but 되 + ㅂ니다 is 됩니다.',
        'In 밥그릇을 들고 먹다, -고 shows that the first action continues during the second: holding the bowl while eating.',
      ],
      textbookRef: { volume: 1, page: 335 },
    },
  ],
  culture: {
    conceptId: 'culture.public-life-etiquette',
    titleKo: '공공 생활 예절',
    titleEn: 'Public Etiquette',
    paragraphs: [
      'On buses and subways, keep your voice low and phone calls short and quiet. Some seats are for older people, pregnant women, and people with disabilities, so try to leave them free. Sitting with your legs wide apart or eating food with a strong smell also bothers other passengers.',
      'In apartments and studio buildings, sound travels easily between homes. Avoid running indoors, and don’t use a vacuum cleaner or washing machine late at night or early in the morning. Keep music and the TV low.',
      'Smoke from a balcony or bathroom can drift into a neighbor’s home, so don’t smoke there. Outside, look for a smoking area (흡연 구역). In a non-smoking area (금연 구역), you may have to pay a fine.',
      'In museums, galleries, and other public places, stand in line and wait your turn. Let older people and pregnant women go first when you can.',
    ],
    textbookRef: { volume: 1, page: 337 },
  },
}
