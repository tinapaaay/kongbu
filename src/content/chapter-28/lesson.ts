import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter28Lesson: Lesson = {
  chapterId: 'ch28',
  objectives: [
    { ko: '설날과 추석에 하는 일을 이야기해요.', en: 'Talk about what people do on Lunar New Year and Chuseok.' },
    { ko: '일의 순서를 말해요.', en: 'Say what you do after finishing something.' },
    { ko: '할 줄 아는 일과 모르는 일을 말해요.', en: 'Say what you know and don’t know how to do.' },
  ],
  vocabulary: [
    {
      titleKo: '설날', titleEn: 'Lunar New Year',
      conceptId: 'vocabulary.lunar-new-year', textbookRef: { volume: 1, page: 321 },
      items: [
        { ko: '설날', en: 'Lunar New Year' },
        { ko: '한복을 입다', en: 'to wear hanbok' },
        { ko: '세배하다', en: 'to do the New Year’s bow' },
        { ko: '덕담을 하다', en: 'to give well-wishing remarks' },
        { ko: '덕담을 듣다', en: 'to receive well-wishing remarks' },
        { ko: '세뱃돈을 주다', en: 'to give new year’s cash gift' },
        { ko: '세뱃돈을 받다', en: 'to receive new year’s cash gift' },
        { ko: '차례를 지내다', en: 'to hold a memorial service for ancestors' },
        { ko: '절하다', en: 'to bow' },
        { ko: '떡국을 먹다', en: 'to eat tteokguk (sliced rice cake soup)' },
      ],
    },
    {
      titleKo: '설날에 하는 놀이', titleEn: 'Lunar New Year games',
      conceptId: 'vocabulary.lunar-new-year', textbookRef: { volume: 1, page: 321 },
      items: [
        { ko: '윷놀이', en: 'Yunnori' },
        { ko: '제기차기', en: 'Jegichagi' },
        { ko: '연날리기', en: 'kite flying' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.lunar-new-year', textbookRef: { volume: 1, page: 321 },
      items: [
        { ko: '전통', en: 'tradition' },
        { ko: '연휴', en: 'long holiday' },
      ],
    },
    {
      titleKo: '추석', titleEn: 'Chuseok',
      conceptId: 'vocabulary.chuseok', textbookRef: { volume: 1, page: 324 },
      items: [
        { ko: '추석', en: 'Chuseok' },
        { ko: '고향에 내려가다', en: 'to visit one’s hometown' },
        { ko: '부모님을 찾아뵙다', en: 'to visit parents' },
        { ko: '친척집에 가다', en: 'to visit relatives’ homes' },
        { ko: '성묘하다', en: 'to visit ancestral graves' },
        { ko: '추석 음식을 장만하다', en: 'to prepare Chuseok food' },
        { ko: '송편을 만들다', en: 'to make songpyeon' },
        { ko: '차례상을 차리다', en: 'to set up the memorial table' },
        { ko: '보름달을 보다', en: 'to look at the full moon' },
        { ko: '소원을 빌다', en: 'to make a wish' },
      ],
    },
    {
      titleKo: '추석에 하는 놀이', titleEn: 'Chuseok games',
      conceptId: 'vocabulary.chuseok', textbookRef: { volume: 1, page: 324 },
      items: [
        { ko: '줄다리기', en: 'tug-of-war' },
        { ko: '강강술래', en: 'Ganggangsullae' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.chuseok', textbookRef: { volume: 1, page: 324 },
      items: [
        { ko: '전날', en: 'the day before' },
        { ko: '모이다', en: 'to gather' },
        { ko: '뵙다', en: 'to see/visit (honorific)' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.go-naseo',
      pattern: '-고 나서',
      meaningEn: 'after doing, once finished',
      explanationEn: 'Attach -고 나서 to an action verb to show that one action is completely finished before the next one starts. It is close to -(으)ㄴ 후에 (Chapter 22), and stronger than -고, which can simply list actions.',
      rules: [
        { when: 'Any verb stem, with or without a final consonant', form: '-고 나서', example: '씻다 → 씻고 나서' },
      ],
      examples: [
        { ko: '빨래를 하고 나서 커피를 마셨어요.', en: 'After doing the laundry, I drank coffee.', highlight: '하고 나서' },
        { ko: '이 책을 다 읽고 나서 빌려줄게요.', en: 'I’ll lend you this book after I finish reading it.', highlight: '읽고 나서' },
      ],
      notes: [
        'The stem never changes, because 고 starts with a consonant: 듣다 → 듣고 나서, 돕다 → 돕고 나서.',
        'Do not put the past tense before it. The last verb shows the time: 숙제를 하고 나서 잤어요, not 했고 나서.',
        'Use it with verbs, not adjectives.',
        'When the first action leads straight into the second, such as going somewhere and doing something there, use -아서/어서 (Chapter 19): 시장에 가서 과일을 샀어요.',
      ],
      textbookRef: { volume: 1, page: 322 },
    },
    {
      conceptId: 'grammar.eul-jul-alda',
      pattern: '-(으)ㄹ 줄 알다, 모르다',
      meaningEn: 'know how to, don’t know how to',
      explanationEn: 'Use -(으)ㄹ 줄 알다 for a skill you have learned, such as driving or reading Korean. Use -(으)ㄹ 줄 모르다 when you don’t know how. It can also simply mean that you can or can’t do it.',
      rules: [
        { when: 'Verb stem ends in a vowel', form: '-ㄹ 줄 알다/모르다', example: '운전하다 → 운전할 줄 알다' },
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-을 줄 알다/모르다', example: '읽다 → 읽을 줄 알다' },
        { when: 'Verb stem ends in ㄹ', form: 'Keep the stem, then add 줄 알다/모르다', example: '열다 → 열 줄 알다' },
      ],
      examples: [
        { ko: '저는 트럭을 운전할 줄 알아요.', en: 'I know how to drive a truck.', highlight: '운전할 줄 알아요' },
        { ko: '이 기계를 쓸 줄 몰라요.', en: 'I don’t know how to use this machine.', highlight: '쓸 줄 몰라요' },
      ],
      notes: [
        'In the polite form, 알다 becomes 알아요 and 모르다 becomes 몰라요.',
        'Some stems change before 을: 걷다 → 걸을 줄 알다, 굽다 → 구울 줄 알다.',
        '못 is different. 오늘 운전 못 해요 can mean you know how but can’t today. 운전할 줄 몰라요 means you never learned.',
      ],
      textbookRef: { volume: 1, page: 325 },
    },
  ],
  culture: {
    conceptId: 'culture.korean-traditional-holidays',
    titleKo: '한국의 명절',
    titleEn: 'Korea’s Traditional Holidays',
    paragraphs: [
      '설날, the first day of the lunar year, is Korea’s biggest traditional holiday. Families come together, honor their ancestors with a memorial service (차례), and younger people bow to their elders (세배). They eat 떡국 and play games such as 윷놀이.',
      'The New Year greeting is “새해 복 많이 받으세요,” which wishes the other person a lot of good fortune. You can say it to coworkers, your boss, and friends.',
      '정월대보름, the fifteenth day of the first lunar month, is the first full moon of the year. People eat rice cooked with five grains (오곡밥), dried vegetables, and nuts such as peanuts and walnuts. An old belief says that cracking the nuts keeps your skin healthy.',
      '추석, on the fifteenth day of the eighth lunar month, is also called 한가위. Families hold 차례, visit family graves (성묘), and share food made from the new harvest, including 송편. At night, people look at the full moon and make a wish. In the past, women also held hands, sang, and danced in a circle: 강강술래.',
    ],
    textbookRef: { volume: 1, page: 327 },
  },
}
