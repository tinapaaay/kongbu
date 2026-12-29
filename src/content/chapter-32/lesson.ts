import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter32Lesson: Lesson = {
  chapterId: 'ch32',
  objectives: [
    { ko: '기숙사 시설과 규칙을 말해요.', en: 'Talk about the facilities and rules in a dormitory.' },
    { ko: '상대방도 아는 이유를 말해요.', en: 'Give a reason the other person already knows.' },
    { ko: '구내식당을 이용하는 방법을 말해요.', en: 'Explain how to use a company cafeteria.' },
  ],
  vocabulary: [
    {
      titleKo: '기숙사 시설', titleEn: 'Around the dormitory',
      conceptId: 'vocabulary.dormitory', textbookRef: { volume: 2, page: 27 },
      items: [
        { ko: '방', en: 'room' },
        { ko: '복도', en: 'hallway' },
        { ko: '계단', en: 'stairs' },
        { ko: '출입문', en: 'entrance' },
        { ko: '세탁실', en: 'laundry room' },
        { ko: '샤워실', en: 'shower room' },
        { ko: '조리실', en: 'kitchen' },
      ],
    },
    {
      titleKo: '함께 살 때', titleEn: 'Living together',
      conceptId: 'vocabulary.dormitory', textbookRef: { volume: 2, page: 27 },
      items: [
        { ko: '공용', en: 'communal' },
        { ko: '관리인', en: 'caretaker' },
        { ko: '규칙을 지키다', en: 'to follow rules and regulations' },
        { ko: '규칙을 어기다', en: 'to break rules and regulations' },
        { ko: '다른', en: 'other/different' },
        { ko: '데려오다', en: 'to bring (someone)' },
        { ko: '혼자', en: 'alone' },
      ],
    },
    {
      titleKo: '구내식당', titleEn: 'In the cafeteria',
      conceptId: 'vocabulary.company-cafeteria', textbookRef: { volume: 2, page: 30 },
      items: [
        { ko: '구내식당', en: 'cafeteria' },
        { ko: '배식대', en: 'serving station' },
        { ko: '식수대', en: 'water station' },
        { ko: '퇴식구', en: 'tray return area' },
        { ko: '식단표', en: 'menu board' },
        { ko: '식권', en: 'meal ticket' },
        { ko: '식판', en: 'food tray' },
        { ko: '담다', en: 'to put on (a plate)' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.company-cafeteria', textbookRef: { volume: 2, page: 30 },
      items: [
        { ko: '놓다', en: 'to place' },
        { ko: '도시락', en: 'lunchbox' },
        { ko: '미리', en: 'in advance' },
        { ko: '할인되다', en: 'to be discounted' },
        { ko: '나오다', en: 'to come out' },
        { ko: '쓰다', en: 'to use' },
        { ko: '끼리', en: 'together (between group members)' },
        { ko: '가지다', en: 'to have' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.janayo',
      pattern: '-잖아요',
      meaningEn: 'you know, as you know',
      explanationEn: 'Use -잖아요 when the listener already knows something, or should know it. It often gives a reason: “because, as you know, …” In a question, it asks the listener to agree with you.',
      rules: [
        { when: 'Any verb or adjective stem', form: '-잖아요', example: '비싸다 → 비싸잖아요' },
        { when: 'Something finished (past)', form: '-았/었잖아요', example: '말하다 → 말했잖아요' },
        { when: 'Noun ending in a consonant', form: '이잖아요', example: '휴일 → 휴일이잖아요' },
        { when: 'Noun ending in a vowel', form: '잖아요', example: '친구 → 친구잖아요' },
      ],
      examples: [
        { ko: '우산을 가져가세요. 밖에 비가 오잖아요.', en: 'Take an umbrella. It’s raining outside, you know.', highlight: '오잖아요' },
        { ko: '천천히 드세요. 아직 시간이 많잖아요.', en: 'Take your time eating. We still have plenty of time, you know.', highlight: '많잖아요' },
      ],
      notes: [
        'The stem never changes, because 잖 starts with a consonant: 멀다 → 멀잖아요, 맵다 → 맵잖아요.',
        'It is spelled 잖아요 but sounds like [자나요].',
        'Use it for something the listener knows. For new information, use -아요/어요 or give the reason with -(으)니까 (Chapter 22).',
        'Be careful with your boss or people you don’t know well. It can sound like “I told you so.”',
      ],
      textbookRef: { volume: 2, page: 28 },
    },
    {
      conceptId: 'grammar.a-eo-nota',
      pattern: '-아/어 놓다',
      meaningEn: 'do something and leave it that way',
      explanationEn: 'Attach -아/어 놓다 to a verb that takes an object. It says that you finished an action and the result is still there, often because you were getting ready for something.',
      rules: [
        { when: 'Last stem vowel is ㅏ or ㅗ', form: '-아 놓다', example: '닫다 → 닫아 놓다' },
        { when: 'Any other stem vowel', form: '-어 놓다', example: '만들다 → 만들어 놓다' },
        { when: '하다 verb', form: '-해 놓다', example: '정리하다 → 정리해 놓다' },
      ],
      examples: [
        { ko: '내일 여행을 가려고 짐을 싸 놓았어요.', en: 'I’ve packed my luggage for tomorrow’s trip.', highlight: '싸 놓았어요' },
        { ko: '회의 전에 에어컨을 켜 놓으세요.', en: 'Turn on the air conditioner before the meeting and leave it on.', highlight: '켜 놓으세요' },
      ],
      notes: [
        'By itself, 놓다 means “to place”: 책을 책상 위에 놓았어요. After -아/어 it adds the idea that the result stays.',
        'In conversation 놓아요 is often shortened to 놔요, and 놓았어요 to 놨어요: 사 놨어요.',
        'Stems change as they do before -아요/어요: 쓰다 → 써 놓다, 굽다 → 구워 놓다.',
        'Compare: 문을 열었어요 only says that you opened the door. 문을 열어 놓았어요 says you opened it and left it open.',
      ],
      textbookRef: { volume: 2, page: 31 },
    },
  ],
  culture: {
    conceptId: 'culture.shared-facilities',
    titleKo: '사내 공용 시설 사용 수칙',
    titleEn: 'Rules for Using Shared Company Facilities',
    paragraphs: [
      'Many Korean companies have places that everyone shares, such as a lounge (휴게실), a cafeteria (구내식당), and sometimes a gym. The basic rule is simple: leave the place as you would like to find it.',
      'In the lounge, don’t take a whole sofa for yourself or put your feet on the table. Use earphones when you watch something on your phone. Eat food with a strong smell in the cafeteria instead. When you are the last to leave, turn off the lights and the heating or air conditioning.',
      'In a dormitory, you share the laundry room, showers, and kitchen with your coworkers. Clean up right after you use them, keep your music and TV low at night, and avoid using the washing machine or shower very late.',
      'People from many countries may live in the same building, with different food, holidays, and habits. If something bothers you, talk about it politely, or ask the caretaker (관리인) for help.',
    ],
    textbookRef: { volume: 2, page: 33 },
  },
}
