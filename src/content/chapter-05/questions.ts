import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 5. All items are draft. */
const q = questionMaker('ch5')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter5Questions: Question[] = [
  // Days of the week
  q({
    id: 'ch5-q001', conceptId: 'vocabulary.days-of-week', format: 'vocabulary', difficulty: 1,
    prompt: 'Today is Wednesday. What day is tomorrow?',
    choices: ['화요일', '목요일', '금요일', '월요일'], correctChoiceId: 'b',
    explanation: 'The day after 수요일 (Wednesday) is 목요일 (Thursday). 화요일 is the day before.',
  }),
  q({
    id: 'ch5-q002', conceptId: 'vocabulary.days-of-week', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “weekday”?',
    choices: ['주말', '매일', '평일', '내일'], correctChoiceId: 'c',
    explanation: '평일 means a weekday, Monday to Friday. 주말 is the weekend, 매일 every day and 내일 tomorrow.',
  }),
  q({
    id: 'ch5-q003', conceptId: 'vocabulary.days-of-week', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means the day before today?',
    choices: ['어제', '내일', '매일', '주말'], correctChoiceId: 'a',
    explanation: '어제 is yesterday. 내일 is the day after today.',
  }),

  // Months and dates
  q({
    id: 'ch5-q004', conceptId: 'vocabulary.months-and-dates', format: 'vocabulary', difficulty: 2,
    prompt: 'How do you say 6월 (June)?',
    choices: ['육월', '유월', '륙월', '여섯월'], correctChoiceId: 'b',
    explanation: '6 is 육, but June drops the ㄱ: 유월. It is one of two months that change.',
  }),
  q({
    id: 'ch5-q005', conceptId: 'vocabulary.months-and-dates', format: 'vocabulary', difficulty: 2,
    prompt: 'How do you say 10월 (October)?',
    choices: ['십월', '열월', '십일월', '시월'], correctChoiceId: 'd',
    explanation: '10 is 십, but October drops the ㅂ: 시월. 십일월 is November.',
  }),
  q({
    id: 'ch5-q006', conceptId: 'vocabulary.months-and-dates', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one is March 8th?',
    choices: ['삼월 팔일', '팔월 삼일', '삼월 칠일', '사월 팔일'], correctChoiceId: 'a',
    explanation: 'The month comes first: 삼월 (3월), then the day: 팔일 (8일). 팔월 삼일 is August 3rd.',
  }),

  // Numbers
  q({
    id: 'ch5-q007', conceptId: 'vocabulary.sino-korean-numbers', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one is 20?',
    choices: ['십이', '이일', '이십', '삼십'], correctChoiceId: 'c',
    explanation: 'Twenty is two tens: 이 (2) + 십 (10) = 이십. 십이 is twelve: ten and two.',
  }),
  q({
    id: 'ch5-q008', conceptId: 'vocabulary.sino-korean-numbers', format: 'vocabulary', difficulty: 1,
    prompt: 'What number is 삼십?',
    choices: ['3', '13', '33', '30'], correctChoiceId: 'd',
    explanation: '삼십 is three tens: 30. 13 would be 십삼, and 33 삼십삼.',
  }),

  // Last, this and next
  q({
    id: 'ch5-q009', conceptId: 'vocabulary.last-this-next', format: 'vocabulary', difficulty: 1,
    prompt: 'It is now 2026. Which word means 2025?',
    choices: ['내년', '올해', '작년', '다음 달'], correctChoiceId: 'c',
    explanation: '작년 is last year. 올해 is this year (2026) and 내년 next year (2027).',
  }),
  q({
    id: 'ch5-q010', conceptId: 'vocabulary.last-this-next', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean words mean “this week”?',
    choices: ['지난주', '이번 주', '다음 주', '주말'], correctChoiceId: 'b',
    explanation: '이번 주 is this week. 지난주 is last week and 다음 주 next week.',
  }),
  q({
    id: 'ch5-q011', conceptId: 'vocabulary.last-this-next', format: 'vocabulary', difficulty: 2,
    prompt: 'It is May now. What is June?',
    choices: ['다음 달', '지난달', '이번 달', '다음 주'], correctChoiceId: 'a',
    explanation: 'The month after this one is 다음 달 (next month). April would be 지난달.',
  }),

  // Birthdays
  q({
    id: 'ch5-q012', conceptId: 'vocabulary.birthday-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one is the soup Koreans traditionally eat on their birthday?',
    choices: ['케이크', '미역국', '빵', '주스'], correctChoiceId: 'b',
    explanation: '미역국 (seaweed soup) is the traditional birthday soup. Many people also have 케이크 (cake), but it is not a soup.',
  }),
  q({
    id: 'ch5-q013', conceptId: 'vocabulary.birthday-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word asks “when”?',
    choices: ['어디', '무슨', '언제', '뭐'], correctChoiceId: 'c',
    explanation: '언제 asks when. 어디 asks where, 뭐 asks what and 무슨 asks what kind of, before a noun.',
  }),

  // 에 (time)
  q({
    id: 'ch5-q014', conceptId: 'grammar.e-time', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '저는 토요일(          ) 쇼핑해요.' },
    choices: ['에', '를', '이', '의'], correctChoiceId: 'a',
    explanation: 'A day of the week takes 에 to say when something happens. 를 marks an object, 이 a subject and 의 an owner.',
  }),
  q({
    id: 'ch5-q015', conceptId: 'grammar.e-time', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['내일에 영화를 봐요.', '어제에 일했어요.', '금요일에 운동해요.', '지금에 커피를 마셔요.'], correctChoiceId: 'c',
    explanation: 'A day like 금요일 takes 에. 내일, 어제 and 지금 already point at a time, so they never take 에.',
  }),
  q({
    id: 'ch5-q016', conceptId: 'grammar.e-time', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 언제 요리해요?\n나: (          ) 요리해요.' },
    choices: ['주말을', '주말에', '주말이', '주말의'], correctChoiceId: 'b',
    explanation: '언제 asks when, so the answer gives a time with 에: 주말에, on the weekend.',
  }),
  q({
    id: 'ch5-q017', conceptId: 'grammar.e-time', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '친구가 9월 14일(          ) 기숙사에 왔어요.' },
    choices: ['에', '을', '이', '의'], correctChoiceId: 'a',
    explanation: 'A date takes 에 to say when it happened: 9월 14일에, on September 14th. 을 marks an object, 이 a subject and 의 an owner.',
  }),

  // -았/었-
  q({
    id: 'ch5-q018', conceptId: 'grammar.at-eot-past', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the correct past form of 쉬다.',
    context: { kind: 'sentence', text: '어제는 (          ).' },
    choices: ['쉬었어요', '쉬았어요', '쉬어요', '쉈어요'], correctChoiceId: 'a',
    explanation: 'ㅟ is not ㅏ or ㅗ, so it takes 었: 쉬었어요. 쉬어요 is the present, which doesn’t match 어제.',
  }),
  q({
    id: 'ch5-q019', conceptId: 'grammar.at-eot-past', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the correct past form of 오다.',
    context: { kind: 'sentence', text: '어제 선생님이 회사에 (          ).' },
    choices: ['오았어요', '왔어요', '와요', '오었어요'], correctChoiceId: 'b',
    explanation: 'The vowel is ㅗ, so it takes 았, and ㅗ + 았 merge into 왔. 와요 is the present.',
  }),
  q({
    id: 'ch5-q020', conceptId: 'grammar.at-eot-past', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['지난주에 주스를 마시았어요.', '지난주에 주스를 마셨어요.', '지난주에 주스를 마셔요.', '지난주에 주스를 맜어요.'], correctChoiceId: 'b',
    explanation: '마시다 ends in ㅣ, so it takes 었, and ㅣ + 었 merge into 셨. 지난주 needs a past form, not the present 마셔요.',
  }),
  q({
    id: 'ch5-q021', conceptId: 'grammar.at-eot-past', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 주말에 뭐 했어요?\n나: (          ).' },
    choices: ['요리해요', '요리하았어요', '요리했어요', '요리하었어요'], correctChoiceId: 'c',
    explanation: 'The question is about the past (했어요?), and every 하다 verb becomes 했어요 in the past.',
  }),
  q({
    id: 'ch5-q022', conceptId: 'grammar.at-eot-past', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '(          ) 영화를 봤어요.' },
    choices: ['내일', '다음 주', '내년', '어제'], correctChoiceId: 'd',
    explanation: '봤어요 is past, so the time must be in the past: 어제 (yesterday). The others are all in the future.',
  }),
  q({
    id: 'ch5-q023', conceptId: 'grammar.at-eot-past', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 어제 일했어요?\n나: 아니요, (          ).' },
    choices: ['쉬었어요', '일했어요', '쉬어요', '일해요'], correctChoiceId: 'a',
    explanation: '아니요 means 나 didn’t work, so the answer says what 나 did instead, in the past: 쉬었어요.',
  }),
  q({
    id: 'ch5-q024', conceptId: 'grammar.at-eot-past', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the correct form of 공부하다.',
    context: { kind: 'sentence', text: '지난달에 한국어를 (          ).' },
    choices: ['공부해요', '공부하았어요', '공부해었어요', '공부했어요'], correctChoiceId: 'd',
    explanation: '지난달 is in the past, and 하다 becomes 했어요: 공부했어요. 공부해었어요 adds an extra vowel.',
  }),

  // Solar and lunar calendars
  q({
    id: 'ch5-q025', conceptId: 'culture.solar-lunar-calendar', format: 'reading', difficulty: 1,
    prompt: 'Which two Korean holidays follow the lunar calendar?',
    choices: ['Christmas and Hangeul Day', 'Liberation Day and Christmas', 'January 1 and Hangeul Day', 'Seollal and Chuseok'], correctChoiceId: 'd',
    explanation: 'Seollal (Lunar New Year) and Chuseok follow the moon, so their solar dates change each year. The others are fixed solar dates.',
  }),
  q({
    id: 'ch5-q026', conceptId: 'culture.solar-lunar-calendar', format: 'reading', difficulty: 2,
    prompt: 'Buddha’s Birthday is a public holiday in Korea, but its date changes every year. Why?',
    choices: ['It moves to the nearest Sunday', 'The government picks a new date each year', 'It is always the second Monday of May', 'It follows the lunar calendar'], correctChoiceId: 'd',
    explanation: 'Buddha’s Birthday is the 8th day of the 4th lunar month, so it lands on a different solar date each year, usually in May.',
  }),
  q({
    id: 'ch5-q027', conceptId: 'vocabulary.sino-korean-numbers', format: 'vocabulary', difficulty: 1,
    prompt: 'How do you say 15?',
    choices: ['오십', '일오', '십오', '이십오'], correctChoiceId: 'c',
    explanation: 'Fifteen is ten and five: 십 (10) + 오 (5) = 십오. 오십 is fifty.',
  }),
  q({
    id: 'ch5-q028', conceptId: 'vocabulary.sino-korean-numbers', format: 'vocabulary', difficulty: 2,
    prompt: 'What number is 이십팔?',
    choices: ['18', '82', '208', '28'], correctChoiceId: 'd',
    explanation: '이십 is 20 and 팔 is 8, so 이십팔 is 28. 82 would be 팔십이.',
  }),
  q({
    id: 'ch5-q029', conceptId: 'vocabulary.birthday-words', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 생일이 (          )예요?\n나: 오월 십일이에요.' },
    choices: ['언제', '어디', '누구', '얼마'], correctChoiceId: 'a',
    explanation: 'The answer is a date, May 10, so the question asks when: 언제.',
  }),
  q({
    id: 'ch5-q030', conceptId: 'vocabulary.birthday-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means birthday?',
    choices: ['친구', '생일', '휴일', '요일'], correctChoiceId: 'b',
    explanation: '생일 is birthday. 친구 is friend, 휴일 is a day off and 요일 is a day of the week.',
  }),
  q({
    id: 'ch5-q031', conceptId: 'culture.solar-lunar-calendar', format: 'reading', difficulty: 1,
    prompt: 'Which of these holidays is on the same solar date every year?',
    choices: ['Seollal', 'Chuseok', 'Christmas', 'Buddha’s Birthday'], correctChoiceId: 'c',
    explanation: 'Christmas is always December 25. The other three follow the lunar calendar, so their solar dates move.',
  }),
  q({
    id: 'ch5-q032', conceptId: 'culture.solar-lunar-calendar', format: 'reading', difficulty: 2,
    prompt: 'Many Korean calendars print a second, smaller date under each day. What is it?',
    choices: ['The date in another country', 'The number of days left in the year', 'The number of the week', 'The lunar date'], correctChoiceId: 'd',
    explanation: 'The lunar calendar is still used for some holidays and birthdays, so many calendars print both dates.',
  }),
]
