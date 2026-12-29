import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 45 (crop cultivation, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch45')

export const chapter45Listening: ListeningItem[] = [
  l({
    id: 'ch45-l001', conceptId: 'grammar.ji-malgo',
    promptEn: 'Listen. What should the man do with the box?',
    script: [{ speaker: 'man', ko: '이 상자를 여기에 둘까요?' }, { speaker: 'woman', ko: '거기에 두지 말고 문 옆에 놓으세요.' }],
    scriptEn: 'Man: Shall I put this box here? Woman: Don’t put it there. Put it by the door.',
    choices: ['문 옆에 놓아요.', '그대로 둬요.', '창고로 옮겨요.', '밖에 버려요.'], correctChoiceId: 'a',
    explanation: '문 옆에 놓으세요: put it by the door.',
  }),
  l({
    id: 'ch45-l002', conceptId: 'grammar.eulkka-hada',
    promptEn: 'Listen. What is the woman thinking of buying?',
    script: [{ speaker: 'man', ko: '첫 월급을 받으면 뭐 할 거예요?' }, { speaker: 'woman', ko: '부모님께 드릴 선물을 살까 해요.' }],
    scriptEn: 'Man: What are you going to do when you get your first pay? Woman: I’m thinking of buying a present for my parents.',
    choices: ['새 휴대폰', '친구 선물', '부모님 선물', '겨울옷'], correctChoiceId: 'c',
    explanation: '부모님께 드릴 선물을 살까 해요: a present for her parents.',
  }),
  l({
    id: 'ch45-l003', conceptId: 'vocabulary.field-crops',
    promptEn: 'Listen. What are they going to plant?',
    script: [{ speaker: 'woman', ko: '오늘 밭에 뭘 심어요?' }, { speaker: 'man', ko: '고추는 지난주에 심었으니까 오늘은 오이를 심어요.' }],
    scriptEn: 'Woman: What are we planting in the field today? Man: We planted peppers last week, so today we’re planting cucumbers.',
    choices: ['고추', '오이', '호박', '무'], correctChoiceId: 'b',
    explanation: '오늘은 오이를 심어요: cucumbers.',
  }),
  l({
    id: 'ch45-l004', conceptId: 'vocabulary.orchard',
    promptEn: 'Listen. Which fruit does the woman want?',
    script: [{ speaker: 'man', ko: '배하고 감이 있어요. 뭐 드릴까요?' }, { speaker: 'woman', ko: '저는 감을 좋아해요. 감 다섯 개 주세요.' }],
    scriptEn: 'Man: We have pears and persimmons. Which would you like? Woman: I like persimmons. Five persimmons, please.',
    choices: ['배', '귤', '포도', '감'], correctChoiceId: 'd',
    explanation: '감 다섯 개 주세요: persimmons.',
  }),
  l({
    id: 'ch45-l005', conceptId: 'grammar.ji-malgo',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '길이 미끄러운데 뛰어갈까요?' }],
    scriptEn: 'The road is slippery. Shall we run?',
    choices: ['네, 길이 넓어요.', '뛰지 말고 천천히 걸읍시다.', '걷지 말고 뛰어갑시다.', '아니요, 어제 뛰었어요.'], correctChoiceId: 'b',
    explanation: 'Running on a slippery road is dangerous, so the reply suggests walking slowly.',
  }),
  l({
    id: 'ch45-l006', conceptId: 'vocabulary.orchard',
    promptEn: 'Listen. What should the man do now?',
    script: [{ speaker: 'man', ko: '사과를 다 땄어요. 이제 뭐 할까요?' }, { speaker: 'woman', ko: '수고했어요. 큰 것만 모아서 상자에 담아 주세요.' }],
    scriptEn: 'Man: I’ve picked all the apples. What shall I do now? Woman: Good job. Please gather just the big ones and put them in a box.',
    choices: ['사과를 더 따요.', '트럭을 운전해요.', '작은 사과를 버려요.', '큰 사과를 상자에 담아요.'], correctChoiceId: 'd',
    explanation: '큰 것만 모아서 상자에 담아 주세요: put the big ones in a box.',
  }),
  l({
    id: 'ch45-l007', conceptId: 'grammar.eulkka-hada',
    promptEn: 'Listen. What is the man planning to do tonight?',
    script: [{ speaker: 'woman', ko: '오늘 저녁에 약속 있어요?' }, { speaker: 'man', ko: '아니요, 피곤해서 일찍 잘까 해요.' }],
    scriptEn: 'Woman: Do you have plans this evening? Man: No, I’m tired, so I’m thinking of going to bed early.',
    choices: ['일찍 자요.', '친구를 만나요.', '저녁을 만들어요.', '야근해요.'], correctChoiceId: 'a',
    explanation: '피곤해서 일찍 잘까 해요: he is thinking of sleeping early.',
  }),
  l({
    id: 'ch45-l008', conceptId: 'culture.smart-farm',
    promptEn: 'Listen. What does the man check on his phone?',
    script: [{ speaker: 'woman', ko: '휴대폰으로 뭘 봐요?' }, { speaker: 'man', ko: '비닐하우스 온도를 확인해요. 집에서도 볼 수 있어서 편해요.' }],
    scriptEn: 'Woman: What are you looking at on your phone? Man: I’m checking the greenhouse temperature. It’s handy because I can see it from home, too.',
    choices: ['오늘 날씨', '딸기 가격', '비닐하우스 온도', '집 온도'], correctChoiceId: 'c',
    explanation: '비닐하우스 온도를 확인해요: the temperature in the greenhouse.',
  }),
]
