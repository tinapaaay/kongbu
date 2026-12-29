import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.91/94 exactly (the book prints day names in capitals, MONDAY, and numbers
 * as 1 / 일 / one; we write Monday and "1 (일)"). All teaching prose and examples are original.
 */
export const chapter5Lesson: Lesson = {
  chapterId: 'ch5',
  objectives: [
    { ko: '무슨 요일이에요?', en: 'Name the days of the week and ask what day it is.' },
    { ko: '몇 월 며칠이에요?', en: 'Ask and give a date, including birthdays.' },
    { ko: '-았/었-', en: 'Say what you did: yesterday, last week, last year.' },
  ],
  vocabulary: [
    {
      titleKo: '요일', titleEn: 'Days of the week',
      conceptId: 'vocabulary.days-of-week', textbookRef: { volume: 1, page: 91 },
      items: [
        { ko: '월요일', en: 'Monday' },
        { ko: '화요일', en: 'Tuesday' },
        { ko: '수요일', en: 'Wednesday' },
        { ko: '목요일', en: 'Thursday' },
        { ko: '금요일', en: 'Friday' },
        { ko: '토요일', en: 'Saturday' },
        { ko: '일요일', en: 'Sunday' },
        { ko: '어제', en: 'yesterday' },
        { ko: '오늘', en: 'today' },
        { ko: '내일', en: 'tomorrow' },
        { ko: '평일', en: 'weekday' },
        { ko: '주말', en: 'weekend' },
        { ko: '매일', en: 'everyday' },
      ],
    },
    {
      titleKo: '월과 일', titleEn: 'Months and days',
      conceptId: 'vocabulary.months-and-dates', textbookRef: { volume: 1, page: 94 },
      items: [
        { ko: '월', en: 'month' },
        { ko: '일', en: 'day' },
        { ko: '1월 (일월)', en: 'January' },
        { ko: '2월 (이월)', en: 'February' },
        { ko: '3월 (삼월)', en: 'March' },
        { ko: '4월 (사월)', en: 'April' },
        { ko: '5월 (오월)', en: 'May' },
        { ko: '6월 (유월)', en: 'June' },
        { ko: '7월 (칠월)', en: 'July' },
        { ko: '8월 (팔월)', en: 'August' },
        { ko: '9월 (구월)', en: 'September' },
        { ko: '10월 (시월)', en: 'October' },
        { ko: '11월 (십일월)', en: 'November' },
        { ko: '12월 (십이월)', en: 'December' },
      ],
    },
    {
      titleKo: '숫자', titleEn: 'Numbers',
      conceptId: 'vocabulary.sino-korean-numbers', textbookRef: { volume: 1, page: 94 },
      items: [
        { ko: '숫자', en: 'number' },
        { ko: '1 (일)', en: 'one' },
        { ko: '2 (이)', en: 'two' },
        { ko: '3 (삼)', en: 'three' },
        { ko: '4 (사)', en: 'four' },
        { ko: '5 (오)', en: 'five' },
        { ko: '6 (육)', en: 'six' },
        { ko: '7 (칠)', en: 'seven' },
        { ko: '8 (팔)', en: 'eight' },
        { ko: '9 (구)', en: 'nine' },
        { ko: '10 (십)', en: 'ten' },
        { ko: '20 (이십)', en: 'twenty' },
        { ko: '30 (삼십)', en: 'thirty' },
      ],
    },
    {
      titleKo: '지난·이번·다음', titleEn: 'Last, this and next',
      conceptId: 'vocabulary.last-this-next', textbookRef: { volume: 1, page: 94 },
      items: [
        { ko: '지난주', en: 'last week' },
        { ko: '이번 주', en: 'this week' },
        { ko: '다음 주', en: 'next week' },
        { ko: '지난달', en: 'last month' },
        { ko: '이번 달', en: 'this month' },
        { ko: '다음 달', en: 'next month' },
        { ko: '작년', en: 'last year' },
        { ko: '올해', en: 'this year' },
        { ko: '내년', en: 'next year' },
      ],
    },
    {
      titleKo: '생일', titleEn: 'Birthdays',
      conceptId: 'vocabulary.birthday-words', textbookRef: { volume: 1, page: 94 },
      items: [
        { ko: '언제', en: 'when' },
        { ko: '생일', en: 'birthday' },
        { ko: '친구', en: 'friend' },
        { ko: '케이크', en: 'cake' },
        { ko: '미역국', en: 'seaweed soup' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.e-time', pattern: '에(시간)', meaningEn: 'on, in, at: the time when something happens',
      explanationEn: 'Put 에 straight after a day, a date or another time word to say when something happens. It is the same 에 you used for places in Chapter 3, and it is the same after a consonant or a vowel.',
      rules: [
        { when: 'Day, date, month, weekend', form: 'time + 에', example: '목요일에 / 3월 2일에 / 주말에' },
        { when: '어제, 오늘, 내일, 지금, 매일', form: 'no 에', example: '내일 쉬어요 (not 내일에)' },
        { when: 'Asking when', form: '언제 …? / 무슨 요일에 …?', example: '언제 요리해요? / 무슨 요일에 일해요?' },
      ],
      examples: [
        { ko: '저는 목요일에 요리해요.', en: 'I cook on Thursdays.', highlight: '목요일에' },
        { ko: '3월 2일에 회사에 왔어요.', en: 'I came to the company on March 2nd.', highlight: '3월 2일에' },
        { ko: '다음 주에 텔레비전을 사요.', en: 'I’m buying a TV next week.', highlight: '다음 주에' },
      ],
      notes: [
        'The p.92 rule: words that already point at a time, like 어제, 오늘, 내일 and 지금, take no 에. Add 매일 (every day) to that list.',
        'One 에, two jobs: after a time it says when (금요일에), after a place it says where something is or where you go (집에 가요).',
        'The p.91 side note: 무슨 asks “what kind of” before a noun. 오늘이 무슨 요일이에요? asks what day it is.',
        'The p.94 side note: 언제 asks when, and 몇 월 며칠 asks for the date. Write 며칠, never 몇 일.',
        'Months use the numbers 일, 이, 삼 …, but two change: 6월 is 유월 and 10월 is 시월.',
      ],
      textbookRef: { volume: 1, page: 92 },
    },
    {
      conceptId: 'grammar.at-eot-past', pattern: '-았/었-', meaningEn: 'did, was: something that already happened',
      explanationEn: 'For the past, put 았 or 었 between the stem and 어요. It follows the Chapter 4 rule: after ㅏ or ㅗ use 았, after any other vowel use 었, and 하다 becomes 했어요.',
      rules: [
        { when: 'Last vowel is ㅏ or ㅗ', form: 'stem + 았어요', example: '가다 → 갔어요 / 보다 → 봤어요' },
        { when: 'Any other last vowel', form: 'stem + 었어요', example: '읽다 → 읽었어요 / 마시다 → 마셨어요' },
        { when: 'Verb ends in 하다', form: '하다 → 했어요', example: '요리하다 → 요리했어요' },
      ],
      examples: [
        { ko: '어제는 쉬었어요.', en: 'Yesterday I took a break.', highlight: '쉬었어요' },
        { ko: '지난달에 미역국을 먹었어요.', en: 'I had seaweed soup last month.', highlight: '먹었어요' },
        { ko: '주말에 뭐 했어요?', en: 'What did you do on the weekend?', highlight: '했어요' },
      ],
      notes: [
        'An easy way to build it: take the present form from Chapter 4 and swap 요 for ㅆ어요. 가요 → 갔어요, 봐요 → 봤어요, 마셔요 → 마셨어요, 해요 → 했어요.',
        'The vowels merge just as they did in Chapter 4: 가 + 았 is 갔, never 가았.',
        'The ㅆ is a double ㅅ. 갔어요 is said [가써요], with a strong ㅆ sound. 갓어요 is a spelling mistake.',
        'Past-time words make a sentence past, so the verb must match: 어제, 지난주, 작년 go with -았/었-.',
      ],
      textbookRef: { volume: 1, page: 95 },
    },
  ],
  culture: {
    conceptId: 'culture.solar-lunar-calendar', titleKo: '양력과 음력', titleEn: 'Two calendars at once',
    paragraphs: [
      'Korea runs on the same solar (Gregorian) calendar as most of the world: work, school, contracts and most public holidays follow it. But the traditional lunar calendar, which follows the moon, is still in use, and many Korean calendars print the lunar date in small numbers under each day.',
      'The two biggest traditional holidays follow the moon. Seollal, the Lunar New Year, is the first day of the first lunar month, and Chuseok, the harvest festival, is the fifteenth day of the eighth lunar month. Each lasts about three days, and because the lunar year is shorter, their solar dates move every year, usually falling between late January and February for Seollal and in September or early October for Chuseok.',
      'Buddha’s Birthday is also lunar (the eighth day of the fourth lunar month), while Christmas stays on December 25. National days such as Liberation Day (August 15) and Hangeul Day (October 9) use the solar calendar.',
      'Some Koreans, especially older people, still celebrate their birthday on its lunar date. On a birthday, it is a custom to eat 미역국 (seaweed soup), the same soup given to mothers after giving birth.',
    ],
    textbookRef: { volume: 1, page: 97 },
  },
}
