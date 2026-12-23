import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter27Lesson: Lesson = {
  chapterId: 'ch27',
  objectives: [
    { ko: '한국의 국경일과 기념일에 대해 묻고 대답해요.', en: 'Ask and answer questions about Korean holidays and commemorative days.' },
    { ko: '사람, 물건, 장소를 자세히 설명해요.', en: 'Describe people, things and places in more detail.' },
    { ko: '해 본 일을 이야기해요.', en: 'Talk about things you have tried.' },
  ],
  vocabulary: [
    {
      titleKo: '국경일', titleEn: 'National holidays',
      conceptId: 'vocabulary.national-and-commemorative-days', textbookRef: { volume: 1, page: 311 },
      items: [
        { ko: '국경일', en: 'national holidays' },
        { ko: '삼일절', en: 'Independence Movement Day' },
        { ko: '광복절', en: 'National Liberation Day' },
        { ko: '개천절', en: 'National Foundation Day' },
        { ko: '한글날', en: 'Hangeul Day' },
      ],
    },
    {
      titleKo: '기념일', titleEn: 'Commemorative days',
      conceptId: 'vocabulary.national-and-commemorative-days', textbookRef: { volume: 1, page: 311 },
      items: [
        { ko: '기념일', en: 'commemorative days' },
        { ko: '근로자의 날', en: 'Labor Day' },
        { ko: '어린이날', en: 'Children’s Day' },
        { ko: '어버이날', en: 'Parent’s Day' },
        { ko: '스승의 날', en: 'Teacher’s Day' },
      ],
    },
    {
      titleKo: '기념일에 하는 일', titleEn: 'What people do',
      conceptId: 'vocabulary.national-and-commemorative-days', textbookRef: { volume: 1, page: 311 },
      items: [
        { ko: '기념하다', en: 'to commemorate' },
        { ko: '국기를 달다', en: 'to raise the national flag' },
        { ko: '행사를 하다', en: 'to hold an event' },
        { ko: '꽃을 달아 드리다', en: 'to pin on a flower' },
        { ko: '마음을 전하다', en: 'to express one’s heart' },
        { ko: '선물을 주다/드리다', en: 'to give a gift' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.national-and-commemorative-days', textbookRef: { volume: 1, page: 311 },
      items: [
        { ko: '이날', en: 'this day' },
        { ko: '감사', en: 'gratitude' },
        { ko: '어리다', en: 'to be young' },
        { ko: '조카', en: 'niece/nephew' },
        { ko: '독립', en: 'independence' },
      ],
    },
    {
      titleKo: '특별한 날', titleEn: 'Special days',
      conceptId: 'vocabulary.life-events', textbookRef: { volume: 1, page: 314 },
      items: [
        { ko: '돌', en: 'first birthday' },
        { ko: '환갑/회갑', en: '60th birthday' },
        { ko: '칠순', en: '70th birthday' },
        { ko: '결혼식', en: 'wedding ceremony' },
        { ko: '축의금', en: 'congratulatory money' },
        { ko: '장례식', en: 'funeral' },
        { ko: '조의금', en: 'condolence money' },
      ],
    },
    {
      titleKo: '초대와 축하', titleEn: 'Invitations',
      conceptId: 'vocabulary.life-events', textbookRef: { volume: 1, page: 314 },
      items: [
        { ko: '초대하다', en: 'to invite' },
        { ko: '초대를 받다', en: 'to be invited' },
        { ko: '참석하다', en: 'to attend' },
        { ko: '축하하다', en: 'to congratulate' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.life-events', textbookRef: { volume: 1, page: 314 },
      items: [
        { ko: '동료', en: 'colleague' },
        { ko: '잔치', en: 'party' },
        { ko: '돌잔치', en: 'first birthday party' },
        { ko: '아기', en: 'baby' },
        { ko: '첫 번째', en: 'first' },
        { ko: '장난감', en: 'toy' },
        { ko: '금반지', en: 'gold ring' },
        { ko: '아직', en: 'not yet' },
        { ko: '집들이', en: 'housewarming party' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-noun-modifier',
      pattern: '-는',
      meaningEn: 'who, which, that (describing a noun with a verb)',
      explanationEn: 'Attach -는 to a verb and put it right before a noun to describe that noun. Use it for something happening now, something that happens regularly, or a general fact. English puts the description after the noun (“the bus that I take”); Korean puts it before (제가 타는 버스).',
      rules: [
        { when: 'Verb stem ends in a vowel', form: '-는', example: '마시다 → 마시는 차' },
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-는 (no 으)', example: '읽다 → 읽는 책' },
        { when: 'Verb stem ends in ㄹ', form: 'Drop ㄹ, then add -는', example: '팔다 → 파는 물건' },
      ],
      examples: [
        { ko: '제가 매일 타는 버스는 10번이에요.', en: 'The bus I take every day is number 10.', highlight: '타는' },
        { ko: '우산을 파는 가게가 어디에 있어요?', en: 'Where is a store that sells umbrellas?', highlight: '파는' },
      ],
      notes: [
        'Verbs take -는, but adjectives take -(으)ㄴ (Chapter 15): 읽는 책, but 작은 책. Words with 있다/없다 take -는: 재미있는 책.',
        'The person doing the action usually takes 이/가, not 은/는: 제가 타는 버스.',
        'Only a vowel changes ㄷ and ㅂ stems, so they stay the same here: 듣다 → 듣는, 돕다 → 돕는.',
        'This is the same form as in -는 것 (Chapter 18). 것 is the noun being described.',
      ],
      textbookRef: { volume: 1, page: 312 },
    },
    {
      conceptId: 'grammar.a-eo-boda-experience',
      pattern: '-아/어 봤다',
      meaningEn: 'have done, have tried (experience)',
      explanationEn: 'In Chapter 19, -아/어 보다 meant “try doing something.” In the past, -아/어 봤어요 tells people about an experience: you have done it at least once. As a question, it asks “Have you ever…?”',
      rules: [
        { when: 'Last stem vowel is ㅏ or ㅗ', form: '-아 봤다', example: '타다 → 타 봤다' },
        { when: 'Any other stem vowel', form: '-어 봤다', example: '먹다 → 먹어 봤다' },
        { when: '하다 verb', form: '-해 봤다', example: '여행하다 → 여행해 봤다' },
      ],
      examples: [
        { ko: '제주도에서 말을 타 봤어요.', en: 'I have ridden a horse on Jeju Island.', highlight: '타 봤어요' },
        { ko: '이 노래를 들어 봤어요?', en: 'Have you ever heard this song?', highlight: '들어 봤어요' },
      ],
      notes: [
        'To say you have not done it, put 안 or 못 before the verb, often with 아직 (not yet): 아직 안 타 봤어요.',
        'The past goes on 보다, not on the first verb: 먹어 봤어요, not 먹었어 봤어요.',
        'It is not used with 보다 (to see) itself. Say 그 영화를 봤어요.',
        'Use it for something you tried or experienced, not for ordinary daily actions. For breakfast this morning, say 아침을 먹었어요.',
      ],
      textbookRef: { volume: 1, page: 315 },
    },
  ],
  culture: {
    conceptId: 'culture.special-days-in-korea',
    titleKo: '한국의 특별한 날',
    titleEn: 'Special Days in Korea',
    paragraphs: [
      'National holidays (국경일) mark important moments in Korean history. 삼일절 (March 1) remembers the independence movement, 광복절 (August 15) the end of Japanese colonial rule, 개천절 (October 3) the founding of Gojoseon, the first Korean state, and 한글날 (October 9) the creation of the Korean alphabet. Many homes hang the national flag on these days.',
      'Commemorative days (기념일) such as 어버이날 and 스승의 날 are for thanking people, and most are ordinary working days. Holiday rules can change, so check your company’s calendar to see which days you have off.',
      'Families also have their own special days. A baby’s first birthday (돌) is celebrated with a party for family and friends. Most weddings today are modern ceremonies, but some couples still keep traditional customs, such as a formal greeting to the groom’s family.',
      'A funeral usually lasts three days, and sometimes five. Visitors wear black, bow or pray quietly for the person who died, and comfort the family. Guests often bring money in an envelope: 축의금 to a wedding and 조의금 to a funeral.',
    ],
    textbookRef: { volume: 1, page: 317 },
  },
}
