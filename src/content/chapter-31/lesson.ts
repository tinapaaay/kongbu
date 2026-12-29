import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter31Lesson: Lesson = {
  chapterId: 'ch31',
  objectives: [
    { ko: '일할 때 입는 옷에 대해 이야기해요.', en: 'Talk about the clothes you wear for work.' },
    { ko: '사람이나 물건이 어때 보이는지 말해요.', en: 'Say how a person or thing looks to you.' },
    { ko: '직장에서 좋은 태도와 나쁜 태도를 말해요.', en: 'Talk about good and bad attitudes at work.' },
  ],
  vocabulary: [
    {
      titleKo: '옷의 종류', titleEn: 'Kinds of clothes',
      conceptId: 'vocabulary.work-attire', textbookRef: { volume: 2, page: 17 },
      items: [
        { ko: '작업복', en: 'work clothes' },
        { ko: '유니폼', en: 'uniform' },
        { ko: '정장', en: 'formal wear' },
        { ko: '양복', en: 'business suit' },
      ],
    },
    {
      titleKo: '옷을 입고 벗을 때', titleEn: 'Putting on and taking off',
      conceptId: 'vocabulary.work-attire', textbookRef: { volume: 2, page: 17 },
      items: [
        { ko: '갈아입다', en: 'to change one’s clothes' },
        { ko: '벗다', en: 'to take off' },
        { ko: '단추를 잠그다', en: 'to button up' },
        { ko: '단추를 풀다', en: 'to unbutton' },
        { ko: '지퍼를 올리다', en: 'to zip up' },
        { ko: '지퍼를 내리다', en: 'to unzip' },
        { ko: '넥타이를 매다', en: 'to tie a tie' },
        { ko: '넥타이를 풀다', en: 'to untie a tie' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.work-attire', textbookRef: { volume: 2, page: 17 },
      items: [
        { ko: '단정하다', en: 'to be neat' },
        { ko: '새', en: 'new' },
        { ko: '예전', en: 'old' },
        { ko: '그렇다', en: 'to be like that' },
        { ko: '작업하다', en: 'to work' },
        { ko: '안전하다', en: 'to be safe' },
        { ko: '익숙해지다', en: 'to become accustomed to' },
      ],
    },
    {
      titleKo: '좋은 태도', titleEn: 'Good attitudes',
      conceptId: 'vocabulary.work-attitude', textbookRef: { volume: 2, page: 20 },
      items: [
        { ko: '예의가 있다', en: 'to be polite' },
        { ko: '존댓말을 하다', en: 'to speak in honorifics' },
        { ko: '칭찬하다', en: 'to compliment' },
        { ko: '존중하다', en: 'to respect' },
        { ko: '배려하다', en: 'to act considerately' },
        { ko: '성실하다', en: 'to be diligent' },
        { ko: '긍정적이다', en: 'to be positive' },
      ],
    },
    {
      titleKo: '나쁜 태도', titleEn: 'Bad attitudes',
      conceptId: 'vocabulary.work-attitude', textbookRef: { volume: 2, page: 20 },
      items: [
        { ko: '예의가 없다', en: 'to be rude' },
        { ko: '반말을 하다', en: 'to speak in non-honorifics' },
        { ko: '부정적이다', en: 'to be negative' },
        { ko: '함부로 하다', en: 'to act carelessly' },
        { ko: '피해를 주다', en: 'to cause harm' },
        { ko: '무시하다', en: 'to ignore' },
        { ko: '불쾌하다', en: 'to be displeased' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.work-attitude', textbookRef: { volume: 2, page: 20 },
      items: [
        { ko: '서로', en: 'each other' },
        { ko: '의견', en: 'opinion' },
        { ko: '사용하다', en: 'to use' },
        { ko: '공장', en: 'factory' },
        { ko: '공장장', en: 'factory manager' },
        { ko: '다행', en: 'fortunate thing' },
        { ko: '참', en: 'really' },
        { ko: '항상', en: 'always' },
        { ko: '앞으로', en: 'in the future' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.a-eo-boida',
      pattern: '-아/어 보이다',
      meaningEn: 'to look, to seem',
      explanationEn: 'Attach -아/어 보이다 to an adjective to say how someone or something looks to you. You are judging from what you see. Make the -아요/어요 form, take away 요, and add 보여요.',
      rules: [
        { when: 'Last stem vowel is ㅏ or ㅗ', form: '-아 보이다', example: '작다 → 작아 보이다' },
        { when: 'Any other stem vowel', form: '-어 보이다', example: '길다 → 길어 보이다' },
        { when: '하다 adjective', form: '-해 보이다', example: '깨끗하다 → 깨끗해 보이다' },
      ],
      examples: [
        { ko: '이 가방은 비싸 보여요.', en: 'This bag looks expensive.', highlight: '비싸 보여요' },
        { ko: '동생이 오늘 슬퍼 보여요.', en: 'My younger sibling looks sad today.', highlight: '슬퍼 보여요' },
      ],
      notes: [
        'Stems change as they do before -아요/어요: 춥다 → 추워 보여요, 바쁘다 → 바빠 보여요.',
        'Don’t mix it up with -아/어 보다 (Chapter 19), which means “try doing”: 입어 보세요 is “try it on,” and 좋아 보여요 is “it looks good.”',
        '-는/(으)ㄴ 것 같다 (Chapter 30) can be any guess. -아/어 보이다 is about how something looks.',
        'For the past, change 보이다: 어제는 피곤해 보였어요.',
      ],
      textbookRef: { volume: 2, page: 18 },
    },
    {
      conceptId: 'grammar.ge-adverb',
      pattern: '-게',
      meaningEn: 'in a … way, -ly',
      explanationEn: 'Attach -게 to an adjective to say how an action is done. It goes before the verb, like “-ly” in English: 크다 is “to be big,” and 크게 말하다 is “to speak loudly.”',
      rules: [
        { when: 'Any adjective stem, with or without a final consonant', form: '-게', example: '쉽다 → 쉽게, 크다 → 크게' },
      ],
      examples: [
        { ko: '파를 작게 썰어 주세요.', en: 'Please chop the green onion into small pieces.', highlight: '작게' },
        { ko: '직원이 친절하게 설명해 줬어요.', en: 'The staff member explained it kindly.', highlight: '친절하게' },
      ],
      notes: [
        'The stem never changes, because 게 starts with a consonant: 맵다 → 맵게, 길다 → 길게.',
        'Some adjectives have their own adverb, which is more common than the -게 form: 많다 → 많이, 빠르다 → 빨리.',
        'It is useful when you order or ask for something: 안 맵게 해 주세요 means “please make it not spicy.”',
      ],
      textbookRef: { volume: 2, page: 21 },
    },
  ],
  culture: {
    conceptId: 'culture.workplace-language',
    titleKo: '직장 내 언어 예절',
    titleEn: 'Language Etiquette in the Workplace',
    paragraphs: [
      'At a Korean workplace, people above you are called by their job title plus -님: 반장님 (group leader), 팀장님 (team leader), 부장님 (department head). If two people have the same title, put the family name first, as in 박 팀장님.',
      'For coworkers at your level or below, add 씨 to the full name or the given name: 박민호 씨 or 민호 씨. Don’t use 씨 for your boss, and don’t put it after a family name alone, because 박 씨 can sound rude.',
      'Someone who joined before you may be called 선배님. Close coworkers sometimes say 형 or 누나, but wait until you know each other well. If you are not sure, ask: 어떻게 부르면 돼요?',
      'Use 존댓말 with everyone at work, including people younger than you. Say 감사합니다, 죄송합니다, and 부탁드립니다 often. These short phrases show respect, even when your Korean is still simple.',
    ],
    textbookRef: { volume: 2, page: 23 },
  },
}
