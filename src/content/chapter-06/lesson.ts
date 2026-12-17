import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.101/104 exactly. The book prints no English for 오전 and 오후; it points
 * them at "AM" and "PM" on a clock, so those are their glosses. All teaching prose and examples are original.
 */
export const chapter6Lesson: Lesson = {
  chapterId: 'ch6',
  objectives: [
    { ko: '몇 시예요?', en: 'Tell the time: hours, minutes, AM and PM.' },
    { ko: '-(스)ㅂ니다', en: 'Speak in the formal style used at work and in announcements.' },
    { ko: '어디에서 …?', en: 'Say where you do things in your day.' },
  ],
  vocabulary: [
    {
      titleKo: '시', titleEn: 'Hours',
      conceptId: 'vocabulary.clock-hours', textbookRef: { volume: 1, page: 101 },
      items: [
        { ko: '시', en: 'hour' },
        { ko: '1시 (한 시)', en: 'one o’clock' },
        { ko: '2시 (두 시)', en: 'two o’clock' },
        { ko: '3시 (세 시)', en: 'three o’clock' },
        { ko: '4시 (네 시)', en: 'four o’clock' },
        { ko: '5시 (다섯 시)', en: 'five o’clock' },
        { ko: '6시 (여섯 시)', en: 'six o’clock' },
        { ko: '7시 (일곱 시)', en: 'seven o’clock' },
        { ko: '8시 (여덟 시)', en: 'eight o’clock' },
        { ko: '9시 (아홉 시)', en: 'nine o’clock' },
        { ko: '10시 (열 시)', en: 'ten o’clock' },
        { ko: '11시 (열한 시)', en: 'eleven o’clock' },
        { ko: '12시 (열두 시)', en: 'twelve o’clock' },
        { ko: '오전', en: 'AM' },
        { ko: '오후', en: 'PM' },
      ],
    },
    {
      titleKo: '분', titleEn: 'Minutes',
      conceptId: 'vocabulary.clock-minutes', textbookRef: { volume: 1, page: 101 },
      items: [
        { ko: '분', en: 'minute' },
        { ko: '5분 (오 분)', en: 'five minutes' },
        { ko: '10분 (십 분)', en: 'ten minutes' },
        { ko: '15분 (십오 분)', en: 'fifteen minutes' },
        { ko: '20분 (이십 분)', en: 'twenty minutes' },
        { ko: '25분 (이십오 분)', en: 'twenty five minutes' },
        { ko: '30분 (삼십 분) = 반', en: 'thirty minutes (half)' },
        { ko: '35분 (삼십오 분)', en: 'thirty five minutes' },
        { ko: '40분 (사십 분)', en: 'forty minutes' },
        { ko: '45분 (사십오 분)', en: 'forty five minutes' },
        { ko: '50분 (오십 분)', en: 'fifty minutes' },
        { ko: '55분 (오십오 분)', en: 'fifty five minutes' },
      ],
    },
    {
      titleKo: '하루', titleEn: 'Times of day',
      conceptId: 'vocabulary.times-of-day', textbookRef: { volume: 1, page: 101 },
      items: [
        { ko: '아침', en: 'morning' },
        { ko: '점심', en: 'afternoon' },
        { ko: '저녁', en: 'evening' },
        { ko: '새벽', en: 'dawn' },
        { ko: '낮', en: 'daytime' },
        { ko: '밤', en: 'night' },
        { ko: '몇 시', en: 'what time' },
        { ko: '보통', en: 'usually' },
        { ko: '요즘', en: 'these days' },
      ],
    },
    {
      titleKo: '일과', titleEn: 'Daily routines',
      conceptId: 'vocabulary.daily-routine-verbs', textbookRef: { volume: 1, page: 104 },
      items: [
        { ko: '일어나다', en: 'to get up' },
        { ko: '씻다', en: 'to wash' },
        { ko: '이를 닦다', en: 'to brush one’s teeth' },
        { ko: '식사하다', en: 'to have a meal' },
        { ko: '출근하다', en: 'to go to work' },
        { ko: '퇴근하다', en: 'to leave work' },
        { ko: '게임하다', en: 'to play a game' },
        { ko: '청소하다', en: 'to clean' },
        { ko: '장을 보다', en: 'to go grocery shopping' },
        { ko: '산책하다', en: 'to take a walk' },
        { ko: '샤워하다', en: 'to take a shower' },
        { ko: '친구를 만나다', en: 'to meet a friend' },
      ],
    },
    {
      titleKo: '휴게실·매점·공원', titleEn: 'Around work',
      conceptId: 'vocabulary.workplace-spots', textbookRef: { volume: 1, page: 104 },
      items: [
        { ko: '휴게실', en: 'lounge' },
        { ko: '매점', en: 'snack bar' },
        { ko: '공원', en: 'park' },
        { ko: '사다', en: 'to buy' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.seumnida-formal', pattern: '-(스)ㅂ니다, -(스)ㅂ니까?', meaningEn: 'the formal polite style: statements and questions',
      explanationEn: 'This is the style of 입니다 from Chapter 1, now on any verb. Use it at work with a boss, in meetings, on the news and in announcements. If the stem ends in a consonant add 습니다; if it ends in a vowel, put ㅂ under the last syllable and add 니다. Questions swap 다 for 까?.',
      rules: [
        { when: 'Stem ends in a consonant', form: 'stem + 습니다 / 습니까?', example: '씻다 → 씻습니다 / 씻습니까?' },
        { when: 'Stem ends in a vowel', form: 'stem + ㅂ니다 / ㅂ니까?', example: '일어나다 → 일어납니다 / 일어납니까?' },
        { when: 'Stem ends in ㄹ', form: 'drop ㄹ, add ㅂ니다', example: '살다 (to live) → 삽니다' },
        { when: 'Past', form: '-았/었- + 습니다', example: '퇴근했습니다 / 샤워했습니까?' },
      ],
      examples: [
        { ko: '저는 매일 여섯 시에 일어납니다.', en: 'I get up at six every day.', highlight: '일어납니다' },
        { ko: '선생님, 오늘 몇 시에 퇴근합니까?', en: 'What time are you leaving work today?', highlight: '퇴근합니까' },
        { ko: '어제 밤에 샤워했습니다.', en: 'I took a shower last night.', highlight: '샤워했습니다' },
      ],
      notes: [
        'It means the same as -아요/어요. Only the tone changes: -(스)ㅂ니다 is more formal and distant, -아요/어요 is polite but friendly.',
        'The ㅂ in 습니다 and ㅂ니다 sounds like ㅁ: 먹습니다 is said [먹씀니다] and 갑니다 [감니다]. Write ㅂ.',
        'The past always ends in 습니다, because 았/었 ends in a consonant (ㅆ): 갔습니다, 먹었습니다, 했습니다.',
        'Hours use the native numbers with 시 (한 시, 두 시, 세 시, 네 시), but minutes use 일, 이, 삼 with 분 (십오 분). 30분 can also be 반 (half): 두 시 반.',
        'Ask the time with 지금 몇 시입니까? or 몇 시예요?, and say when something happens with 에: 아홉 시에, 오전 열 시에.',
      ],
      textbookRef: { volume: 1, page: 102 },
    },
    {
      conceptId: 'grammar.eseo-place', pattern: '에서', meaningEn: 'at, in: the place where you do something',
      explanationEn: 'Put 에서 after a place to say where an action happens. Compare 에 from Chapter 3: 에 goes with 있다/없다 and with 가다/오다, while 에서 goes with doing verbs like 먹다, 일하다 and 쉬다. It is the same after a consonant or a vowel.',
      rules: [
        { when: 'Where you do something', form: 'place + 에서 + action', example: '매점에서 사요 / 휴게실에서 게임해요' },
        { when: 'Where someone or something is', form: 'place + 에 + 있다/없다', example: '선생님은 휴게실에 있어요' },
        { when: 'Where you go or come', form: 'place + 에 + 가다/오다', example: '공원에 가요' },
        { when: 'Asking where', form: '어디에서 …?', example: '어디에서 샤워해요?' },
      ],
      examples: [
        { ko: '저는 매점에서 우유를 사요.', en: 'I buy milk at the snack bar.', highlight: '매점에서' },
        { ko: '점심에 휴게실에서 게임했습니다.', en: 'I played a game in the lounge at lunch.', highlight: '휴게실에서' },
        { ko: '어디에서 장을 봐요?', en: 'Where do you go grocery shopping?', highlight: '어디에서' },
      ],
      notes: [
        'A quick test: if the sentence ends in 있어요, 없어요, 가요 or 와요, use 에. If it ends in something you do there, use 에서.',
        'One sentence can have both: 공원에 가요. 공원에서 산책해요. (I go to the park. I take a walk in the park.)',
        'Spoken Korean often shortens 어디에서 to 어디서.',
      ],
      textbookRef: { volume: 1, page: 105 },
    },
  ],
  culture: {
    conceptId: 'culture.office-workday', titleKo: '직장인의 하루', titleEn: 'A Korean workday',
    paragraphs: [
      'Many Korean offices start at 9 AM and finish at 6 PM, with lunch from noon to 1 PM. Factories, farms and shops often run earlier shifts or longer hours, so your own contract and workplace rules are what count.',
      'Lunch is usually a group meal. Colleagues go together to the company cafeteria (구내식당) or a nearby restaurant, and eating alone at your desk is less common than in many countries. Before eating, people often say 잘 먹겠습니다, and afterwards 잘 먹었습니다.',
      'Rush hour on the subway and buses is crowded, so people leave early. After work, teams sometimes have a company dinner (회식). It is a way to build team spirit, and newcomers are usually expected to join at least sometimes.',
      'At workplaces with five or more employees, Korean law limits the working week to 52 hours, overtime included, and overtime, night and holiday work are paid extra. Farming, livestock and fishing jobs follow different hour rules, so check your own contract.',
    ],
    textbookRef: { volume: 1, page: 107 },
  },
}
