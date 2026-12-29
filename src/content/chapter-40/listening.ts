import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 40 (plastic and rubber molding, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch40')

export const chapter40Listening: ListeningItem[] = [
  l({
    id: 'ch40-l001', conceptId: 'grammar.neun-daesine',
    promptEn: 'Listen. What will the woman do this weekend?',
    script: [{ speaker: 'man', ko: '이번 주말에 부산에 가요?' }, { speaker: 'woman', ko: '아니요, 부산에 가는 대신에 집에서 쉬려고 해요.' }],
    scriptEn: 'Man: Are you going to Busan this weekend? Woman: No, I’m going to rest at home instead of going to Busan.',
    choices: ['부산에 가요.', '일을 해요.', '친구를 만나요.', '집에서 쉬어요.'], correctChoiceId: 'd',
    explanation: '부산에 가는 대신에 집에서 쉬려고 해요: she will rest at home.',
  }),
  l({
    id: 'ch40-l002', conceptId: 'vocabulary.mixing-measuring',
    promptEn: 'Listen. How long is the table?',
    script: [{ speaker: 'man', ko: '이 테이블 길이가 얼마예요?' }, { speaker: 'woman', ko: '줄자로 재 보니까 백이십 센티미터예요.' }],
    scriptEn: 'Man: How long is this table? Woman: I measured it with a tape measure, and it’s 120 centimeters.',
    choices: ['102cm', '120cm', '200cm', '210cm'], correctChoiceId: 'b',
    explanation: '백이십 센티미터예요: 120 centimeters.',
  }),
  l({
    id: 'ch40-l003', conceptId: 'vocabulary.product-defects',
    promptEn: 'Listen. What is wrong with the product?',
    script: [{ speaker: 'woman', ko: '이 제품에 무슨 문제가 있어요?' }, { speaker: 'man', ko: '여기를 보세요. 가운데가 휘었어요.' }],
    scriptEn: 'Woman: What’s wrong with this product? Man: Look here. It’s bent in the middle.',
    choices: ['휘었어요.', '깨졌어요.', '검은 점이 있어요.', '검은 줄이 있어요.'], correctChoiceId: 'a',
    explanation: '가운데가 휘었어요: the middle is bent.',
  }),
  l({
    id: 'ch40-l004', conceptId: 'grammar.na-boda',
    promptEn: 'Listen. What does the man guess?',
    script: [{ speaker: 'woman', ko: '저 가게 앞에 사람들이 줄을 서 있어요.' }, { speaker: 'man', ko: '오늘 할인을 하나 봐요. 우리도 가 볼까요?' }],
    scriptEn: 'Woman: People are lined up in front of that store. Man: They must be having a sale today. Shall we go too?',
    choices: ['가게가 문을 닫아요.', '가게가 새로 생겨요.', '오늘 물건값이 싸요.', '가게에 물건이 없어요.'], correctChoiceId: 'c',
    explanation: '할인을 하나 봐요: he guesses that there is a sale, so prices are lower.',
  }),
  l({
    id: 'ch40-l005', conceptId: 'vocabulary.product-defects',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '압력이 너무 높은가 봐요.' }],
    scriptEn: 'The pressure seems to be too high.',
    choices: ['그럼 압력을 높입시다.', '그럼 압력을 좀 낮출게요.', '네, 제품이 예쁘네요.', '아니요, 저는 안 피곤해요.'], correctChoiceId: 'b',
    explanation: 'If the pressure is too high, the right action is to lower it.',
  }),
  l({
    id: 'ch40-l006', conceptId: 'grammar.na-boda',
    promptEn: 'Listen. Why does the woman think Sujin is sick?',
    script: [{ speaker: 'man', ko: '수진 씨가 안 보이네요.' }, { speaker: 'woman', ko: '아까 약을 먹고 일찍 집에 갔어요. 많이 아픈가 봐요.' }],
    scriptEn: 'Man: I don’t see Sujin. Woman: Sujin took some medicine earlier and went home early. It seems Sujin is quite sick.',
    choices: ['수진 씨가 전화해서', '수진 씨가 병원에서 일해서', '수진 씨가 어제 안 와서', '수진 씨가 약을 먹고 일찍 가서'], correctChoiceId: 'd',
    explanation: 'She saw Sujin take medicine and leave early. That is the sign for 아픈가 봐요.',
  }),
  l({
    id: 'ch40-l007', conceptId: 'vocabulary.mixing-measuring',
    promptEn: 'Listen. What should the man do first?',
    script: [{ speaker: 'man', ko: '이제 재료를 섞을까요?' }, { speaker: 'woman', ko: '잠깐만요. 섞기 전에 저울로 무게를 재야 돼요.' }],
    scriptEn: 'Man: Shall I mix the ingredients now? Woman: Wait a moment. You have to weigh them on the scale before mixing.',
    choices: ['재료를 사요.', '재료를 섞어요.', '무게를 재요.', '저울을 청소해요.'], correctChoiceId: 'c',
    explanation: '섞기 전에 저울로 무게를 재야 돼요: weigh first, then mix.',
  }),
  l({
    id: 'ch40-l008', conceptId: 'culture.ecofriendly-energy',
    promptEn: 'Listen. How does the man go to work these days?',
    script: [{ speaker: 'woman', ko: '요즘도 차로 출근해요?' }, { speaker: 'man', ko: '아니요, 환경을 생각해서 차 대신에 자전거를 타요.' }],
    scriptEn: 'Woman: Do you still go to work by car these days? Man: No, I ride a bicycle instead of driving, for the environment.',
    choices: ['자전거로', '차로', '버스로', '걸어서'], correctChoiceId: 'a',
    explanation: '차 대신에 자전거를 타요: a bicycle instead of the car.',
  }),
]
