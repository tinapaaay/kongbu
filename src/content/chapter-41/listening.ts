import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 41 (textile manufacturing, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch41')

export const chapter41Listening: ListeningItem[] = [
  l({
    id: 'ch41-l001', conceptId: 'grammar.geona',
    promptEn: 'Listen. What does the woman do on her days off?',
    script: [{ speaker: 'man', ko: '쉬는 날에는 보통 뭐 해요?' }, { speaker: 'woman', ko: '집에서 요리하거나 친구하고 등산을 가요.' }],
    scriptEn: 'Man: What do you usually do on your days off? Woman: I cook at home or go hiking with a friend.',
    choices: ['혼자 여행을 가요.', '요리하거나 등산해요.', '요리를 배우러 가요.', '집에서 잠만 자요.'], correctChoiceId: 'b',
    explanation: '요리하거나 등산을 가요: she cooks or goes hiking.',
  }),
  l({
    id: 'ch41-l002', conceptId: 'vocabulary.yarn-storage',
    promptEn: 'Listen. What problem does the man have?',
    script: [{ speaker: 'woman', ko: '방에 무슨 문제가 있어요?' }, { speaker: 'man', ko: '네, 너무 건조해서 목이 아파요.' }],
    scriptEn: 'Woman: Is there a problem with the room? Man: Yes, it’s so dry that my throat hurts.',
    choices: ['방이 추워요.', '방에 벌레가 있어요.', '방이 습해요.', '방이 건조해요.'], correctChoiceId: 'd',
    explanation: '너무 건조해서 목이 아파요: the room is too dry.',
  }),
  l({
    id: 'ch41-l003', conceptId: 'grammar.aya-eoya',
    promptEn: 'Listen. What does the man need to go in?',
    script: [{ speaker: 'man', ko: '여기에 그냥 들어가도 돼요?' }, { speaker: 'woman', ko: '아니요, 출입증이 있어야 들어갈 수 있어요.' }],
    scriptEn: 'Man: Can I just go in here? Woman: No, you can go in only if you have an entry pass.',
    choices: ['출입증', '신분증', '돈', '안전모'], correctChoiceId: 'a',
    explanation: '출입증이 있어야 들어갈 수 있어요: an entry pass is needed.',
  }),
  l({
    id: 'ch41-l004', conceptId: 'vocabulary.dyeing-process',
    promptEn: 'Listen. What color will the shirt be?',
    script: [{ speaker: 'man', ko: '이 흰 셔츠를 왜 염색해요?' }, { speaker: 'woman', ko: '커피를 쏟았어요. 그래서 검은색으로 염색하려고 해요.' }],
    scriptEn: 'Man: Why are you dyeing this white shirt? Woman: I spilled coffee on it, so I’m going to dye it black.',
    choices: ['흰색', '커피색', '검은색', '파란색'], correctChoiceId: 'c',
    explanation: '검은색으로 염색하려고 해요: black.',
  }),
  l({
    id: 'ch41-l005', conceptId: 'grammar.aya-eoya',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '공항에 몇 시까지 가야 돼요?' }],
    scriptEn: 'By what time do we have to be at the airport?',
    choices: ['네, 공항이 아주 커요.', '공항에서 친구를 만났어요.', '비행기가 빨라야 해요.', '여덟 시까지 가야 비행기를 탈 수 있어요.'], correctChoiceId: 'd',
    explanation: 'The question asks for a time. The reply gives the time and says why it matters.',
  }),
  l({
    id: 'ch41-l006', conceptId: 'vocabulary.dyeing-process',
    promptEn: 'Listen. What does the woman ask the man to do?',
    script: [{ speaker: 'woman', ko: '수건이 아직 젖었네요. 밖에서 좀 말려 줄래요?' }, { speaker: 'man', ko: '네, 지금 가지고 나갈게요.' }],
    scriptEn: 'Woman: The towels are still wet. Could you dry them outside? Man: Sure, I’ll take them out now.',
    choices: ['수건을 말려요.', '수건을 세탁해요.', '수건을 사요.', '수건을 염색해요.'], correctChoiceId: 'a',
    explanation: '밖에서 좀 말려 줄래요?: dry the towels outside.',
  }),
  l({
    id: 'ch41-l007', conceptId: 'vocabulary.yarn-storage',
    promptEn: 'Listen. How often does the man check the temperature?',
    script: [{ speaker: 'woman', ko: '창고 온도는 얼마나 자주 확인해요?' }, { speaker: 'man', ko: '아침과 저녁에 한 번씩 확인하고 관리 대장에 써요.' }],
    scriptEn: 'Woman: How often do you check the warehouse temperature? Man: I check it once in the morning and once in the evening and write it in the log.',
    choices: ['한 시간에 한 번', '하루에 한 번', '하루에 두 번', '일주일에 두 번'], correctChoiceId: 'c',
    explanation: '아침과 저녁에 한 번씩: once in the morning and once in the evening, so twice a day.',
  }),
  l({
    id: 'ch41-l008', conceptId: 'culture.textile-fashion',
    promptEn: 'Listen. Why does the woman like Korean clothes?',
    script: [{ speaker: 'man', ko: '한국 옷을 자주 사네요.' }, { speaker: 'woman', ko: '네, 디자인이 예쁘고 편해서 좋아해요.' }],
    scriptEn: 'Man: You buy Korean clothes often. Woman: Yes, I like them because the designs are pretty and they’re comfortable.',
    choices: ['값이 싸서', '디자인이 예뻐서', '드라마를 좋아해서', '오래 입을 수 있어서'], correctChoiceId: 'b',
    explanation: '디자인이 예쁘고 편해서 좋아해요: she likes the design and the comfort.',
  }),
]
