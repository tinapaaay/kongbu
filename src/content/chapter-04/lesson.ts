import type { Lesson } from '../schemas'

/** Draft. Word-list pairs match Book 1 pp.81/84 exactly; all teaching prose and examples are original. */
export const chapter4Lesson: Lesson = {
  chapterId: 'ch4',
  objectives: [
    { ko: '지금 뭐 해요?', en: 'Ask and say what someone is doing now.' },
    { ko: '-아요/어요', en: 'Turn a dictionary verb into its everyday polite form.' },
    { ko: '을/를', en: 'Say what you eat, drink, watch or read.' },
  ],
  vocabulary: [
    {
      titleKo: '일상 관련 동작 동사', titleEn: 'Everyday verbs',
      conceptId: 'vocabulary.everyday-verbs', textbookRef: { volume: 1, page: 81 },
      items: [
        { ko: '일하다', en: 'to work' },
        { ko: '공부하다', en: 'to study' },
        { ko: '운동하다', en: 'to exercise' },
        { ko: '전화하다', en: 'to call' },
        { ko: '요리하다', en: 'to cook' },
        { ko: '쇼핑하다', en: 'to shop' },
        { ko: '쉬다', en: 'to take a break' },
        { ko: '자다', en: 'to sleep' },
        { ko: '가다', en: 'to go' },
        { ko: '오다', en: 'to come' },
        { ko: '하다', en: 'to do' },
      ],
    },
    {
      titleKo: '음식과 음료', titleEn: 'Food and drink',
      conceptId: 'vocabulary.food-and-drink', textbookRef: { volume: 1, page: 84 },
      items: [
        { ko: '밥', en: 'rice' },
        { ko: '빵', en: 'bread' },
        { ko: '물', en: 'water' },
        { ko: '주스', en: 'juice' },
        { ko: '사과', en: 'apple' },
        { ko: '과자', en: 'snack' },
        { ko: '우유', en: 'milk' },
        { ko: '커피', en: 'coffee' },
        { ko: '먹다', en: 'to eat' },
        { ko: '마시다', en: 'to drink' },
      ],
    },
    {
      titleKo: '보다·읽다, 지금·오늘', titleEn: 'Watching, reading, now and today',
      conceptId: 'vocabulary.watching-reading', textbookRef: { volume: 1, page: 84 },
      items: [
        { ko: '텔레비전', en: 'television' },
        { ko: '영화', en: 'movie' },
        { ko: '책', en: 'book' },
        { ko: '신문', en: 'newspaper' },
        { ko: '보다', en: 'to watch' },
        { ko: '읽다', en: 'to read' },
        { ko: '지금', en: 'now' },
        { ko: '오늘', en: 'today' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.a-eoyo-polite', pattern: '-아요/어요', meaningEn: 'the everyday polite ending: does, is doing, do …?',
      explanationEn: 'Dictionary forms end in 다. To speak politely in daily life, drop 다 and look at the last vowel left. After ㅏ or ㅗ, add 아요. After any other vowel, add 어요. Every verb ending in 하다 becomes 해요. The same form makes a statement or, with a rising voice, a question.',
      rules: [
        { when: 'Last vowel is ㅏ or ㅗ', form: 'stem + 아요', example: '가다 → 가요 / 오다 → 와요' },
        { when: 'Any other last vowel', form: 'stem + 어요', example: '먹다 → 먹어요 / 마시다 → 마셔요' },
        { when: 'Verb ends in 하다', form: '하다 → 해요', example: '요리하다 → 요리해요' },
      ],
      examples: [
        { ko: '저는 오늘 쇼핑해요.', en: 'I’m going shopping today.', highlight: '쇼핑해요' },
        { ko: '선생님은 지금 쉬어요.', en: 'The teacher is taking a break now.', highlight: '쉬어요' },
        { ko: '지금 전화해요?', en: 'Are you on the phone right now?', highlight: '전화해요' },
      ],
      notes: [
        'One form, three times: 공부해요 can mean “I study”, “I am studying” or, as a question, “do you study?” Words like 지금 (now) and 오늘 (today) make the time clear.',
        'The p.84 side note: when the stem ends in a vowel, the two vowels often merge into one. ㅏ+아 stays ㅏ (가요), ㅗ+아 becomes ㅘ (봐요), ㅜ+어 becomes ㅝ, and ㅣ+어 becomes ㅕ (마셔요).',
        'If the stem ends in a consonant, nothing merges: 먹어요, 읽어요. Write it as it is spelled, not as it sounds (머거요 is a spelling mistake).',
        'Never add 요 straight to the dictionary form: 가다요 is not Korean.',
        'The p.81 side note: 가다 and 오다 go with a place + 에 (Chapter 3): 집에 가요. 회사에 와요.',
        'The p.83 side note: 뭐 asks “what”. 지금 뭐 해요? is the everyday way to ask what someone is doing.',
      ],
      textbookRef: { volume: 1, page: 82 },
    },
    {
      conceptId: 'grammar.eul-reul', pattern: '을/를', meaningEn: 'marks the object: the thing you eat, drink, watch, read …',
      explanationEn: 'The object is the thing an action is done to. Mark it with 을 after a final consonant or 를 after a vowel, then put the verb at the end of the sentence.',
      rules: [
        { when: 'Noun ends in a consonant', form: 'noun + 을', example: '책 → 책을 읽어요' },
        { when: 'Noun ends in a vowel', form: 'noun + 를', example: '커피 → 커피를 마셔요' },
        { when: 'Action noun + 하다', form: 'noun + 을/를 해요', example: '쇼핑해요 → 쇼핑을 해요' },
      ],
      examples: [
        { ko: '저는 지금 신문을 읽어요.', en: 'I’m reading the newspaper now.', highlight: '신문을' },
        { ko: '선생님은 우유를 마셔요.', en: 'The teacher drinks milk.', highlight: '우유를' },
        { ko: '오늘 텔레비전을 봐요?', en: 'Are you watching TV today?', highlight: '텔레비전을' },
      ],
      notes: [
        'Three markers, three jobs. 은/는 marks the topic (who you’re talking about), 이/가 the subject, and 을/를 the object. In 저는 밥을 먹어요, 저 is the topic and 밥 is what gets eaten.',
        'The p.85 side note: an action noun + 하다 can be split with 을/를 without changing the meaning. 공부해요 and 공부를 해요 both mean “I study”.',
        'Choose by the last letter of the noun, not of the verb: 물을 마셔요 (물 ends in ㄹ), 주스를 마셔요 (주스 ends in a vowel).',
        'Not every verb takes an object. 쉬다, 자다, 가다 and 오다 do not use 을/를 in this chapter.',
      ],
      textbookRef: { volume: 1, page: 85 },
    },
  ],
  culture: {
    conceptId: 'culture.floor-sitting', titleKo: '한국의 좌식 문화', titleEn: 'Life on the floor',
    paragraphs: [
      'In many Korean homes, people eat, chat and relax sitting on the floor rather than on chairs. Families may gather around a low table on a cushion, and some people still sleep on thick bedding spread out on the floor at night.',
      'Because the floor is a place to sit and sometimes to sleep, Koreans take off their shoes at the entrance of a home. Shoes stay in the small, lower entrance area. You will also find restaurants where you take off your shoes and sit on cushions at low tables.',
      'The floor is warm thanks to ondol, Korea’s traditional underfloor heating. Long ago, smoke from a kitchen fire ran under stone floors. Today most apartments circulate hot water through pipes under the floor instead, so even in winter the floor is the warmest place in the room.',
      'Many younger Koreans sit on chairs and sofas at work and in cafés, but at home they still often sit or lie on the warm floor to watch TV or rest. If a coworker invites you home, expect to take your shoes off and sit on the floor.',
    ],
    textbookRef: { volume: 1, page: 87 },
  },
}
