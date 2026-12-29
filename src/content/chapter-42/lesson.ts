import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter42Lesson: Lesson = {
  chapterId: 'ch42',
  objectives: [
    { ko: '가구를 만들 때 쓰는 공구와 단위를 알아요.', en: 'Know the tools and units used for making furniture.' },
    { ko: '걱정돼서 미리 하는 일을 말해요.', en: 'Talk about what you do because you are worried something might happen.' },
    { ko: '다른 사람의 질문을 전해요.', en: 'Pass on someone else’s question.' },
  ],
  vocabulary: [
    {
      titleKo: '재료와 크기', titleEn: 'Materials and sizes',
      conceptId: 'vocabulary.furniture-preparation', textbookRef: { volume: 2, page: 127 },
      items: [
        { ko: '원목/목재', en: 'hardwood' },
        { ko: '길이', en: 'length' },
        { ko: '폭', en: 'width' },
        { ko: '두께', en: 'thickness' },
        { ko: '센티미터', en: 'centimeters' },
        { ko: '밀리미터', en: 'millimeters' },
        { ko: '인치', en: 'inch' },
        { ko: '-짜리', en: 'worth (money, time, etc)' },
        { ko: '메모하다', en: 'to take notes' },
      ],
    },
    {
      titleKo: '목공 도구', titleEn: 'Woodworking tools',
      conceptId: 'vocabulary.furniture-preparation', textbookRef: { volume: 2, page: 127 },
      items: [
        { ko: '테이블톱과 날물', en: 'table saw and saw blade' },
        { ko: '그라인더', en: 'grinder' },
        { ko: '대패', en: 'plane' },
        { ko: '끌', en: 'chisel' },
        { ko: '클램프', en: 'clamp' },
      ],
    },
    {
      titleKo: '연마하기', titleEn: 'Sanding',
      conceptId: 'vocabulary.sanding-painting', textbookRef: { volume: 2, page: 130 },
      items: [
        { ko: '사포', en: 'sandpaper' },
        { ko: '샌딩을 하다/사포질을 하다', en: 'to sand' },
        { ko: '분무기', en: 'sprayer' },
        { ko: '물을 뿌리다', en: 'to sprinkle water' },
        { ko: '홈', en: 'groove' },
        { ko: '홈을 메우다', en: 'to fill up grooves' },
        { ko: '퍼티', en: 'putty' },
        { ko: '퍼티헤라', en: 'puttyhera' },
      ],
    },
    {
      titleKo: '칠하고 말리기', titleEn: 'Painting and drying',
      conceptId: 'vocabulary.sanding-painting', textbookRef: { volume: 2, page: 130 },
      items: [
        { ko: '도색', en: 'painting' },
        { ko: '페인트', en: 'paint' },
        { ko: '페인트를 섞다/혼합하다', en: 'to mix paint' },
        { ko: '페인트를 칠하다', en: 'to paint' },
        { ko: '붓', en: 'brush' },
        { ko: '롤러', en: 'roller' },
        { ko: '젯소', en: 'gesso' },
        { ko: '초벌재를 칠하다/바르다', en: 'to apply a base coat' },
        { ko: '바니시', en: 'varnish' },
        { ko: '마감재를 칠하다/바르다', en: 'to apply a finish (coating)' },
        { ko: '스프레이 건', en: 'spray gun' },
        { ko: '스프레이를 뿌리다', en: 'to spray' },
        { ko: '열풍기', en: 'hot air fan' },
        { ko: '말리다/건조시키다', en: 'to dry' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eulkka-bwa',
      pattern: '-(으)ㄹ까 봐',
      meaningEn: 'in case …, for fear that …',
      explanationEn: 'Use -(으)ㄹ까 봐 when you are worried that something might happen, so you do something about it: “I took an umbrella in case it rained”. The first part is the worry, and the second part is what you did.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을까 봐', example: '늦다 → 늦을까 봐' },
        { when: 'Stem ending in a vowel', form: '-ㄹ까 봐', example: '자다 → 잘까 봐' },
        { when: 'Stem ending in ㄹ', form: '-까 봐', example: '울다 → 울까 봐' },
      ],
      examples: [
        { ko: '비가 올까 봐 우산을 가져왔어요.', en: 'I brought an umbrella in case it rains.', highlight: '올까 봐' },
        { ko: '아기가 깰까 봐 조용히 말했어요.', en: 'I spoke quietly so I wouldn’t wake the baby.', highlight: '깰까 봐' },
      ],
      notes: [
        'The first part is something you don’t want. Don’t use it for good things: not 합격할까 봐 기뻐요.',
        'Don’t end the sentence with an order or suggestion. Say 비가 올 수도 있으니까 우산을 가져가세요.',
        '-(으)ㄹ까 봐 걱정이에요 or 걱정돼요 means “I’m worried that …”.',
        'For something already finished, use -았/었을까 봐: 문을 안 닫았을까 봐 다시 갔어요.',
      ],
      textbookRef: { volume: 2, page: 128 },
    },
    {
      conceptId: 'grammar.neunyago-hada',
      pattern: '-느냐고/(으)냐고 하다',
      meaningEn: '… asks if/what/when …',
      explanationEn: 'Use this to pass on a question that someone asked. The verb at the end can be 하다, 묻다, or 물어보다. When people speak, they often say just -냐고.',
      rules: [
        { when: 'Verb stem, or 있다/없다', form: '-느냐고 하다', example: '가다 → 가느냐고 하다' },
        { when: 'Adjective stem ending in a consonant', form: '-으냐고 하다', example: '좋다 → 좋으냐고 하다' },
        { when: 'Adjective stem ending in a vowel or ㄹ (ㄹ drops)', form: '-냐고 하다', example: '바쁘다 → 바쁘냐고 하다' },
        { when: 'Something finished (past)', form: '-았/었느냐고 하다', example: '먹다 → 먹었느냐고 하다' },
        { when: 'Noun', form: '(이)냐고 하다', example: '학생 → 학생이냐고 하다' },
      ],
      examples: [
        { ko: '친구가 어디에 사느냐고 물었어요.', en: 'My friend asked where I live.', highlight: '사느냐고' },
        { ko: '엄마가 요즘 바쁘냐고 하셨어요.', en: 'Mom asked if I’m busy these days.', highlight: '바쁘냐고' },
      ],
      notes: [
        'ㄹ drops in verbs, too: 살다 → 사느냐고, 만들다 → 만드느냐고.',
        'You now know four ways to pass on what was said: a fact (-다고), a question (-느냐고), an order (-(으)라고), and a suggestion (-자고).',
        'With people you respect, say 하셨어요 or 물어보셨어요: 사장님이 언제 끝나느냐고 하셨어요.',
      ],
      textbookRef: { volume: 2, page: 131 },
    },
  ],
  culture: {
    conceptId: 'culture.built-in-furniture',
    titleKo: '빌트인 가구',
    titleEn: 'Built-in Furniture',
    paragraphs: [
      'Built-in furniture (빌트인 가구, or 붙박이 가구) is made to fit one place exactly and is fixed to the wall or floor. Closets, storage cabinets, and bookshelves are common examples.',
      'It uses space well and doesn’t move or fall over easily, so many new apartments in Korea have it.',
      'It also has weak points. It costs a lot to put in and take out, and you can’t easily change it or take it with you when you move.',
      'Appliances such as air conditioners, ovens, and dishwashers can also be built in. When you rent a home, ask which things stay there: 이 냉장고는 원래 있는 거예요?',
    ],
    textbookRef: { volume: 2, page: 133 },
  },
}
