import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter26Lesson: Lesson = {
  chapterId: 'ch26',
  objectives: [
    { ko: '한옥과 아파트에 대해 이야기해요.', en: 'Talk about traditional houses and apartments.' },
    { ko: '해도 되는지 묻고 대답해요.', en: 'Ask whether something is allowed, and answer.' },
    { ko: '한국과 고향의 음식 문화를 비교해요.', en: 'Compare food culture in Korea and your home country.' },
  ],
  vocabulary: [
    {
      titleKo: '한옥', titleEn: 'Traditional house',
      conceptId: 'vocabulary.hanok-and-apartment', textbookRef: { volume: 1, page: 301 },
      items: [
        { ko: '한옥', en: 'hanok (traditional Korean house)' },
        { ko: '지붕', en: 'roof' },
        { ko: '마당', en: 'yard' },
        { ko: '담', en: 'perimeter wall' },
        { ko: '대문', en: 'main gate' },
        { ko: '마루', en: 'maru (floor space for gathering)' },
        { ko: '방문', en: 'room door' },
        { ko: '온돌', en: 'ondol (Korean floor heating)' },
        { ko: '방바닥', en: 'floor' },
      ],
    },
    {
      titleKo: '아파트', titleEn: 'Apartment',
      conceptId: 'vocabulary.hanok-and-apartment', textbookRef: { volume: 1, page: 301 },
      items: [
        { ko: '아파트', en: 'apartment' },
        { ko: '거실', en: 'living room' },
        { ko: '베란다', en: 'veranda' },
        { ko: '현관', en: 'entrance' },
        { ko: '현관문', en: 'entrance door' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.hanok-and-apartment', textbookRef: { volume: 1, page: 301 },
      items: [
        { ko: '답답하다', en: 'to feel stifled' },
        { ko: '마음에 들다', en: 'to like (something)' },
        { ko: '난방', en: 'heating' },
        { ko: '둘러보다', en: 'to look around' },
      ],
    },
    {
      titleKo: '한식', titleEn: 'A Korean meal',
      conceptId: 'vocabulary.food-traditions', textbookRef: { volume: 1, page: 304 },
      items: [
        { ko: '한식', en: 'Korean food' },
        { ko: '밥', en: 'rice' },
        { ko: '국', en: 'soup' },
        { ko: '반찬', en: 'side dish' },
        { ko: '숟가락', en: 'spoon' },
        { ko: '젓가락', en: 'chopsticks' },
        { ko: '깍두기', en: 'cubed radish kimchi' },
        { ko: '김', en: 'seaweed' },
        { ko: '생선구이', en: 'grilled fish' },
      ],
    },
    {
      titleKo: '특별한 날과 음식', titleEn: 'Special days and their food',
      conceptId: 'vocabulary.food-traditions', textbookRef: { volume: 1, page: 304 },
      items: [
        { ko: '생일', en: 'birthday' },
        { ko: '미역국', en: 'seaweed soup' },
        { ko: '정월대보름', en: 'daeboreum (full moon day in January)' },
        { ko: '오곡밥', en: 'five-grain rice' },
        { ko: '동지', en: 'winter solstice' },
        { ko: '팥죽', en: 'red bean porridge' },
        { ko: '복날', en: 'the hottest days of summer' },
        { ko: '삼계탕', en: 'samgyetang' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.food-traditions', textbookRef: { volume: 1, page: 304 },
      items: [
        { ko: '예전', en: 'in the past' },
        { ko: '포크', en: 'fork' },
        { ko: '특별하다', en: 'to be special' },
        { ko: '날', en: 'day' },
        { ko: '생선회', en: 'raw fish' },
        { ko: '죽', en: 'porridge' },
        { ko: '대접하다', en: 'to serve' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.a-eo-do-doeda',
      pattern: '-아도/어도 되다',
      meaningEn: 'may, be allowed to; it is okay to',
      explanationEn: 'Use -아도/어도 돼요? to ask permission, and -아도/어도 돼요 to say that something is allowed or is okay. Make the same form you use for -아요/어요, take away 요, and add 도 되다.',
      rules: [
        { when: 'Last stem vowel is ㅏ or ㅗ', form: '-아도 되다', example: '받다 → 받아도 되다' },
        { when: 'Any other stem vowel', form: '-어도 되다', example: '입다 → 입어도 되다' },
        { when: '하다 verb or adjective', form: '-해도 되다', example: '전화하다 → 전화해도 되다' },
      ],
      examples: [
        { ko: '이 펜을 잠깐 빌려도 돼요?', en: 'May I borrow this pen for a moment?', highlight: '빌려도 돼요' },
        { ko: '일이 끝났으니까 집에 가도 돼요.', en: 'The work is finished, so you may go home.', highlight: '가도 돼요' },
      ],
      notes: [
        'To say yes, you can repeat the form (네, 가도 돼요) or use a polite request (네, 가세요).',
        'To say no, use -지 마세요: 아니요, 들어가지 마세요. You will also hear -(으)면 안 돼요, “you must not”: 들어가면 안 돼요.',
        'Stems change just as they do before -아요/어요: 쓰다 → 써도, 듣다 → 들어도, 돕다 → 도와도, 부르다 → 불러도.',
        'Compare: 가야 돼요 is “I have to go,” 가도 돼요 is “I may go,” and 가면 돼요 is “I just need to go.”',
      ],
      textbookRef: { volume: 1, page: 302 },
    },
    {
      conceptId: 'grammar.neunde-contrast',
      pattern: '-는데/(으)ㄴ데 (대조)',
      meaningEn: 'but, while, whereas',
      explanationEn: 'In Chapter 23, -는데/(으)ㄴ데 set the scene for what you wanted to say. It can also put two facts side by side to show how they differ. The forms are the same; only the meaning of the sentence changes.',
      rules: [
        { when: 'Action verb, or 있다/없다', form: '-는데', example: '읽다 → 읽는데' },
        { when: 'Adjective stem ends in a consonant other than ㄹ', form: '-은데', example: '높다 → 높은데' },
        { when: 'Adjective stem ends in a vowel', form: '-ㄴ데', example: '크다 → 큰데' },
        { when: 'Adjective stem ends in ㄹ', form: '-ㄴ데 (drop ㄹ)', example: '길다 → 긴데' },
      ],
      examples: [
        { ko: '언니는 키가 큰데 저는 키가 작아요.', en: 'My older sister is tall, but I am short.', highlight: '큰데' },
        { ko: '저는 버스를 타는데 친구는 지하철을 타요.', en: 'I take the bus, while my friend takes the subway.', highlight: '타는데' },
      ],
      notes: [
        '은/는 often marks the two things you compare: 언니는 …, 저는 ….',
        '-지만 can show contrast too: 언니는 키가 크지만 저는 작아요. -는데/(으)ㄴ데 is softer and very common in conversation.',
        'After a past form, always use -는데: 어제는 추웠는데 오늘은 따뜻해요.',
        'Some stems change: 살다 → 사는데 (drop ㄹ), 쉽다 → 쉬운데 (ㅂ becomes 우). 잘하다 and 좋아하다 are verbs: 잘하는데, 좋아하는데.',
      ],
      textbookRef: { volume: 1, page: 305 },
    },
  ],
  culture: {
    conceptId: 'culture.dining-etiquette',
    titleKo: '한국의 식사 예절',
    titleEn: 'Korean Dining Etiquette',
    paragraphs: [
      'At a Korean table, the oldest person leads. Let them take the best seat, and wait until they pick up their spoon before you start. If you finish first, stay in your seat until they are done.',
      'Use the spoon (숟가락) for rice and soup and the chopsticks (젓가락) for side dishes, though many people now eat rice with chopsticks too. Do not hold both at once, and leave your rice and soup bowls on the table instead of lifting them.',
      'Rice and soup are your own, and side dishes are shared. For a shared stew, many people now put some on a small plate of their own. Try not to chew loudly or put your feet on the chair.',
      'Say 잘 먹겠습니다 before you eat and 잘 먹었습니다 when you finish. Customs differ between families and workplaces, so if you are unsure, watch what the people around you do.',
    ],
    textbookRef: { volume: 1, page: 307 },
  },
}
