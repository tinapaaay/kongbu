import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 13 (Weekend Activities, issue #21). Original scripts using only grammar taught through Chapter 13;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch13')

export const chapter13Listening: ListeningItem[] = [
  l({
    id: 'ch13-l001', conceptId: 'vocabulary.weekend-activities',
    promptEn: 'Listen. What does the man do on weekends?',
    script: [{ speaker: 'man', ko: '주말에 고향 친구들을 만나요. 같이 고향 음식을 먹어요.' }],
    scriptEn: 'On weekends I meet friends from my hometown. We eat food from home together.',
    choices: ['고향 사람을 만나요.', '낮잠을 자요.', '게임을 해요.', '탁구를 쳐요.'], correctChoiceId: 'a',
    explanation: 'He meets people from his hometown (고향 친구들) and eats hometown food with them.',
  }),
  l({
    id: 'ch13-l002', conceptId: 'vocabulary.weekend-places',
    promptEn: 'Listen. Where does the woman probably go on weekends?',
    script: [{ speaker: 'woman', ko: '저는 노래를 좋아해요. 그래서 주말에 친구들하고 노래를 불러요.' }],
    scriptEn: 'I like singing. So on weekends I sing with my friends.',
    choices: ['피시방', '노래방', '헬스장', '운동장'], correctChoiceId: 'b',
    explanation: 'Singing with friends happens at a 노래방 (karaoke room).',
  }),
  l({
    id: 'ch13-l003', conceptId: 'grammar.eul-geoyeyo-plan',
    promptEn: 'Listen. What will the man do on Saturday?',
    script: [{ speaker: 'man', ko: '이번 토요일에 친구 집을 방문할 거예요. 친구가 이사했어요.' }],
    scriptEn: 'This Saturday I’m going to visit a friend’s place. My friend just moved.',
    choices: ['게임을 할 거예요.', '교회에 갈 거예요.', '친구 집에 갈 거예요.', '헬스를 할 거예요.'], correctChoiceId: 'c',
    explanation: '방문할 거예요 is a plan: he will visit his friend’s new home.',
  }),
  l({
    id: 'ch13-l004', conceptId: 'vocabulary.feelings-moods',
    promptEn: 'Listen. How does the woman feel?',
    script: [{ speaker: 'woman', ko: '오늘은 할 일이 없어요. 텔레비전도 재미없어요.' }],
    scriptEn: 'I have nothing to do today. Even TV is boring.',
    choices: ['기뻐요.', '바빠요.', '피곤해요.', '심심해요.'], correctChoiceId: 'd',
    explanation: 'Nothing to do and nothing fun: she is 심심해요 (bored).',
  }),
  l({
    id: 'ch13-l005', conceptId: 'grammar.mot-cannot',
    promptEn: 'Listen. What does the woman say?',
    script: [{ speaker: 'man', ko: '내일 축구할 거예요?' }, { speaker: 'woman', ko: '아니요, 다리가 아파서 못 해요.' }],
    scriptEn: 'Man: Are you playing soccer tomorrow? Woman: No, my leg hurts, so I can’t.',
    choices: ['축구를 할 거예요.', '축구를 못 해요.', '축구가 재미없어요.', '축구를 좋아해요.'], correctChoiceId: 'b',
    explanation: '못 해요 means she can’t, because of her leg. It is not that she doesn’t want to.',
  }),
  l({
    id: 'ch13-l006', conceptId: 'vocabulary.feelings-moods',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'man', ko: '오늘 저녁에 시간 있어요?' }],
    scriptEn: 'Do you have time this evening?',
    choices: ['네, 오늘은 한가해요.', '네, 시간이 없어요.', '아니요, 한가해요.', '네, 슬퍼요.'], correctChoiceId: 'a',
    explanation: 'Yes plus 한가해요 (I’m free) fits. 네 with 시간이 없어요, or 아니요 with 한가해요, contradict themselves.',
  }),
  l({
    id: 'ch13-l007', conceptId: 'culture.religion-in-korea',
    promptEn: 'Listen. Which is true about religion in Korea?',
    script: [{ speaker: 'woman', ko: '한국에는 불교와 기독교를 믿는 사람이 많아요. 그런데 종교가 없는 사람도 많아요.' }],
    scriptEn: 'In Korea, many people believe in Buddhism or Christianity. But many people also have no religion.',
    choices: ['Everyone must follow one religion', 'Only Buddhism is allowed', 'Temples are closed to visitors', 'Many people have no religion'], correctChoiceId: 'd',
    explanation: 'Buddhism and Christianity are the largest religions, and in recent surveys about half of Koreans say they have no religion. Religion is free to choose.',
  }),
  l({
    id: 'ch13-l008', conceptId: 'grammar.mot-cannot',
    promptEn: 'Listen. What couldn’t the man do yesterday?',
    script: [{ speaker: 'man', ko: '어제 너무 피곤해서 일찍 잤어요. 그래서 드라마를 못 봤어요.' }],
    scriptEn: 'I was really tired yesterday, so I went to bed early. So I couldn’t watch my drama.',
    choices: ['잠을 자요.', '일을 해요.', '드라마를 봐요.', '밥을 먹어요.'], correctChoiceId: 'c',
    explanation: '드라마를 못 봤어요: he couldn’t watch the drama because he fell asleep early.',
  }),
]
