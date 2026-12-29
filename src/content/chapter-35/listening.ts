import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 35 (workplace and warehouse management, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch35')

export const chapter35Listening: ListeningItem[] = [
  l({
    id: 'ch35-l001', conceptId: 'vocabulary.workplace-upkeep',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '쓰레기가 많네요. 누가 버릴까요?' }, { speaker: 'man', ko: '제가 버리고 올게요. 바닥 좀 쓸어 주세요.' }],
    scriptEn: 'Woman: There’s a lot of trash. Who will throw it away? Man: I’ll take it out. Please sweep the floor.',
    choices: ['바닥을 쓸어요.', '창문을 닦아요.', '도구를 정리해요.', '쓰레기를 버려요.'], correctChoiceId: 'd',
    explanation: '제가 버리고 올게요: the man takes out the trash. He asks the woman to sweep.',
  }),
  l({
    id: 'ch35-l002', conceptId: 'vocabulary.warehouse-management',
    promptEn: 'Listen. Where should the boxes go?',
    script: [{ speaker: 'man', ko: '이 상자들은 어디로 옮길까요?' }, { speaker: 'woman', ko: '물류 창고로 옮겨 주세요. 입구 오른쪽에 두면 돼요.' }],
    scriptEn: 'Man: Where should I move these boxes? Woman: Please move them to the logistics warehouse. You can put them to the right of the entrance.',
    choices: ['물류 창고', '냉장 창고', '사무실', '컨테이너'], correctChoiceId: 'a',
    explanation: '물류 창고로 옮겨 주세요: to the logistics warehouse.',
  }),
  l({
    id: 'ch35-l003', conceptId: 'grammar.eupsida',
    promptEn: 'Listen. What does the man suggest?',
    script: [{ speaker: 'woman', ko: '벌써 한 시간 일했네요.' }, { speaker: 'man', ko: '그럼 십 분만 쉽시다. 커피도 한잔 마시고요.' }],
    scriptEn: 'Woman: We’ve already worked for an hour. Man: Then let’s take a 10-minute break. And have a cup of coffee, too.',
    choices: ['집에 가요.', '십 분 쉬어요.', '점심을 먹어요.', '한 시간 더 일해요.'], correctChoiceId: 'b',
    explanation: '십 분만 쉽시다: let’s rest for just ten minutes.',
  }),
  l({
    id: 'ch35-l004', conceptId: 'grammar.eul-modifier',
    promptEn: 'Listen. What will the woman buy?',
    script: [{ speaker: 'man', ko: '뭘 사러 가요?' }, { speaker: 'woman', ko: '내일 산에서 마실 물하고 과일을 사려고요.' }],
    scriptEn: 'Man: What are you going to buy? Woman: I’m going to buy water to drink on the mountain tomorrow, and some fruit.',
    choices: ['물과 빵', '커피와 과일', '물과 과일', '우유와 과일'], correctChoiceId: 'c',
    explanation: '마실 물하고 과일: water and fruit.',
  }),
  l({
    id: 'ch35-l005', conceptId: 'vocabulary.workplace-upkeep',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '작업장에 냄새가 심하네요.' }],
    scriptEn: 'It smells bad in the workplace.',
    choices: ['네, 아주 조용해요.', '아니요, 도구가 없어요.', '네, 창문을 열어서 환기합시다.', '네, 바닥이 깨끗해요.'], correctChoiceId: 'c',
    explanation: 'For a bad smell, the reply suggests opening the window.',
  }),
  l({
    id: 'ch35-l006', conceptId: 'vocabulary.warehouse-management',
    promptEn: 'Listen. What is the temperature in the freezer warehouse now?',
    script: [{ speaker: 'woman', ko: '냉동 창고 온도가 몇 도예요?' }, { speaker: 'man', ko: '지금 영하 십팔 도예요. 괜찮아요.' }],
    scriptEn: 'Woman: What’s the temperature in the freezer warehouse? Man: It’s minus 18 degrees now. It’s fine.',
    choices: ['18℃', '-18℃', '-8℃', '8℃'], correctChoiceId: 'b',
    explanation: '영하 십팔 도 is 18 degrees below zero.',
  }),
  l({
    id: 'ch35-l007', conceptId: 'grammar.eul-modifier',
    promptEn: 'Listen. Who will manage the warehouse from next week?',
    script: [{ speaker: 'man', ko: '다음 주부터 창고를 관리할 사람이 누구예요?' }, { speaker: 'woman', ko: '수진 씨예요. 민호 씨는 다른 팀으로 가요.' }],
    scriptEn: 'Man: Who will manage the warehouse from next week? Woman: It’s Sujin. Minho is moving to another team.',
    choices: ['수진', '민호', '반장님', '아직 몰라요.'], correctChoiceId: 'a',
    explanation: '수진 씨예요: Sujin is the person who will manage it.',
  }),
  l({
    id: 'ch35-l008', conceptId: 'vocabulary.warehouse-management',
    promptEn: 'Listen. Why does the woman want to move the materials?',
    script: [{ speaker: 'man', ko: '왜 자재를 안으로 옮겨요?' }, { speaker: 'woman', ko: '저녁에 비가 온다고 해요. 젖으면 안 되잖아요.' }],
    scriptEn: 'Man: Why are you moving the materials inside? Woman: They say it will rain this evening. They mustn’t get wet, you know.',
    choices: ['창고가 더러워서', '자재가 무거워서', '재고가 많아서', '비가 올 거라서'], correctChoiceId: 'd',
    explanation: '저녁에 비가 온다고 해요: rain is coming, so the materials go inside.',
  }),
]
