import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter55Lesson: Lesson = {
  chapterId: 'ch55',
  objectives: [
    { ko: '보호구의 이름과 쓰는 때를 말해요.', en: 'Name protective gear and say when it is used.' },
    { ko: '듣거나 배운 것과 똑같이 하라고 말해요.', en: 'Tell someone to do it just as they heard or learned.' },
    { ko: '제가 할 일을 말하면서 부탁해요.', en: 'Say what you will do and ask for something in return.' },
  ],
  vocabulary: [
    {
      titleKo: '공통 안전 장비', titleEn: 'General safety equipment',
      conceptId: 'vocabulary.safety-equipment', textbookRef: { volume: 2, page: 257 },
      items: [
        { ko: '안전모', en: 'safety helmet' },
        { ko: '안전장갑', en: 'safety gloves' },
        { ko: '작업복', en: 'work clothes' },
        { ko: '안전화', en: 'safety shoes' },
        { ko: '안전대', en: 'safety harness' },
      ],
    },
    {
      titleKo: '특화 안전 장비', titleEn: 'Specialized safety equipment',
      conceptId: 'vocabulary.safety-equipment', textbookRef: { volume: 2, page: 257 },
      items: [
        { ko: '농약 방제복', en: 'pesticide protection suit' },
        { ko: '축산 작업복', en: 'livestock work clothes' },
        { ko: '안면 보호구', en: 'face protection equipment' },
        { ko: '용접면', en: 'welding face shield' },
        { ko: '보안경', en: 'safety goggles' },
        { ko: '방진 마스크', en: 'dust mask' },
        { ko: '방독 마스크', en: 'gas mask' },
        { ko: '송기 마스크', en: 'air supply mask' },
        { ko: '귀마개', en: 'earplugs' },
        { ko: '귀덮개', en: 'earmuffs' },
        { ko: '진행하다', en: 'to proceed' },
      ],
    },
    {
      titleKo: '몸을 보호하는 장비', titleEn: 'Gear that protects your body',
      conceptId: 'vocabulary.hygiene-equipment', textbookRef: { volume: 2, page: 260 },
      items: [
        { ko: '무릎보호대', en: 'knee pad' },
        { ko: '구명조끼', en: 'life jacket' },
        { ko: '오븐 장갑', en: 'oven mitts' },
        { ko: '절단방지 장갑', en: 'cut-resistant gloves' },
        { ko: '방수 앞치마', en: 'waterproof apron' },
        { ko: 'LED 램프', en: 'LED lamp' },
        { ko: '절연 안전모', en: 'insulating helmet' },
        { ko: '절연 장화', en: 'insulating boots' },
        { ko: '절연 장갑', en: 'insulating gloves' },
      ],
    },
    {
      titleKo: '방열 보호구', titleEn: 'Heat-resistant gear',
      conceptId: 'vocabulary.hygiene-equipment', textbookRef: { volume: 2, page: 260 },
      items: [
        { ko: '방열두건', en: 'heat-resistant hood' },
        { ko: '방열상의', en: 'heat-resistant jacket' },
        { ko: '방열하의', en: 'heat-resistant pants' },
        { ko: '방열장갑', en: 'heat-resistant gloves' },
        { ko: '방열장화', en: 'heat-resistant boots' },
        { ko: '열처리 작업', en: 'heat treatment' },
        { ko: '화상을 입다', en: 'to get burned' },
        { ko: '평소', en: 'usual' },
      ],
    },
    {
      titleKo: '위생 보호구', titleEn: 'Hygiene gear',
      conceptId: 'vocabulary.hygiene-equipment', textbookRef: { volume: 2, page: 260 },
      items: [
        { ko: '위생복', en: 'sanitary clothing' },
        { ko: '위생모', en: 'sanitary hat' },
        { ko: '위생마스크', en: 'sanitary mask' },
        { ko: '위생장갑', en: 'sanitary gloves' },
        { ko: '위생장화', en: 'sanitary boots' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-daero',
      pattern: '-는/(으)ㄴ 대로',
      meaningEn: 'as …, the way that …',
      explanationEn: 'Use 대로 to say that something is done or happens in exactly the same way: as I say, as you learned, as it is written.',
      rules: [
        { when: 'Verb, now or in general', form: '-는 대로', example: '하다 → 하는 대로' },
        { when: 'Verb, past: stem ending in a consonant', form: '-은 대로', example: '듣다 → 들은 대로' },
        { when: 'Verb, past: stem ending in a vowel or ㄹ (ㄹ drops)', form: '-ㄴ 대로', example: '보다 → 본 대로' },
        { when: 'Noun', form: '대로', example: '계획 → 계획대로' },
      ],
      examples: [
        { ko: '본 대로 말해 주세요.', en: 'Please say exactly what you saw.', highlight: '본 대로' },
        { ko: '계획대로 여행을 갔어요.', en: 'We went on the trip as planned.', highlight: '계획대로' },
      ],
      notes: [
        'Write a space after a verb form (본 대로), but not after a noun (계획대로).',
        '마음대로 하세요 means “do as you like”.',
        '-는 대로 can also mean “as soon as”: 도착하는 대로 전화할게요. (“I’ll call as soon as I arrive.”)',
      ],
      textbookRef: { volume: 2, page: 258 },
    },
    {
      conceptId: 'grammar.eul-tenikka',
      pattern: '-(으)ㄹ 테니까',
      meaningEn: 'I’ll …, so … / it’ll probably …, so …',
      explanationEn: 'Use -(으)ㄹ 테니까 before a request, advice, or suggestion. With “I”, it says what you will do. With others or things, it is your guess.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을 테니까', example: '먹다 → 먹을 테니까' },
        { when: 'Stem ending in a vowel or ㄹ (ㄹ stays, no 을)', form: '-ㄹ 테니까', example: '사다 → 살 테니까, 만들다 → 만들 테니까' },
      ],
      examples: [
        { ko: '제가 저녁을 살 테니까 같이 가요.', en: 'I’ll buy dinner, so let’s go together.', highlight: '살 테니까' },
        { ko: '길이 막힐 테니까 일찍 출발하세요.', en: 'The roads will probably be crowded, so leave early.', highlight: '막힐 테니까' },
      ],
      notes: [
        'Compare -(으)ㄹ 텐데 (Chapter 43): 비가 올 텐데 only worries. 비가 올 테니까 leads to advice: 우산을 가져가세요.',
        'For a guess about something finished, use -았/었을 테니까: 벌써 도착했을 테니까 전화해 보세요.',
        'Don’t use it for a simple reason in the past. Use -아서/어서 or -(으)니까.',
      ],
      textbookRef: { volume: 2, page: 261 },
    },
  ],
  culture: {
    conceptId: 'culture.mandatory-signs',
    titleKo: '지시 표지(강제행동 표지)',
    titleEn: 'Mandatory Action Signs',
    paragraphs: [
      'Round blue signs tell you what you must do, such as wear a helmet, wear goggles, wash your hands, or use the handrail.',
      'They often end in -(으)시오, a formal order used on signs: 안전모를 착용하시오. In speech, say 안전모를 쓰세요.',
      'You may see: 손을 씻으시오 (wash your hands), 손잡이를 사용하시오 (use the handrail), 마스크를 착용하시오 (wear a mask), and 이 통로를 이용하시오 (use this passage).',
      'Remember the colors: blue is “do this”, red is “don’t do this”, yellow is “be careful”, and green shows the way to safety.',
    ],
    textbookRef: { volume: 2, page: 263 },
  },
}
