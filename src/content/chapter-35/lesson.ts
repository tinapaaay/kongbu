import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter35Lesson: Lesson = {
  chapterId: 'ch35',
  objectives: [
    { ko: '작업장의 상태를 말해요.', en: 'Describe the condition of the workplace.' },
    { ko: '같이 일하자고 제안해요.', en: 'Suggest doing some work together.' },
    { ko: '창고를 관리하는 방법을 말해요.', en: 'Talk about how to look after a warehouse.' },
  ],
  vocabulary: [
    {
      titleKo: '작업장의 상태', titleEn: 'Condition of the workplace',
      conceptId: 'vocabulary.workplace-upkeep', textbookRef: { volume: 2, page: 57 },
      items: [
        { ko: '작업장', en: 'workplace' },
        { ko: '깨끗하다', en: 'to be clean' },
        { ko: '쾌적하다', en: 'to be pleasant' },
        { ko: '더럽다', en: 'to be dirty' },
        { ko: '엉망이다', en: 'to be a mess' },
        { ko: '냄새가 심하다', en: 'to smell bad' },
        { ko: '소음이 심하다', en: 'to be noisy' },
      ],
    },
    {
      titleKo: '청소와 정리', titleEn: 'Cleaning and tidying',
      conceptId: 'vocabulary.workplace-upkeep', textbookRef: { volume: 2, page: 57 },
      items: [
        { ko: '정리하다', en: 'to arrange/organize' },
        { ko: '치우다', en: 'to clear up' },
        { ko: '쓸다', en: 'to sweep' },
        { ko: '닦다', en: 'to wipe/mop' },
        { ko: '환기하다', en: 'to ventilate' },
        { ko: '버리다', en: 'to throw away' },
        { ko: '열다', en: 'to open' },
        { ko: '작업대', en: 'workbench' },
        { ko: '도구', en: 'tool' },
        { ko: '먼저', en: 'first' },
      ],
    },
    {
      titleKo: '창고의 종류', titleEn: 'Kinds of warehouses',
      conceptId: 'vocabulary.warehouse-management', textbookRef: { volume: 2, page: 60 },
      items: [
        { ko: '창고', en: 'warehouse' },
        { ko: '물류 창고', en: 'logistics warehouse' },
        { ko: '냉장 창고', en: 'refrigerated warehouse' },
        { ko: '냉동 창고', en: 'freezer warehouse' },
        { ko: '컨테이너', en: 'container' },
      ],
    },
    {
      titleKo: '창고 관리', titleEn: 'Looking after a warehouse',
      conceptId: 'vocabulary.warehouse-management', textbookRef: { volume: 2, page: 60 },
      items: [
        { ko: '자재', en: 'materials' },
        { ko: '관리하다', en: 'to manage' },
        { ko: '재고를 파악하다', en: 'to check inventory' },
        { ko: '보관하다/저장하다', en: 'to store' },
        { ko: '온도를 유지하다', en: 'to maintain the temperature' },
        { ko: '적정 온도', en: 'proper temperature' },
        { ko: '덮개를 덮다', en: 'to cover' },
        { ko: '두다', en: 'to place' },
        { ko: '옮기다', en: 'to move' },
        { ko: '담당자', en: 'person in charge' },
        { ko: '중요하다', en: 'to be important' },
        { ko: '특히', en: 'especially' },
        { ko: '곧', en: 'soon' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eupsida',
      pattern: '-(으)ㅂ시다',
      meaningEn: 'let’s … (formal)',
      explanationEn: 'Use -(으)ㅂ시다 to suggest doing something together. It is formal, so you hear it in meetings and when someone leads a group at work.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-읍시다', example: '앉다 → 앉읍시다' },
        { when: 'Stem ending in a vowel', form: '-ㅂ시다', example: '쉬다 → 쉽시다' },
        { when: 'Stem ending in ㄹ (ㄹ drops)', form: '-ㅂ시다', example: '놀다 → 놉시다' },
        { when: '하다 verb', form: '합시다', example: '시작하다 → 시작합시다' },
      ],
      examples: [
        { ko: '다 왔으니까 회의를 시작합시다.', en: 'Everyone is here, so let’s start the meeting.', highlight: '시작합시다' },
        { ko: '점심시간이에요. 손을 씻읍시다.', en: 'It’s lunchtime. Let’s wash our hands.', highlight: '씻읍시다' },
      ],
      notes: [
        'Don’t say it to your boss or someone older than you, even though it is formal. Ask instead: 반장님, 같이 가실래요? or 같이 가시겠어요?',
        'It also answers -(으)ㄹ까요? questions: 이제 쉴까요? 네, 쉽시다.',
        'Stems change as they do before other -(으) endings: 듣다 → 들읍시다, 돕다 → 도웁시다.',
        'To suggest not doing something, use -지 맙시다: 늦지 맙시다.',
      ],
      textbookRef: { volume: 2, page: 58 },
    },
    {
      conceptId: 'grammar.eul-modifier',
      pattern: '-(으)ㄹ',
      meaningEn: '(something) to …, that will …',
      explanationEn: 'Put -(으)ㄹ on a verb to describe the noun after it when the action hasn’t happened yet. English uses “to”, “that will”, or “going to”: 마실 물 is “water to drink”.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을', example: '읽다 → 읽을 책' },
        { when: 'Stem ending in a vowel', form: '-ㄹ', example: '마시다 → 마실 물' },
        { when: 'Stem ending in ㄹ (no extra ㄹ)', form: '-ㄹ', example: '만들다 → 만들 음식' },
      ],
      examples: [
        { ko: '내일 입을 옷을 준비했어요.', en: 'I got ready the clothes that I will wear tomorrow.', highlight: '입을' },
        { ko: '냉장고에 먹을 것이 없어요.', en: 'There is nothing to eat in the refrigerator.', highlight: '먹을' },
      ],
      notes: [
        'Choose the ending by time: 어제 먹은 빵 is bread I ate, 지금 먹는 빵 is bread I’m eating, and 내일 먹을 빵 is bread I will eat.',
        'ㅂ and ㄷ change before 을: 굽다 → 구울 고기, 듣다 → 들을 노래.',
        'You already know phrases built with this form: -(으)ㄹ 때, -(으)ㄹ 수 있다, and -(으)ㄹ 거예요.',
        'The sound after -(으)ㄹ often becomes tense: 할 것 sounds like [할 껃].',
      ],
      textbookRef: { volume: 2, page: 61 },
    },
  ],
  culture: {
    conceptId: 'culture.industry-structure',
    titleKo: '한국의 산업 구조',
    titleEn: 'Korea’s Industry Structure',
    paragraphs: [
      'In the past, many people in Korea worked in farming and in light industry, such as making clothes. Today, manufacturing and services make up much more of the economy.',
      'Korea is known around the world for electronics, cars, ships, and chemicals. Large companies such as Samsung, Hyundai, and LG are well known, but many smaller factories make the parts they need. Many foreign workers work in small and medium-sized companies.',
      'Farming, fishing, and forestry are now a small part of the economy, but they are still important because they produce food and materials that people need every day.',
      'Services such as finance, education, healthcare, and tourism have grown, and Korean music, dramas, and films are popular in many countries. Companies are also investing in newer fields such as artificial intelligence and robots.',
    ],
    textbookRef: { volume: 2, page: 63 },
  },
}
