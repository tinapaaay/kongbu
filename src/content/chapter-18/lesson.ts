import type { Lesson } from '../schemas'

/**
 * Draft · Chapter 18, 취미 · Book 1, printed/PDF pages 220–229.
 * Korean vocabulary is checked against the cited pages; glosses are ordinary dictionary meanings.
 * Objectives, explanations, examples, and culture notes are original. No textbook dialogue is reproduced.
 */
export const chapter18Lesson: Lesson = {
  chapterId: 'ch18',
  objectives: [
    { ko: '여러 가지 취미의 이름을 알고 이야기해요.', en: 'Name different hobbies and talk about them.' },
    { ko: '취미를 명사로 표현해요.', en: 'Turn an action into a noun phrase to describe an interest.' },
    { ko: '친구에게 운동을 제안해요.', en: 'Suggest an activity to do with a friend.' },
  ],
  vocabulary: [
    {
      titleKo: '실내 취미', titleEn: 'Indoor hobbies',
      conceptId: 'vocabulary.hobby-activities', textbookRef: { volume: 1, page: 221 },
      items: [
        { ko: '실내', en: 'indoors' },
        { ko: '독서하다', en: 'to read books' },
        { ko: '외국어를 배우다', en: 'to learn a foreign language' },
        { ko: '음악을 듣다', en: 'to listen to music' },
        { ko: '노래하다', en: 'to sing' },
        { ko: '영화를 보다', en: 'to watch movies' },
        { ko: '그림을 그리다', en: 'to draw' },
        { ko: '기타를 치다', en: 'to play the guitar' },
        { ko: '피아노를 치다', en: 'to play the piano' },
        { ko: '춤을 추다', en: 'to dance' },
      ],
    },
    {
      titleKo: '실외 취미', titleEn: 'Outdoor hobbies',
      conceptId: 'vocabulary.hobby-activities', textbookRef: { volume: 1, page: 221 },
      items: [
        { ko: '실외', en: 'outdoors' },
        { ko: '낚시하다', en: 'to fish' },
        { ko: '여행하다', en: 'to travel' },
        { ko: '등산하다', en: 'to hike' },
        { ko: '사진을 찍다', en: 'to take photos' },
        { ko: '운동 경기를 보다', en: 'to watch sports' },
        { ko: '콘서트를 보다', en: 'to watch a concert' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More words from the hobby page',
      conceptId: 'vocabulary.hobby-activities', textbookRef: { volume: 1, page: 221 },
      items: [
        { ko: '힘들다', en: 'to be difficult; to be tiring' },
        { ko: '살다', en: 'to live' },
        { ko: '자주', en: 'often' },
        { ko: '인터넷', en: 'internet' },
        { ko: '주로', en: 'mainly' },
      ],
    },
    {
      titleKo: '하다와 함께', titleEn: 'Sports with 하다',
      conceptId: 'vocabulary.sports-actions', textbookRef: { volume: 1, page: 224 },
      items: [
        { ko: '하다', en: 'to do' },
        { ko: '축구', en: 'soccer' },
        { ko: '농구', en: 'basketball' },
        { ko: '야구', en: 'baseball' },
        { ko: '수영', en: 'swimming' },
        { ko: '조깅', en: 'jogging' },
      ],
    },
    {
      titleKo: '치다와 함께', titleEn: 'Sports with 치다',
      conceptId: 'vocabulary.sports-actions', textbookRef: { volume: 1, page: 224 },
      items: [
        { ko: '치다', en: 'to hit' },
        { ko: '테니스', en: 'tennis' },
        { ko: '배드민턴', en: 'badminton' },
        { ko: '볼링', en: 'bowling' },
        { ko: '골프', en: 'golf' },
      ],
    },
    {
      titleKo: '타다와 함께', titleEn: 'Sports with 타다',
      conceptId: 'vocabulary.sports-actions', textbookRef: { volume: 1, page: 224 },
      items: [
        { ko: '타다', en: 'to ride' },
        { ko: '스케이트', en: 'skates; skating' },
        { ko: '스키', en: 'skis; skiing' },
        { ko: '자전거', en: 'bicycle' },
      ],
    },
    {
      titleKo: '동호회', titleEn: 'Hobby clubs',
      conceptId: 'vocabulary.sports-actions', textbookRef: { volume: 1, page: 224 },
      items: [{ ko: '동호회', en: 'club for people with a shared interest' }],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-geot', pattern: '-는 것',
      meaningEn: 'doing something; an activity treated as a noun',
      explanationEn: 'A verb describes an action. Add -는 것 to refer to that action as a thing or activity. The resulting phrase can take noun particles, such as 이, 을, or 은.',
      rules: [
        { when: 'Verb stem ends in a vowel', form: '-는 것', example: '가다 → 가는 것' },
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-는 것 (no 으)', example: '읽다 → 읽는 것' },
        { when: 'Verb stem ends in ㄹ', form: 'Drop ㄹ, then add -는 것', example: '놀다 → 노는 것' },
        { when: 'Subject, object, and polite noun ending in conversation', form: '것이 → 게; 것을 → 걸; 것이에요 → 거예요', example: '쉬는 것이 → 쉬는 게' },
      ],
      examples: [
        { ko: '일요일 아침에 자전거 타는 것은 어때요?', en: 'How about riding bicycles on Sunday morning?', highlight: '타는 것은' },
        { ko: '동생은 그림 그리는 것을 좋아하지만 저는 춤추는 것을 좋아해요.', en: 'My younger sibling likes drawing, but I like dancing.', highlight: '그리는 것을' },
        { ko: '동료 앞에서 노래하는 게 어려워요.', en: 'Singing in front of my coworkers is difficult.', highlight: '노래하는 게' },
      ],
      notes: [
        'Keep a space before 것: it is a noun, not part of the verb ending.',
        'The object particle inside the phrase can remain or be omitted: 기타를 치는 것 and 기타 치는 것 are both possible. Neither is a wrong-answer alternative to the other.',
        'Choose the particle for the whole activity: -는 것을 좋아해요 treats it as the object of liking; -는 것이 어려워요 treats it as the subject of being difficult.',
        'This lesson covers verbs used to name activities, not later constructions such as -는 것 같다.',
      ],
      textbookRef: { volume: 1, page: 222 },
    },
    {
      conceptId: 'grammar.eul-kkayo-suggestion', pattern: '-(으)ㄹ까요?',
      meaningEn: 'Shall we…? / Shall I…?',
      explanationEn: 'Use this verb ending to put an action forward as a suggestion and ask what the other person thinks. A shared activity usually means “Shall we…?”; an offer with 제가 can mean “Shall I…?”.',
      rules: [
        { when: 'Stem ends in a vowel', form: '-ㄹ까요?', example: '쉬다 → 쉴까요?' },
        { when: 'Stem ends in a consonant other than ㄹ', form: '-을까요?', example: '닦다 → 닦을까요?' },
        { when: 'Stem already ends in ㄹ', form: '-까요? (keep the existing ㄹ)', example: '열다 → 열까요?' },
      ],
      examples: [
        { ko: '오늘은 도서관에서 공부할까요?', en: 'Shall we study at the library today?', highlight: '공부할까요' },
        { ko: '피곤해요. 여기에서 잠깐 쉴까요?', en: 'I’m tired. Shall we rest here for a moment?', highlight: '쉴까요' },
        { ko: '제가 무거운 가방을 들까요?', en: 'Shall I carry the heavy bag?', highlight: '들까요' },
      ],
      notes: [
        'For a consonant-final verb, 으 belongs before ㄹ. Do not add another 으 to a vowel-final or ㄹ-final stem.',
        'Use the standard spelling 까요 with ㄲ. A form spelled with 가요 is not the same ending.',
        '좋아요 can accept an invitation. 미안해요. 시간이 없어요. can decline it politely.',
        'This chapter practices suggestions and offers. It does not test the separate “I wonder…” use of the same ending.',
      ],
      textbookRef: { volume: 1, page: 225 },
    },
  ],
  culture: {
    conceptId: 'culture.leisure-in-korea', titleKo: '한국의 여가 활동', titleEn: 'Leisure activities in Korea',
    paragraphs: [
      'A hobby does not have to be a competitive sport. The chapter’s culture page refers to a 2023 leisure survey and includes quiet activities, screen entertainment, walking (산책), and time with other people. This is a dated reference, not a claim about today’s rankings.',
      'For group-sport examples, the page mentions park golf (파크골프) and futsal (풋살). They illustrate different ways to spend free time; they do not describe what every person in Korea enjoys.',
      'A 동호회 is a group connected by a shared interest. To make a simple plan, name an activity, offer a time or place, and use -(으)ㄹ까요? to invite a response. A person can accept or explain that they are busy.',
      'The vocabulary page groups hobbies under indoor and outdoor headings. Treat those as example settings, not permanent restrictions: people can take photos inside a building, and a concert can be indoors or outdoors.',
    ],
    textbookRef: { volume: 1, page: 227 },
  },
}
