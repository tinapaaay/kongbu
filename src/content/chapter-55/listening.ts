import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 55 (safety equipment, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch55')

export const chapter55Listening: ListeningItem[] = [
  l({
    id: 'ch55-l001', conceptId: 'grammar.eul-tenikka',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '우리 뭐부터 할까요?' }, { speaker: 'man', ko: '제가 책상을 옮길 테니까 수진 씨는 바닥을 쓸어 주세요.' }],
    scriptEn: 'Woman: What shall we do first? Man: I’ll move the desks, so please sweep the floor, Sujin.',
    choices: ['바닥을 쓸어요.', '창문을 닦아요.', '책상을 옮겨요.', '커피를 사 와요.'], correctChoiceId: 'c',
    explanation: '제가 책상을 옮길 테니까: he will move the desks.',
  }),
  l({
    id: 'ch55-l002', conceptId: 'grammar.neun-daero',
    promptEn: 'Listen. How did the woman find the place?',
    script: [{ speaker: 'man', ko: '찾아오기 힘들지 않았어요?' }, { speaker: 'woman', ko: '아니요, 알려 주신 대로 왔더니 금방 찾았어요.' }],
    scriptEn: 'Man: Wasn’t it hard to find this place? Woman: No, I came just the way you told me and found it right away.',
    choices: ['택시 기사에게 물어봐서', '남자가 알려 준 대로 와서', '지도를 사서', '친구와 같이 와서'], correctChoiceId: 'b',
    explanation: '알려 주신 대로 왔더니: she came the way he told her.',
  }),
  l({
    id: 'ch55-l003', conceptId: 'vocabulary.safety-equipment',
    promptEn: 'Listen. What does the man have to put on?',
    script: [{ speaker: 'woman', ko: '안전모는 썼는데 안전화는요?' }, { speaker: 'man', ko: '아, 깜빡했어요. 지금 신을게요.' }],
    scriptEn: 'Woman: You have your helmet on, but what about your safety shoes? Man: Oh, I forgot. I’ll put them on now.',
    choices: ['안전화', '안전모', '장갑', '마스크'], correctChoiceId: 'a',
    explanation: 'She asks about 안전화, and he says 지금 신을게요.',
  }),
  l({
    id: 'ch55-l004', conceptId: 'vocabulary.hygiene-equipment',
    promptEn: 'Listen. What is the woman looking for?',
    script: [{ speaker: 'woman', ko: '위생장갑이 다 떨어졌네요. 더 있어요?' }, { speaker: 'man', ko: '네, 창고에 한 상자 있어요. 가져다 드릴게요.' }],
    scriptEn: 'Woman: We’ve run out of sanitary gloves. Are there any more? Man: Yes, there’s a box in the storeroom. I’ll bring it.',
    choices: ['위생모', '위생복', '마스크', '위생장갑'], correctChoiceId: 'd',
    explanation: '위생장갑이 다 떨어졌네요: sanitary gloves.',
  }),
  l({
    id: 'ch55-l005', conceptId: 'grammar.eul-tenikka',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '오늘 저녁에 비가 많이 올 테니까 일찍 들어가세요.' }],
    scriptEn: 'It’ll probably rain a lot this evening, so go home early.',
    choices: ['네, 비가 왔어요.', '네, 그렇게 할게요. 고마워요.', '아니요, 비가 늦어요.', '어제 일찍 잤어요.'], correctChoiceId: 'b',
    explanation: 'The man gives advice, so thank him and agree.',
  }),
  l({
    id: 'ch55-l006', conceptId: 'grammar.neun-daero',
    promptEn: 'Listen. What happened with the trip?',
    script: [{ speaker: 'man', ko: '제주도 여행은 어땠어요?' }, { speaker: 'woman', ko: '비행기가 취소돼서 계획대로 못 갔어요. 다음 달에 가려고요.' }],
    scriptEn: 'Man: How was your trip to Jeju Island? Woman: The flight was cancelled, so we couldn’t go as planned. We’re going next month.',
    choices: ['재미있었어요.', '비가 왔어요.', '길을 잃었어요.', '못 갔어요.'], correctChoiceId: 'd',
    explanation: '계획대로 못 갔어요: they couldn’t go as planned.',
  }),
  l({
    id: 'ch55-l007', conceptId: 'vocabulary.hygiene-equipment',
    promptEn: 'Listen. Why does the man wear special gloves?',
    script: [{ speaker: 'woman', ko: '그 장갑은 두꺼워 보이네요.' }, { speaker: 'man', ko: '네, 여기는 아주 뜨거워서 보통 장갑을 끼면 화상을 입어요.' }],
    scriptEn: 'Woman: Those gloves look thick. Man: Yes, it’s so hot here that you’d get burned with ordinary gloves.',
    choices: ['뜨거워서', '추워서', '젖어서', '더러워서'], correctChoiceId: 'a',
    explanation: '여기는 아주 뜨거워서: because it’s very hot.',
  }),
  l({
    id: 'ch55-l008', conceptId: 'culture.mandatory-signs',
    promptEn: 'Listen. What does the sign tell people to do?',
    script: [{ speaker: 'man', ko: '계단에 있는 저 파란색 표지는 뭐예요?' }, { speaker: 'woman', ko: '손잡이를 꼭 잡으라는 뜻이에요.' }],
    scriptEn: 'Man: What is that blue sign on the stairs? Woman: It means to be sure to hold the handrail.',
    choices: ['뛰지 마세요.', '계단을 쓰지 마세요.', '손잡이를 잡으세요.', '한 줄로 서세요.'], correctChoiceId: 'c',
    explanation: '손잡이를 꼭 잡으라는 뜻: hold the handrail.',
  }),
]
