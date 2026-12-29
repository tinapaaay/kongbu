import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 32 (company facilities, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch32')

export const chapter32Listening: ListeningItem[] = [
  l({
    id: 'ch32-l001', conceptId: 'vocabulary.dormitory',
    promptEn: 'Listen. Where is the kitchen?',
    script: [{ speaker: 'woman', ko: '조리실이 어디에 있어요?' }, { speaker: 'man', ko: '2층에 있어요. 계단 바로 옆이에요.' }],
    scriptEn: 'Woman: Where is the kitchen? Man: It’s on the 2nd floor. It’s right next to the stairs.',
    choices: ['세탁실 앞', '계단 옆', '출입문 앞', '관리인 방 옆'], correctChoiceId: 'b',
    explanation: '계단 바로 옆이에요: it is right next to the stairs.',
  }),
  l({
    id: 'ch32-l002', conceptId: 'grammar.janayo',
    promptEn: 'Listen. Why is the woman going to exercise?',
    script: [{ speaker: 'man', ko: '오늘도 운동하러 가요?' }, { speaker: 'woman', ko: '네, 다음 주에 축구 경기가 있잖아요. 연습해야 돼요.' }],
    scriptEn: 'Man: Are you going to exercise today too? Woman: Yes, there’s a soccer game next week, you know. I have to practice.',
    choices: ['기분이 안 좋아서', '친구를 만나려고', '시간이 많아서', '축구 경기가 있어서'], correctChoiceId: 'd',
    explanation: '다음 주에 축구 경기가 있잖아요 gives a reason the man already knows.',
  }),
  l({
    id: 'ch32-l003', conceptId: 'vocabulary.company-cafeteria',
    promptEn: 'Listen. How do you pay for a meal ticket?',
    script: [{ speaker: 'man', ko: '식권은 어떻게 사요?' }, { speaker: 'woman', ko: '저 기계에서 사세요. 현금은 안 되고 카드만 돼요.' }],
    scriptEn: 'Man: How do I buy a meal ticket? Woman: Buy it from that machine. It doesn’t take cash, only cards.',
    choices: ['카드로 사요.', '현금으로 사요.', '상품권으로 사요.', '돈을 안 내요.'], correctChoiceId: 'a',
    explanation: '현금은 안 되고 카드만 돼요: only cards work.',
  }),
  l({
    id: 'ch32-l004', conceptId: 'grammar.a-eo-nota',
    promptEn: 'Listen. What did the man already do?',
    script: [{ speaker: 'woman', ko: '저녁을 만들까요?' }, { speaker: 'man', ko: '괜찮아요. 제가 벌써 밥하고 국을 만들어 놓았어요.' }],
    scriptEn: 'Woman: Shall we make dinner? Man: It’s okay. I’ve already made rice and soup.',
    choices: ['식당을 예약했어요.', '도시락을 샀어요.', '저녁을 준비했어요.', '설거지를 했어요.'], correctChoiceId: 'c',
    explanation: '밥하고 국을 만들어 놓았어요: dinner is made and ready.',
  }),
  l({
    id: 'ch32-l005', conceptId: 'vocabulary.dormitory',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '여기에서 전화해도 돼요?' }],
    scriptEn: 'Is it okay to make a phone call here?',
    choices: ['네, 전화번호가 있어요.', '아니요, 휴대폰을 샀어요.', '아니요, 복도에서 하세요.', '네, 어제 전화했어요.'], correctChoiceId: 'c',
    explanation: 'She asks for permission. The reply says no and tells her where to call: in the hallway.',
  }),
  l({
    id: 'ch32-l006', conceptId: 'vocabulary.dormitory',
    promptEn: 'Listen. From what time can you use the shower room in the morning?',
    script: [{ speaker: 'man', ko: '샤워실은 언제 쓸 수 있어요?' }, { speaker: 'woman', ko: '아침 여섯 시부터 밤 열한 시까지 쓸 수 있어요.' }],
    scriptEn: 'Man: When can I use the shower room? Woman: You can use it from 6 in the morning until 11 at night.',
    choices: ['6시', '7시', '9시', '11시'], correctChoiceId: 'a',
    explanation: '아침 여섯 시부터: from six in the morning.',
  }),
  l({
    id: 'ch32-l007', conceptId: 'vocabulary.company-cafeteria',
    promptEn: 'Listen. What will the woman eat for lunch?',
    script: [{ speaker: 'man', ko: '오늘 구내식당에 비빔밥이 나와요. 같이 갈까요?' }, { speaker: 'woman', ko: '미안해요. 저는 도시락을 가져왔어요.' }],
    scriptEn: 'Man: They have bibimbap in the cafeteria today. Shall we go together? Woman: Sorry. I brought a lunchbox.',
    choices: ['비빔밥', '라면', '불고기', '도시락'], correctChoiceId: 'd',
    explanation: '도시락을 가져왔어요: she brought her own lunch.',
  }),
  l({
    id: 'ch32-l008', conceptId: 'culture.shared-facilities',
    promptEn: 'Listen. What should the man do next time?',
    script: [{ speaker: 'woman', ko: '휴게실에 아무도 없는데 불이 켜져 있어요.' }, { speaker: 'man', ko: '미안해요. 다음에는 꼭 끌게요.' }],
    scriptEn: 'Woman: There’s no one in the lounge, but the light is on. Man: Sorry. Next time I’ll be sure to turn it off.',
    choices: ['창문을 열어요.', '불을 꺼요.', '휴게실을 청소해요.', '문을 닫아요.'], correctChoiceId: 'b',
    explanation: '다음에는 꼭 끌게요: he promises to turn off the light.',
  }),
]
