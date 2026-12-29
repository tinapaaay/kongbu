import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 36 (packaging and shipment, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch36')

export const chapter36Listening: ListeningItem[] = [
  l({
    id: 'ch36-l001', conceptId: 'vocabulary.packaging-loading',
    promptEn: 'Listen. What should the man put in the box?',
    script: [{ speaker: 'man', ko: '상자에 컵만 넣으면 돼요?' }, { speaker: 'woman', ko: '아니요, 깨질 수 있으니까 완충재도 같이 넣으세요.' }],
    scriptEn: 'Man: Do I just put the cups in the box? Woman: No, they could break, so put in cushioning material too.',
    choices: ['컵만', '라벨과 컵', '컵과 완충재', '밧줄과 완충재'], correctChoiceId: 'c',
    explanation: '완충재도 같이 넣으세요: cushioning material goes in with the cups.',
  }),
  l({
    id: 'ch36-l002', conceptId: 'vocabulary.shipment-management',
    promptEn: 'Listen. How many boxes will they ship today?',
    script: [{ speaker: 'woman', ko: '오늘 출하량이 얼마나 돼요?' }, { speaker: 'man', ko: '어제는 백 상자였는데 오늘은 백오십 상자예요.' }],
    scriptEn: 'Woman: How much are we shipping today? Man: Yesterday it was 100 boxes, but today it’s 150 boxes.',
    choices: ['100상자', '150상자', '50상자', '250상자'], correctChoiceId: 'b',
    explanation: '오늘은 백오십 상자예요: 150 boxes today. Yesterday was 100.',
  }),
  l({
    id: 'ch36-l003', conceptId: 'grammar.get-intention',
    promptEn: 'Listen. What will the man do now?',
    script: [{ speaker: 'woman', ko: '포장 기준서가 어디에 있어요?' }, { speaker: 'man', ko: '사무실에 있어요. 제가 바로 가져오겠습니다.' }],
    scriptEn: 'Woman: Where are the packaging instructions? Man: They’re in the office. I’ll bring them right away.',
    choices: ['포장 기준서를 가져와요.', '상자를 내려요.', '사무실을 청소해요.', '트럭을 운전해요.'], correctChoiceId: 'a',
    explanation: '제가 바로 가져오겠습니다: he will bring the instructions.',
  }),
  l({
    id: 'ch36-l004', conceptId: 'grammar.eun-past-modifier',
    promptEn: 'Listen. Who packed the box?',
    script: [{ speaker: 'man', ko: '이 상자는 누가 포장했어요?' }, { speaker: 'woman', ko: '수진 씨가 포장한 상자예요. 민호 씨는 라벨을 붙였어요.' }],
    scriptEn: 'Man: Who packed this box? Woman: It’s a box that Sujin packed. Minho attached the label.',
    choices: ['남자', '여자', '민호', '수진'], correctChoiceId: 'd',
    explanation: '수진 씨가 포장한 상자예요: Sujin packed it. Minho did the label.',
  }),
  l({
    id: 'ch36-l005', conceptId: 'vocabulary.shipment-management',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '오늘 정말 수고하셨습니다.' }],
    scriptEn: 'You worked really hard today.',
    choices: ['감사합니다. 내일 뵙겠습니다.', '네, 수량이 맞아요.', '아니요, 지게차가 없어요.', '네, 라벨을 붙이세요.'], correctChoiceId: 'a',
    explanation: '수고하셨습니다 is said at the end of work. Thank the person and say goodbye.',
  }),
  l({
    id: 'ch36-l006', conceptId: 'vocabulary.shipment-management',
    promptEn: 'Listen. What does the woman tell the man to be careful about?',
    script: [{ speaker: 'man', ko: '상자를 더 실어도 돼요?' }, { speaker: 'woman', ko: '안 돼요. 너무 무거우면 위험해요. 이 트럭은 일 톤까지만 실을 수 있어요.' }],
    scriptEn: 'Man: Can I load more boxes? Woman: No. It’s dangerous if it’s too heavy. This truck can only carry up to one ton.',
    choices: ['시간', '색깔', '온도', '중량'], correctChoiceId: 'd',
    explanation: '일 톤까지만 실을 수 있어요 is about weight: 중량.',
  }),
  l({
    id: 'ch36-l007', conceptId: 'grammar.eun-past-modifier',
    promptEn: 'Listen. Where are the labels?',
    script: [{ speaker: 'man', ko: '아까 받은 라벨을 어디에 뒀어요?' }, { speaker: 'woman', ko: '작업대 위에 놓았어요. 가위 옆에 있어요.' }],
    scriptEn: 'Man: Where did you put the labels we got earlier? Woman: I put them on the workbench. They’re next to the scissors.',
    choices: ['상자 안', '창고 앞', '작업대 위', '트럭 안'], correctChoiceId: 'c',
    explanation: '작업대 위에 놓았어요: they are on the workbench.',
  }),
  l({
    id: 'ch36-l008', conceptId: 'grammar.get-intention',
    promptEn: 'Listen. What does the woman think about the man?',
    script: [{ speaker: 'man', ko: '오늘 상자 이백 개를 혼자 옮겼어요.' }, { speaker: 'woman', ko: '와, 정말 힘들었겠어요. 좀 쉬세요.' }],
    scriptEn: 'Man: I moved 200 boxes by myself today. Woman: Wow, that must have been really hard. Get some rest.',
    choices: ['심심할 것 같아요.', '힘들었을 것 같아요.', '화가 난 것 같아요.', '바쁘지 않은 것 같아요.'], correctChoiceId: 'b',
    explanation: '힘들었겠어요 is a guess: it must have been hard.',
  }),
]
