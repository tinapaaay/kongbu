import type { Lesson } from '../schemas'

/**
 * Draft · Chapter 18, 취미 · Book 1, printed/PDF pages 220–229.
 * Korean vocabulary is checked against the cited pages; English meanings follow the book exactly.
 * Objectives, explanations, examples, and culture notes are original. No textbook dialogue is reproduced.
 */
export const chapter18Lesson: Lesson = {
  chapterId: 'ch18',
  objectives: [
    { ko: '내 취미를 이야기해요.', en: 'Say what you do in your free time.' },
    { ko: '내가 좋아하는 것을 말해요.', en: 'Say what you like doing.' },
    { ko: '친구에게 같이 하자고 말해요.', en: 'Ask a friend to do something with you.' },
  ],
  vocabulary: [
    {
      titleKo: '실내 취미', titleEn: 'Indoor hobbies',
      conceptId: 'vocabulary.hobby-activities', textbookRef: { volume: 1, page: 221 },
      items: [
        { ko: '실내', en: 'indoors' },
        { ko: '독서하다', en: 'to read(books)' },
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
        { ko: '콘서트를 보다', en: 'to go to concerts' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More words from the hobby page',
      conceptId: 'vocabulary.hobby-activities', textbookRef: { volume: 1, page: 221 },
      items: [
        { ko: '힘들다', en: 'to be difficult' },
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
        { ko: '스케이트', en: 'skate' },
        { ko: '스키', en: 'ski' },
        { ko: '자전거', en: 'bicycle' },
      ],
    },
    {
      titleKo: '동호회', titleEn: 'Hobby clubs',
      conceptId: 'vocabulary.sports-actions', textbookRef: { volume: 1, page: 224 },
      items: [{ ko: '동호회', en: 'club' }],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-geot', pattern: '-는 것',
      meaningEn: 'doing something; an activity treated as a noun',
      explanationEn: 'Add -는 것 to a verb to talk about the activity itself, like “-ing” in “I like swimming.” It then works like a noun, so it can take 이, 을, or 은.',
      rules: [
        { when: 'Verb stem ends in a vowel', form: '-는 것', example: '가다 → 가는 것' },
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-는 것 (no 으)', example: '읽다 → 읽는 것' },
        { when: 'Verb stem ends in ㄹ', form: 'Drop ㄹ, then add -는 것', example: '놀다 → 노는 것' },
        { when: 'Short form', form: '것이 → 게', example: '쉬는 게' },
        { when: 'Short form', form: '것을 → 걸', example: '쉬는 걸' },
        { when: 'Short form', form: '것이에요 → 거예요', example: '쉬는 거예요' },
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
      explanationEn: 'Use it to suggest something and ask what the other person thinks. Doing it together means “Shall we…?”; with 제가 it means “Shall I…?”.',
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
        'You can also suggest something with 같이 and -아요/어요: 우리 같이 산책해요. The same ending says yes: 네, 같이 산책해요.',
        '좋아요 can accept an invitation. 미안해요. 시간이 없어요. can decline it politely.',
        'This chapter practices suggestions and offers. It does not test the separate “I wonder…” use of the same ending.',
      ],
      textbookRef: { volume: 1, page: 225 },
    },
  ],
  culture: {
    conceptId: 'culture.leisure-in-korea', titleKo: '한국의 여가 활동', titleEn: 'Leisure activities in Korea',
    paragraphs: [
      'Much of Korea is mountainous, so hiking (등산) is an easy hobby to start, even from a big city. On weekends you will see hikers of all ages on the trails.',
      'In Seoul, the Hangang parks (한강공원) run along the river. People ride bicycles on the riverside paths, walk, and picnic on the grass.',
      'Some hobbies have their own “room.” In a 노래방, friends rent a private room and sing together. In a PC방, people play computer games. Both are good for a rainy day.',
      'Two easy group sports are 풋살 and 파크골프. Futsal is like soccer on a small court, with five players on each team. Park golf is played on a short course in a park, usually with just one club.',
      'Many people join a 동호회 to do a hobby together. Some companies have them too, so joining one is a good way to make friends at work.',
    ],
    textbookRef: { volume: 1, page: 227 },
  },
}
