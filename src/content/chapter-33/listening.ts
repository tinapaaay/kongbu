import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 33 (colleague relationships, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch33')

export const chapter33Listening: ListeningItem[] = [
  l({
    id: 'ch33-l001', conceptId: 'vocabulary.workplace-atmosphere',
    promptEn: 'Listen. What is the atmosphere like at the woman’s company?',
    script: [{ speaker: 'man', ko: '새 회사 분위기는 어때요?' }, { speaker: 'woman', ko: '규율이 엄격해서 좀 힘들어요. 하지만 동료들은 친절해요.' }],
    scriptEn: 'Man: What’s the atmosphere like at your new company? Woman: The rules are strict, so it’s a bit hard. But my coworkers are kind.',
    choices: ['자유로워요.', '동료들이 불친절해요.', '규율이 엄격해요.', '회식이 많아요.'], correctChoiceId: 'c',
    explanation: '규율이 엄격해서 좀 힘들어요: the rules are strict.',
  }),
  l({
    id: 'ch33-l002', conceptId: 'grammar.geodeunyo',
    promptEn: 'Listen. Why is the man going to the market?',
    script: [{ speaker: 'woman', ko: '지금 시장에 가요?' }, { speaker: 'man', ko: '네, 내일 친구가 집에 오거든요. 맛있는 음식을 만들 거예요.' }],
    scriptEn: 'Woman: Are you going to the market now? Man: Yes, a friend is coming over tomorrow, you see. I’m going to make some good food.',
    choices: ['친구가 오기 때문에', '시장에서 일하기 때문에', '옷이 없기 때문에', '음식을 팔기 때문에'], correctChoiceId: 'a',
    explanation: '내일 친구가 집에 오거든요 gives the reason: a friend is coming.',
  }),
  l({
    id: 'ch33-l003', conceptId: 'vocabulary.colleague-relationships',
    promptEn: 'Listen. What did the man do yesterday?',
    script: [{ speaker: 'woman', ko: '수진 씨한테 사과했어요?' }, { speaker: 'man', ko: '네, 어제 전화로 미안하다고 했어요.' }],
    scriptEn: 'Woman: Did you apologize to Sujin? Man: Yes, I said sorry on the phone yesterday.',
    choices: ['수진 씨하고 싸웠어요.', '수진 씨를 놀렸어요.', '수진 씨에게 화를 냈어요.', '수진 씨에게 사과했어요.'], correctChoiceId: 'd',
    explanation: 'He answers 네, 어제: he apologized yesterday, by phone.',
  }),
  l({
    id: 'ch33-l004', conceptId: 'grammar.neun-pyeonida',
    promptEn: 'Listen. How often does the woman exercise?',
    script: [{ speaker: 'man', ko: '운동을 자주 해요?' }, { speaker: 'woman', ko: '네, 자주 하는 편이에요. 일주일에 네 번 수영해요.' }],
    scriptEn: 'Man: Do you exercise often? Woman: Yes, I do so rather often. I swim four times a week.',
    choices: ['매일', '일주일에 네 번', '일주일에 한 번', '한 달에 네 번'], correctChoiceId: 'b',
    explanation: '일주일에 네 번 수영해요: four times a week.',
  }),
  l({
    id: 'ch33-l005', conceptId: 'vocabulary.workplace-atmosphere',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '일이 너무 많아서 힘들어요.' }],
    scriptEn: 'I have too much work, so I’m having a hard time.',
    choices: ['네, 축하해요.', '아니요, 저는 안 가요.', '네, 정말 재미있어요.', '힘내세요. 제가 도와줄게요.'], correctChoiceId: 'd',
    explanation: 'She is having a hard time. The best reply cheers her up and offers help.',
  }),
  l({
    id: 'ch33-l006', conceptId: 'vocabulary.colleague-relationships',
    promptEn: 'Listen. Why is the woman angry?',
    script: [{ speaker: 'man', ko: '왜 화가 났어요?' }, { speaker: 'woman', ko: '동생이 자꾸 제 옷을 입어요. 물어보지도 않고요.' }],
    scriptEn: 'Man: Why are you angry? Woman: My younger sibling keeps wearing my clothes. Without even asking.',
    choices: ['동생이 옷을 버려서', '동생이 옷을 자꾸 입어서', '동생이 옷을 안 사 줘서', '동생이 소리를 질러서'], correctChoiceId: 'b',
    explanation: '동생이 자꾸 제 옷을 입어요: her sibling keeps wearing her clothes.',
  }),
  l({
    id: 'ch33-l007', conceptId: 'culture.company-dinner',
    promptEn: 'Listen. When is the company dinner?',
    script: [{ speaker: 'woman', ko: '회식이 목요일이에요?' }, { speaker: 'man', ko: '아니요, 금요일로 바뀌었어요. 일곱 시에 만나요.' }],
    scriptEn: 'Woman: Is the company dinner on Thursday? Man: No, it was changed to Friday. We meet at 7.',
    choices: ['수요일', '목요일', '금요일', '토요일'], correctChoiceId: 'c',
    explanation: '금요일로 바뀌었어요: it moved to Friday.',
  }),
  l({
    id: 'ch33-l008', conceptId: 'grammar.neun-pyeonida',
    promptEn: 'Listen. What does the man think of the restaurant?',
    script: [{ speaker: 'woman', ko: '회사 앞 식당은 어때요?' }, { speaker: 'man', ko: '맛있는데 좀 비싼 편이에요.' }],
    scriptEn: 'Woman: How is the restaurant in front of the company? Man: It’s good, but rather expensive.',
    choices: ['맛있지만 비싸요.', '싸지만 맛없어요.', '싸고 맛있어요.', '비싸고 맛없어요.'], correctChoiceId: 'a',
    explanation: '맛있는데 좀 비싼 편이에요: tasty but rather expensive.',
  }),
]
