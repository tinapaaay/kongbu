import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 23 (Post Office, issue #21). Original scripts using only grammar taught through Chapter 23;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch23')

export const chapter23Listening: ListeningItem[] = [
  l({
    id: 'ch23-l001', conceptId: 'vocabulary.postal-mail',
    promptEn: 'Listen. How long did the package take this time?',
    script: [{ speaker: 'woman', ko: '친구에게 소포를 보냈어요. 보통 이틀이 걸려요. 그런데 이번에는 나흘이 걸렸어요.' }],
    scriptEn: 'I sent a package to a friend. It usually takes two days. But this time it took four days.',
    choices: ['하루', '이틀', '사흘', '나흘'], correctChoiceId: 'd',
    explanation: '나흘 is four days. 이틀 (two days) is how long it usually takes.',
  }),
  l({
    id: 'ch23-l002', conceptId: 'vocabulary.post-office-tasks',
    promptEn: 'Listen. What will the man do now?',
    script: [{ speaker: 'woman', ko: '상자를 다 포장했어요?' }, { speaker: 'man', ko: '네, 다 했어요. 이제 주소를 쓸게요.' }],
    scriptEn: 'Woman: Have you finished packing the box? Man: Yes, all done. Now I’ll write the address.',
    choices: ['주소를 써요.', '상자를 포장해요.', '요금을 내요.', '무게를 재요.'], correctChoiceId: 'a',
    explanation: '이제 주소를 쓸게요 means “now I’ll write the address.” The box is already packed.',
  }),
  l({
    id: 'ch23-l003', conceptId: 'grammar.neunde-background',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '커피를 마시고 싶은데 같이 카페에 갈래요?' }],
    scriptEn: 'I’d like to drink some coffee. Do you want to go to a cafe together?',
    choices: ['아니요, 커피예요.', '어제 카페에 갔어요.', '네, 좋아요. 같이 가요.', '네, 커피가 비싸요.'], correctChoiceId: 'c',
    explanation: '마시고 싶은데 gives the background. The main point is the invitation, so accept or decline it.',
  }),
  l({
    id: 'ch23-l004', conceptId: 'grammar.jiyo-confirmation',
    promptEn: 'Listen. What is true about the woman’s home?',
    script: [{ speaker: 'man', ko: '집이 회사에서 가깝지요?' }, { speaker: 'woman', ko: '아니요, 좀 멀어요. 버스로 사십 분 걸려요.' }],
    scriptEn: 'Man: Your home is close to work, right? Woman: No, it’s a bit far. It takes forty minutes by bus.',
    choices: ['회사에서 가까워요.', '회사에서 멀어요.', '회사 안에 있어요.', '카페 옆에 있어요.'], correctChoiceId: 'b',
    explanation: 'He expects 가깝지요? to be right, but she answers 아니요, 좀 멀어요: it is a bit far.',
  }),
  l({
    id: 'ch23-l005', conceptId: 'grammar.jiyo-confirmation',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '오늘 일이 많았지요?' }],
    scriptEn: 'You had a lot of work today, didn’t you?',
    choices: ['네, 내일 만나요.', '아니요, 회사원이에요.', '네, 일을 찾고 있어요.', '네, 많았어요. 좀 피곤해요.'], correctChoiceId: 'd',
    explanation: '많았지요? checks that there was a lot of work. Agree with 네, 많았어요 and say how you feel.',
  }),
  l({
    id: 'ch23-l006', conceptId: 'vocabulary.post-office-tasks',
    promptEn: 'Listen. How heavy is the big box?',
    script: [{ speaker: 'woman', ko: '무게를 쟀어요. 작은 상자는 이 킬로그램이고 큰 상자는 오 킬로그램이에요.' }],
    scriptEn: 'I weighed them. The small box is two kilograms and the big box is five kilograms.',
    choices: ['이 킬로그램', '삼 킬로그램', '오 킬로그램', '칠 킬로그램'], correctChoiceId: 'c',
    explanation: '큰 상자는 오 킬로그램: the big box is five kilograms. The small one is two.',
  }),
  l({
    id: 'ch23-l007', conceptId: 'grammar.neunde-background',
    promptEn: 'Listen. What will the man do at the market?',
    script: [{ speaker: 'man', ko: '내일이 친구 생일인데 아직 선물을 못 샀어요. 그래서 지금 시장에 가요.' }],
    scriptEn: 'Tomorrow is my friend’s birthday, and I haven’t bought a present yet. So I’m going to the market now.',
    choices: ['친구를 만나요.', '선물을 사요.', '점심을 먹어요.', '옷을 바꿔요.'], correctChoiceId: 'b',
    explanation: '생일인데 sets the scene. He has not bought a present yet, so he will buy one.',
  }),
  l({
    id: 'ch23-l008', conceptId: 'culture.postal-services',
    promptEn: 'Listen. How did the woman send the clothes?',
    script: [{ speaker: 'woman', ko: '고향 친구에게 옷을 보냈어요. 배는 오래 걸려서 국제 특급 우편으로 보냈어요.' }],
    scriptEn: 'I sent clothes to a friend back home. Ships take a long time, so I sent them by international express mail.',
    choices: ['국제 특급 우편', '선박 우편', '등기 우편', '국내 소포'], correctChoiceId: 'a',
    explanation: '국제 특급 우편 is EMS, the fast way to send things abroad. She did not choose 배 (a ship).',
  }),
]
