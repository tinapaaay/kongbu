import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 56 (accidents and first aid, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch56')

export const chapter56Listening: ListeningItem[] = [
  l({
    id: 'ch56-l001', conceptId: 'grammar.eul-ppeonhada',
    promptEn: 'Listen. What happened to the woman?',
    script: [{ speaker: 'man', ko: '얼굴이 왜 그래요? 무슨 일 있었어요?' }, { speaker: 'woman', ko: '길을 건너다가 오토바이하고 부딪힐 뻔했어요. 다행히 안 다쳤어요.' }],
    scriptEn: 'Man: What’s wrong? Did something happen? Woman: I was almost hit by a motorcycle while crossing the street. Luckily, I wasn’t hurt.',
    choices: ['오토바이에 부딪혔어요.', '병원에 입원했어요.', '오토바이를 샀어요.', '사고가 날 뻔했어요.'], correctChoiceId: 'd',
    explanation: '부딪힐 뻔했어요: it nearly hit her but didn’t.',
  }),
  l({
    id: 'ch56-l002', conceptId: 'grammar.jamaja',
    promptEn: 'Listen. When did the man send the money?',
    script: [{ speaker: 'woman', ko: '돈은 언제 보냈어요?' }, { speaker: 'man', ko: '월급을 받자마자 보냈어요. 벌써 도착했을 거예요.' }],
    scriptEn: 'Woman: When did you send the money? Man: I sent it as soon as I got paid. It must have arrived already.',
    choices: ['월급을 받은 후에 바로', '월급을 받기 전에', '어제 저녁에', '다음 달에'], correctChoiceId: 'a',
    explanation: '월급을 받자마자 보냈어요: right after he was paid.',
  }),
  l({
    id: 'ch56-l003', conceptId: 'vocabulary.fire-safety-signs',
    promptEn: 'Listen. Where is the fire extinguisher?',
    script: [{ speaker: 'man', ko: '이 층에 소화기가 있어요?' }, { speaker: 'woman', ko: '네, 계단 옆 벽에 있어요. 빨간색이라서 금방 보여요.' }],
    scriptEn: 'Man: Is there a fire extinguisher on this floor? Woman: Yes, it’s on the wall next to the stairs. It’s red, so you’ll see it right away.',
    choices: ['화장실 앞', '사무실 안', '계단 옆', '엘리베이터 안'], correctChoiceId: 'c',
    explanation: '계단 옆 벽에 있어요: on the wall next to the stairs.',
  }),
  l({
    id: 'ch56-l004', conceptId: 'vocabulary.emergency-response',
    promptEn: 'Listen. What should the woman do?',
    script: [{ speaker: 'woman', ko: '저 사람이 갑자기 쓰러졌어요. 어떡하죠?' }, { speaker: 'man', ko: '제가 상태를 볼게요. 빨리 119에 신고해 주세요.' }],
    scriptEn: 'Woman: That person suddenly collapsed. What should we do? Man: I’ll check on them. Please call 119 quickly.',
    choices: ['물을 가져와요.', '119에 전화해요.', '사람을 옮겨요.', '사진을 찍어요.'], correctChoiceId: 'b',
    explanation: '빨리 119에 신고해 주세요: call 119.',
  }),
  l({
    id: 'ch56-l005', conceptId: 'grammar.eul-ppeonhada',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '가스 불을 켜 놓고 나갈 뻔했어요.' }],
    scriptEn: 'I almost went out with the gas on.',
    choices: ['불을 켜세요.', '네, 맛있었어요.', '가스가 비싸요.', '큰일 날 뻔했네요. 조심하세요.'], correctChoiceId: 'd',
    explanation: '큰일 날 뻔했네요 means “That was close!”',
  }),
  l({
    id: 'ch56-l006', conceptId: 'grammar.jamaja',
    promptEn: 'Listen. What happened right after they arrived?',
    script: [{ speaker: 'woman', ko: '바다에서 재미있게 놀았어요?' }, { speaker: 'man', ko: '아니요, 도착하자마자 비가 와서 그냥 돌아왔어요.' }],
    scriptEn: 'Woman: Did you have fun at the beach? Man: No, it rained as soon as we got there, so we just came back.',
    choices: ['길을 잃었어요.', '수영을 했어요.', '비가 왔어요.', '밥을 먹었어요.'], correctChoiceId: 'c',
    explanation: '도착하자마자 비가 와서: it rained as soon as they got there.',
  }),
  l({
    id: 'ch56-l007', conceptId: 'vocabulary.fire-safety-signs',
    promptEn: 'Listen. Why does the man need a bandage?',
    script: [{ speaker: 'man', ko: '반창고 좀 주세요. 종이에 손가락을 베였어요.' }, { speaker: 'woman', ko: '아이고, 피가 나네요. 여기 있어요.' }],
    scriptEn: 'Man: Could I have a bandage? I cut my finger on some paper. Woman: Oh no, it’s bleeding. Here you are.',
    choices: ['손을 데어서', '손가락을 베여서', '발목을 삐어서', '머리를 부딪혀서'], correctChoiceId: 'b',
    explanation: '종이에 손가락을 베였어요: he cut his finger on paper.',
  }),
  l({
    id: 'ch56-l008', conceptId: 'culture.emergency-signs',
    promptEn: 'Listen. What does the woman tell 119 first?',
    script: [{ speaker: 'man', ko: '네, 119입니다.' }, { speaker: 'woman', ko: '여기 한국시장 앞인데요. 사람이 다쳤어요. 빨리 와 주세요.' }],
    scriptEn: 'Man: 119, hello. Woman: I’m in front of Hanguk Market. Someone is hurt. Please come quickly.',
    choices: ['있는 곳', '이름', '다친 이유', '전화번호'], correctChoiceId: 'a',
    explanation: '여기 한국시장 앞인데요: she says where she is first.',
  }),
]
