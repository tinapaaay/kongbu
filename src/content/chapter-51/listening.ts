import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 51 (hotel work, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch51')

export const chapter51Listening: ListeningItem[] = [
  l({
    id: 'ch51-l001', conceptId: 'grammar.atdaga',
    promptEn: 'Listen. Why did the man come back?',
    script: [{ speaker: 'woman', ko: '왜 다시 왔어요?' }, { speaker: 'man', ko: '회사에 갔다가 지갑을 두고 와서 돌아왔어요.' }],
    scriptEn: 'Woman: Why did you come back? Man: I went to work, but I’d left my wallet here, so I came back.',
    choices: ['몸이 아파서', '길이 막혀서', '지갑을 가지러', '회의가 끝나서'], correctChoiceId: 'c',
    explanation: '지갑을 두고 와서 돌아왔어요: he left his wallet.',
  }),
  l({
    id: 'ch51-l002', conceptId: 'grammar.banmal',
    promptEn: 'Listen. When will the two friends meet?',
    script: [{ speaker: 'man', ko: '지은아, 우리 언제 만날까?' }, { speaker: 'woman', ko: '토요일은 바빠. 일요일 두 시에 만나자.' }],
    scriptEn: 'Man: Jieun, when shall we meet? Woman: I’m busy on Saturday. Let’s meet on Sunday at two.',
    choices: ['일요일 2시', '토요일 2시', '일요일 12시', '토요일 12시'], correctChoiceId: 'a',
    explanation: '일요일 두 시에 만나자: Sunday at two.',
  }),
  l({
    id: 'ch51-l003', conceptId: 'vocabulary.hotel-supplies',
    promptEn: 'Listen. What does the guest need?',
    script: [{ speaker: 'woman', ko: '여보세요? 여기 오백이 호인데요. 수건 두 장만 더 주세요.' }, { speaker: 'man', ko: '네, 바로 가져다 드리겠습니다.' }],
    scriptEn: 'Woman: Hello? This is room 502. Could I have two more towels? Man: Yes, we’ll bring them right away.',
    choices: ['물 두 병', '비누 두 개', '슬리퍼', '수건 두 장'], correctChoiceId: 'd',
    explanation: '수건 두 장만 더 주세요: two more towels.',
  }),
  l({
    id: 'ch51-l004', conceptId: 'vocabulary.room-cleaning',
    promptEn: 'Listen. What is wrong in the room?',
    script: [{ speaker: 'man', ko: '여기 침대 시트에 얼룩이 있어요.' }, { speaker: 'woman', ko: '죄송합니다. 새 시트로 교체해 드리겠습니다.' }],
    scriptEn: 'Man: There’s a stain on the bed sheet here. Woman: I’m sorry. We’ll change it for a new one.',
    choices: ['전등이 안 켜져요.', '시트가 더러워요.', '리모컨이 없어요.', '방이 추워요.'], correctChoiceId: 'b',
    explanation: '시트에 얼룩이 있어요: the sheet has a stain.',
  }),
  l({
    id: 'ch51-l005', conceptId: 'grammar.banmal',
    promptEn: 'Listen to your friend. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '배고프다. 우리 뭐 먹을래?' }],
    scriptEn: 'I’m hungry. What do you want to eat?',
    choices: ['네, 드십시오.', '피자 먹자!', '안녕히 가세요.', '네, 어제 갔습니다.'], correctChoiceId: 'b',
    explanation: 'Your friend uses casual speech, so answer the same way: 피자 먹자!',
  }),
  l({
    id: 'ch51-l006', conceptId: 'grammar.atdaga',
    promptEn: 'Listen. What did the woman do with the shoes?',
    script: [{ speaker: 'man', ko: '어제 산 신발은 어디 있어요?' }, { speaker: 'woman', ko: '샀다가 작아서 바꿨어요. 이게 새로 바꾼 거예요.' }],
    scriptEn: 'Man: Where are the shoes you bought yesterday? Woman: I bought them, but they were too small, so I exchanged them. These are the new ones.',
    choices: ['친구에게 줬어요.', '잃어버렸어요.', '버렸어요.', '다른 것으로 바꿨어요.'], correctChoiceId: 'd',
    explanation: '샀다가 작아서 바꿨어요: she exchanged them.',
  }),
  l({
    id: 'ch51-l007', conceptId: 'vocabulary.room-cleaning',
    promptEn: 'Listen. What should the man do first?',
    script: [{ speaker: 'man', ko: '방에 들어가서 뭐부터 해요?' }, { speaker: 'woman', ko: '창문을 먼저 열고 그다음에 시트를 교체하세요.' }],
    scriptEn: 'Man: What do I do first in the room? Woman: Open the window first, and then change the sheets.',
    choices: ['창문을 열어요.', '시트를 바꿔요.', '쓰레기를 주워요.', '불을 꺼요.'], correctChoiceId: 'a',
    explanation: '창문을 먼저 열고: open the window first.',
  }),
  l({
    id: 'ch51-l008', conceptId: 'culture.tourist-spots',
    promptEn: 'Listen. Where did the man go on his trip?',
    script: [{ speaker: 'woman', ko: '휴가 때 제주도에 갔어요?' }, { speaker: 'man', ko: '아니요, 비행기 표가 없어서 경주에 갔다 왔어요. 불국사가 멋있었어요.' }],
    scriptEn: 'Woman: Did you go to Jeju Island on your vacation? Man: No, there were no plane tickets, so I went to Gyeongju. Bulguksa Temple was wonderful.',
    choices: ['제주도', '부산', '경주', '전주'], correctChoiceId: 'c',
    explanation: '경주에 갔다 왔어요: he went to Gyeongju.',
  }),
]
