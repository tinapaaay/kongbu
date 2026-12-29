import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter53Lesson: Lesson = {
  chapterId: 'ch53',
  objectives: [
    { ko: '경고 표지와 금지 표지의 뜻을 말해요.', en: 'Say what warning and prohibition signs mean.' },
    { ko: '제가 한 일 다음에 생긴 일을 말해요.', en: 'Say what happened after something you did.' },
    { ko: '지금 어떤 상태인지 말해요.', en: 'Describe the state that something is in now.' },
  ],
  vocabulary: [
    {
      titleKo: '경고 표지', titleEn: 'Warning signs',
      conceptId: 'vocabulary.warning-signs', textbookRef: { volume: 2, page: 237 },
      items: [
        { ko: '일반 경고표지', en: 'general warning sign' },
        { ko: '경고: 방사능 물질 또는 이온화 방사선', en: 'warning: radioactive materials or ionizing radiation' },
        { ko: '경고: 바닥면 장애물', en: 'warning: obstacle on floor' },
        { ko: '경고: 추락', en: 'warning: fall' },
        { ko: '경고: 전기', en: 'warning: electricity' },
        { ko: '경고: 미끄러운 표면', en: 'warning: slippery surface' },
        { ko: '경고: 생물학적 위해', en: 'warning: biological hazard' },
        { ko: '경고: 지게차와 산업용 운반기계', en: 'warning: forklift trucks and other industrial vehicles' },
        { ko: '경고: 독성 물질', en: 'warning: toxic substances' },
        { ko: '경고: 뜨거운 표면', en: 'warning: hot surface' },
        { ko: '경고: 인화 물질', en: 'warning: flammable materials' },
        { ko: '경고: 낙하물', en: 'warning: falling objects' },
      ],
    },
    {
      titleKo: '위험과 주의', titleEn: 'Danger and care',
      conceptId: 'vocabulary.warning-signs', textbookRef: { volume: 2, page: 238 },
      items: [
        { ko: '미끄럽다', en: 'to be slippery' },
        { ko: '위험하다', en: 'to be dangerous' },
        { ko: '데다', en: 'to get burned' },
        { ko: '취급하다', en: 'to handle' },
        { ko: '알리다', en: 'to notify' },
        { ko: '상황', en: 'situation' },
        { ko: '그냥', en: 'just' },
      ],
    },
    {
      titleKo: '금지 표지: 행동', titleEn: 'Prohibition signs: actions',
      conceptId: 'vocabulary.prohibition-signs', textbookRef: { volume: 2, page: 240 },
      items: [
        { ko: '일반적인 금지표지', en: 'general prohibition sign' },
        { ko: '금연(담배를 피우지 마시오)', en: 'no smoking' },
        { ko: '착화 금지', en: 'no ignition' },
        { ko: '물로 불을 끄지 마시오', en: 'do not extinguish with water' },
        { ko: '손을 넣지 마시오(손 삽입 금지)', en: 'do not insert hand' },
        { ko: '스위치의 상태를 바꾸지 마시오', en: 'do not move the switch' },
        { ko: '만지지 마시오', en: 'do not touch' },
        { ko: '기대지 마시오', en: 'no leaning' },
      ],
    },
    {
      titleKo: '금지 표지: 복장과 출입', titleEn: 'Prohibition signs: clothes and access',
      conceptId: 'vocabulary.prohibition-signs', textbookRef: { volume: 2, page: 240 },
      items: [
        { ko: '통행 금지(통행하지 마시오)', en: 'no thoroughfare' },
        { ko: '지게차, 산업용 차량 접근 금지', en: 'forklift truck and other industrial vehicle access prohibited' },
        { ko: '이 승강기를 승객용으로 사용하지 마시오', en: 'do not use this lift for people' },
        { ko: '장갑을 착용하지 마시오', en: 'do not wear gloves' },
        { ko: '야외용 신발 금지', en: 'outdoor footwear prohibited' },
        { ko: '휴대용 그라인더에 사용하지 마시오', en: 'do not use with hand-held grinding machine' },
        { ko: '통로', en: 'passage' },
        { ko: '지나가다', en: 'to pass through' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.atdeoni',
      pattern: '-았더니/었더니',
      meaningEn: 'I did …, and then …',
      explanationEn: 'Use -았더니/었더니 when you did something and then noticed or got a result: “I drank coffee, and now I can’t sleep”.',
      rules: [
        { when: 'ㅏ or ㅗ in the last syllable', form: '-았더니', example: '자다 → 잤더니' },
        { when: 'Other vowels', form: '-었더니', example: '마시다 → 마셨더니' },
        { when: '하다', form: '했더니', example: '운동하다 → 운동했더니' },
      ],
      examples: [
        { ko: '어제 많이 걸었더니 다리가 아파요.', en: 'I walked a lot yesterday, and now my legs hurt.', highlight: '걸었더니' },
        { ko: '집에 전화했더니 아무도 안 받았어요.', en: 'I called home, but nobody answered.', highlight: '전화했더니' },
      ],
      notes: [
        'The first part is usually something that you (the speaker) did. The second part is what happened or what you found out.',
        'Don’t end with an order, a suggestion, or your own plan.',
        '-아서/어서 only gives a reason. -았더니/었더니 also tells what you discovered: 가게에 갔더니 문을 닫았어요.',
      ],
      textbookRef: { volume: 2, page: 238 },
    },
    {
      conceptId: 'grammar.a-eo-itda',
      pattern: '-아/어 있다',
      meaningEn: 'be …ed, be in a state',
      explanationEn: 'Use -아/어 있다 to say that something happened and the result is still there: a door was opened, and it is open now.',
      rules: [
        { when: 'ㅏ or ㅗ in the last syllable', form: '-아 있다', example: '앉다 → 앉아 있다' },
        { when: 'Other vowels', form: '-어 있다', example: '열리다 → 열려 있다' },
        { when: '하다', form: '해 있다', example: '입원하다 → 입원해 있다' },
      ],
      examples: [
        { ko: '벽에 사진이 걸려 있어요.', en: 'There’s a picture hanging on the wall.', highlight: '걸려 있어요' },
        { ko: '할머니가 의자에 앉아 있어요.', en: 'My grandmother is sitting on the chair.', highlight: '앉아 있어요' },
      ],
      notes: [
        'Use it only with verbs that have no object: 열리다 (to be opened), 닫히다, 켜지다, 꺼지다, 붙다, 떨어지다, 앉다, 서다, 눕다.',
        'Compare 앉고 있어요 (is in the middle of sitting down) and 앉아 있어요 (is seated).',
        'For clothes, use -고 있다: 모자를 쓰고 있어요.',
        'For respect, say 계시다: 앉아 계세요.',
      ],
      textbookRef: { volume: 2, page: 241 },
    },
  ],
  culture: {
    conceptId: 'culture.more-prohibition-signs',
    titleKo: '금지 표지 2',
    titleEn: 'More Prohibition Signs',
    paragraphs: [
      'Signs like these are used around the world, so the pictures look the same in many countries. A red circle with a line means “don’t”. A yellow triangle means “be careful”.',
      'You will see many of them outside work too: no photos (사진 촬영 금지), no swimming (수영 금지), no food or drinks (식음료 금지), no dogs (애견 금지), and no running (달리기 금지).',
      'Signs often use formal words: 금지 means “not allowed”, and -지 마시오 is a formal way to say -지 마세요.',
      'If you don’t understand a sign at work, ask before you go in: 이 표지는 무슨 뜻이에요?',
    ],
    textbookRef: { volume: 2, page: 243 },
  },
}
