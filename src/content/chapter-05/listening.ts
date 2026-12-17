import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 5 (Dates and Days of the Week). Original scripts using only grammar taught through
 * Chapter 5; none reuse the book's dialogues or its p.99 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch5')

export const chapter5Listening: ListeningItem[] = [
  l({
    id: 'ch5-l001', conceptId: 'vocabulary.days-of-week',
    promptEn: 'Listen. When does the woman take a break?',
    script: [{ speaker: 'woman', ko: '저는 평일에 일해요. 토요일하고 일요일에 쉬어요.' }],
    scriptEn: 'I work on weekdays. I take a break on Saturday and Sunday.',
    choices: ['주말', '월요일', '매일', '평일'], correctChoiceId: 'a',
    explanation: 'Saturday and Sunday are the 주말 (weekend). She works on 평일, weekdays.',
  }),
  l({
    id: 'ch5-l002', conceptId: 'vocabulary.months-and-dates',
    promptEn: 'Listen. When is the man’s birthday?',
    script: [{ speaker: 'man', ko: '제 생일은 유월 십일이에요.' }],
    scriptEn: 'My birthday is June 10th.',
    choices: ['5월 10일', '6월 10일', '6월 11일', '7월 10일'], correctChoiceId: 'b',
    explanation: '유월 is June (6월, said without the ㄱ of 육), and 십일 is the 10th.',
  }),
  l({
    id: 'ch5-l003', conceptId: 'vocabulary.last-this-next',
    promptEn: 'Listen. When did the woman study Korean?',
    script: [{ speaker: 'woman', ko: '작년에 한국어를 공부했어요. 올해는 일해요.' }],
    scriptEn: 'Last year I studied Korean. This year I’m working.',
    choices: ['올해', '지난달', '작년', '내년'], correctChoiceId: 'c',
    explanation: '작년 is last year, and 공부했어요 is past. 올해 (this year) goes with 일해요, her work now.',
  }),
  l({
    id: 'ch5-l004', conceptId: 'vocabulary.sino-korean-numbers',
    promptEn: 'Listen. What is today’s date?',
    script: [{ speaker: 'man', ko: '오늘은 시월 삼십일이에요.' }],
    scriptEn: 'Today is October 30th.',
    choices: ['3월 10일', '10월 3일', '10월 13일', '10월 30일'], correctChoiceId: 'd',
    explanation: '시월 is October, and 삼십 is thirty: 삼십일 is the 30th. The 13th would be 십삼일.',
  }),
  l({
    id: 'ch5-l005', conceptId: 'grammar.at-eot-past',
    promptEn: 'Listen. What did the man do yesterday?',
    script: [
      { speaker: 'woman', ko: '어제 뭐 했어요?' },
      { speaker: 'man', ko: '기숙사에 있었어요. 텔레비전을 봤어요.' },
    ],
    scriptEn: 'Woman: What did you do yesterday? Man: I stayed at the dorm. I watched TV.',
    choices: ['운동했어요.', '텔레비전을 봤어요.', '쇼핑했어요.', '일했어요.'], correctChoiceId: 'b',
    explanation: '봤어요 is the past of 보다: he watched TV at the dorm.',
  }),
  l({
    id: 'ch5-l006', conceptId: 'grammar.e-time',
    promptEn: 'Listen. When does the man go to the post office?',
    script: [{ speaker: 'man', ko: '저는 금요일에 우체국에 가요.' }],
    scriptEn: 'I go to the post office on Fridays.',
    choices: ['금요일', '목요일', '토요일', '일요일'], correctChoiceId: 'a',
    explanation: '금요일에: 에 after the day says when he goes.',
  }),
  l({
    id: 'ch5-l007', conceptId: 'vocabulary.birthday-words',
    promptEn: 'Listen. When is the woman’s birthday?',
    script: [
      { speaker: 'man', ko: '생일이 언제예요?' },
      { speaker: 'woman', ko: '다음 주 목요일이에요.' },
    ],
    scriptEn: 'Man: When is your birthday? Woman: It’s next Thursday.',
    choices: ['이번 주 목요일', '지난주 목요일', '다음 주 화요일', '다음 주 목요일'], correctChoiceId: 'd',
    explanation: '다음 주 is next week and 목요일 is Thursday.',
  }),
  l({
    id: 'ch5-l008', conceptId: 'culture.solar-lunar-calendar',
    promptEn: 'Listen. Which calendar does Seollal follow?',
    script: [{ speaker: 'woman', ko: '설날은 음력 1월 1일이에요. 양력 1월 1일이 아니에요.' }],
    scriptEn: 'Seollal is the 1st day of the 1st lunar month. It is not January 1st on the solar calendar.',
    choices: ['The solar calendar', 'The school calendar', 'The lunar calendar', 'The company calendar'], correctChoiceId: 'c',
    explanation: '음력 is the lunar calendar and 양력 the solar one. Seollal is lunar New Year’s Day.',
  }),
]
