import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 6 (Daily Routine). Original scripts using only grammar taught through Chapter 6;
 * none reuse the book's dialogues or its p.109 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch6')

export const chapter6Listening: ListeningItem[] = [
  l({
    id: 'ch6-l001', conceptId: 'vocabulary.clock-hours',
    promptEn: 'Listen. What time does the woman get up?',
    script: [{ speaker: 'woman', ko: '저는 보통 새벽 다섯 시에 일어납니다.' }],
    scriptEn: 'I usually get up at 5 in the early morning.',
    choices: ['5:00', '4:00', '6:00', '7:00'], correctChoiceId: 'a',
    explanation: '다섯 시 is five o’clock, and 새벽 tells you it is early, before morning.',
  }),
  l({
    id: 'ch6-l002', conceptId: 'vocabulary.clock-minutes',
    promptEn: 'Listen. What time is it now?',
    script: [
      { speaker: 'man', ko: '지금 몇 시예요?' },
      { speaker: 'woman', ko: '세 시 십오 분이에요.' },
    ],
    scriptEn: 'Man: What time is it now? Woman: It’s 3:15.',
    choices: ['3:50', '3:15', '4:15', '3:05'], correctChoiceId: 'b',
    explanation: '세 시 is three o’clock and 십오 분 is fifteen minutes. 3:50 would be 세 시 오십 분.',
  }),
  l({
    id: 'ch6-l003', conceptId: 'grammar.eseo-place',
    promptEn: 'Listen. Where does the man eat lunch?',
    script: [{ speaker: 'man', ko: '저는 매일 휴게실에서 점심을 먹어요. 그리고 공원에 가요.' }],
    scriptEn: 'I eat lunch in the lounge every day. Then I go to the park.',
    choices: ['In the park', 'At the snack bar', 'In the lounge', 'At the dorm'], correctChoiceId: 'c',
    explanation: '휴게실에서 점심을 먹어요: 에서 marks where he eats. The park is where he goes afterwards.',
  }),
  l({
    id: 'ch6-l004', conceptId: 'vocabulary.daily-routine-verbs',
    promptEn: 'Listen. What did the woman do last night?',
    script: [
      { speaker: 'man', ko: '어제 밤에 뭐 했어요?' },
      { speaker: 'woman', ko: '방을 청소했어요. 그리고 샤워했어요.' },
    ],
    scriptEn: 'Man: What did you do last night? Woman: I cleaned my room. Then I took a shower.',
    choices: ['She played a game', 'She went grocery shopping', 'She took a walk', 'She cleaned and showered'], correctChoiceId: 'd',
    explanation: '청소했어요 is cleaned and 샤워했어요 took a shower.',
  }),
  l({
    id: 'ch6-l005', conceptId: 'grammar.seumnida-formal',
    promptEn: 'Listen. What time does the man leave work?',
    script: [
      { speaker: 'woman', ko: '몇 시에 퇴근합니까?' },
      { speaker: 'man', ko: '저녁 일곱 시에 퇴근합니다.' },
    ],
    scriptEn: 'Woman: What time do you leave work? Man: I leave work at 7 in the evening.',
    choices: ['7 AM', '7 PM', '6 PM', '8 PM'], correctChoiceId: 'b',
    explanation: '저녁 일곱 시 is 7 in the evening, 7 PM. 퇴근합니다 is the formal form of 퇴근해요.',
  }),
  l({
    id: 'ch6-l006', conceptId: 'vocabulary.workplace-spots',
    promptEn: 'Listen. What does the woman buy at the snack bar?',
    script: [{ speaker: 'woman', ko: '오후에 매점에서 우유를 사요.' }],
    scriptEn: 'In the afternoon I buy milk at the snack bar.',
    choices: ['Milk', 'Coffee', 'Bread', 'Juice'], correctChoiceId: 'a',
    explanation: '우유 is milk, and 사요 means she buys it.',
  }),
  l({
    id: 'ch6-l007', conceptId: 'vocabulary.times-of-day',
    promptEn: 'Listen. When does the man take a walk these days?',
    script: [{ speaker: 'man', ko: '요즘 밤에 산책합니다. 낮에는 일합니다.' }],
    scriptEn: 'These days I take a walk at night. In the daytime I work.',
    choices: ['In the morning', 'In the daytime', 'At dawn', 'At night'], correctChoiceId: 'd',
    explanation: '밤에 산책합니다: he walks at night. 낮 (daytime) is when he works.',
  }),
  l({
    id: 'ch6-l008', conceptId: 'culture.office-workday',
    promptEn: 'Listen. What does the woman’s team do on Friday evening?',
    script: [{ speaker: 'woman', ko: '금요일 저녁에 회식을 해요. 식당에서 같이 저녁을 먹어요.' }],
    scriptEn: 'We have a team dinner on Friday evening. We eat dinner together at a restaurant.',
    choices: ['They work late', 'They go home early', 'They have a team dinner', 'They clean the office'], correctChoiceId: 'c',
    explanation: '회식 is a team dinner after work, and 식당에서 같이 저녁을 먹어요 says they eat together.',
  }),
]
