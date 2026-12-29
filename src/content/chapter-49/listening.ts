import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 49 (mining, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch49')

export const chapter49Listening: ListeningItem[] = [
  l({
    id: 'ch49-l001', conceptId: 'grammar.neurago',
    promptEn: 'Listen. Why didn’t the man answer the phone?',
    script: [{ speaker: 'woman', ko: '아까 왜 전화를 안 받았어요?' }, { speaker: 'man', ko: '미안해요. 운전하느라고 못 받았어요.' }],
    scriptEn: 'Woman: Why didn’t you answer the phone earlier? Man: Sorry. I was driving, so I couldn’t answer.',
    choices: ['자고 있어서', '운전하고 있어서', '일하고 있어서', '전화가 고장 나서'], correctChoiceId: 'b',
    explanation: '운전하느라고 못 받았어요: he was driving.',
  }),
  l({
    id: 'ch49-l002', conceptId: 'grammar.deon-modifier',
    promptEn: 'Listen. What is the woman looking for?',
    script: [{ speaker: 'man', ko: '뭘 찾아요?' }, { speaker: 'woman', ko: '제가 읽던 책이 안 보여요. 책상 위에 있었는데요.' }],
    scriptEn: 'Man: What are you looking for? Woman: I can’t find the book I was reading. It was on the desk.',
    choices: ['쓰던 펜', '마시던 커피', '새로 산 책', '읽던 책'], correctChoiceId: 'd',
    explanation: '제가 읽던 책이 안 보여요: the book she was reading.',
  }),
  l({
    id: 'ch49-l003', conceptId: 'vocabulary.tunnel-facilities',
    promptEn: 'Listen. Where should the man go?',
    script: [{ speaker: 'man', ko: '선탄장이 어디예요?' }, { speaker: 'woman', ko: '갱구 왼쪽에 있는 건물이에요. 노란색 문이에요.' }],
    scriptEn: 'Man: Where is the coal washery? Woman: It’s the building to the left of the tunnel entrance. It has a yellow door.',
    choices: ['왼쪽 건물', '오른쪽 건물', '갱도 안', '식당 옆'], correctChoiceId: 'a',
    explanation: '갱구 왼쪽에 있는 건물이에요: the building on the left.',
  }),
  l({
    id: 'ch49-l004', conceptId: 'vocabulary.mining-transport',
    promptEn: 'Listen. What does the man have to bring?',
    script: [{ speaker: 'woman', ko: '석탄 덩어리가 너무 커요. 함마 좀 가져와 주세요.' }, { speaker: 'man', ko: '네, 금방 가져올게요.' }],
    scriptEn: 'Woman: The lumps of coal are too big. Please bring the sledgehammer. Man: Sure, I’ll bring it right away.',
    choices: ['착암기', '레일', '함마', '컨베이어'], correctChoiceId: 'c',
    explanation: '함마 좀 가져와 주세요: the sledgehammer.',
  }),
  l({
    id: 'ch49-l005', conceptId: 'grammar.neurago',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '얼굴이 피곤해 보여요. 어제 뭐 했어요?' }],
    scriptEn: 'You look tired. What did you do yesterday?',
    choices: ['네, 피곤하느라고 봤어요.', '아니요, 내일 이사해요.', '얼굴이 예쁘네요.', '이사 준비를 하느라고 늦게 잤어요.'], correctChoiceId: 'd',
    explanation: 'The reply explains why the person is tired: getting ready to move.',
  }),
  l({
    id: 'ch49-l006', conceptId: 'vocabulary.mining-transport',
    promptEn: 'Listen. When will the blasting start?',
    script: [{ speaker: 'man', ko: '발파는 언제 해요?' }, { speaker: 'woman', ko: '두 시에 할 거예요. 한 시 반까지 모두 나가야 돼요.' }],
    scriptEn: 'Man: When is the blasting? Woman: At two o’clock. Everyone has to be out by 1:30.',
    choices: ['1:00', '2:00', '1:30', '2:30'], correctChoiceId: 'b',
    explanation: '두 시에 할 거예요: two o’clock. 1:30 is when everyone must leave.',
  }),
  l({
    id: 'ch49-l007', conceptId: 'grammar.deon-modifier',
    promptEn: 'Listen. Whose bicycle was it before?',
    script: [{ speaker: 'woman', ko: '자전거 샀어요?' }, { speaker: 'man', ko: '아니요, 형이 타던 거예요. 형이 차를 사서 저한테 줬어요.' }],
    scriptEn: 'Woman: Did you buy a bicycle? Man: No, it’s the one my older brother used to ride. He bought a car, so he gave it to me.',
    choices: ['형', '동생', '친구', '아버지'], correctChoiceId: 'a',
    explanation: '형이 타던 거예요: his older brother used to ride it.',
  }),
  l({
    id: 'ch49-l008', conceptId: 'culture.connecting-wires',
    promptEn: 'Listen. What should the woman wear?',
    script: [{ speaker: 'woman', ko: '전선을 정리해도 돼요?' }, { speaker: 'man', ko: '네, 전원은 껐어요. 하지만 안전 장갑을 꼭 끼세요.' }],
    scriptEn: 'Woman: Is it okay to tidy the wires? Man: Yes, the power is off. But be sure to wear safety gloves.',
    choices: ['안전모', '마스크', '안전 장갑', '보안경'], correctChoiceId: 'c',
    explanation: '안전 장갑을 꼭 끼세요: safety gloves.',
  }),
]
