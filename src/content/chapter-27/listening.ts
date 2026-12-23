import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 27 (Korean commemorative days, issue #21). Original scripts using only grammar taught
 * through Chapter 27; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch27')

export const chapter27Listening: ListeningItem[] = [
  l({
    id: 'ch27-l001', conceptId: 'vocabulary.national-and-commemorative-days',
    promptEn: 'Listen. What day is tomorrow?',
    script: [{ speaker: 'man', ko: '내일 회사에 가요?' }, { speaker: 'woman', ko: '아니요, 내일은 광복절이에요. 그래서 집에서 쉬어요.' }],
    scriptEn: 'Man: Are you going to work tomorrow? Woman: No, tomorrow is National Liberation Day, so I’m resting at home.',
    choices: ['삼일절', '개천절', '광복절', '한글날'], correctChoiceId: 'c',
    explanation: '내일은 광복절이에요: tomorrow is National Liberation Day.',
  }),
  l({
    id: 'ch27-l002', conceptId: 'grammar.neun-noun-modifier',
    promptEn: 'Listen. What kind of shop is the man looking for?',
    script: [{ speaker: 'man', ko: '이 근처에 휴대폰을 고치는 가게가 있어요?' }, { speaker: 'woman', ko: '네, 은행 옆에 있어요.' }],
    scriptEn: 'Man: Is there a shop near here that fixes cell phones? Woman: Yes, it’s next to the bank.',
    choices: ['휴대폰을 고치는 가게', '휴대폰을 파는 가게', '컴퓨터를 고치는 가게', '컴퓨터를 파는 가게'], correctChoiceId: 'a',
    explanation: '휴대폰을 고치는 가게 is a shop that fixes cell phones. 파는 가게 would be a shop that sells them.',
  }),
  l({
    id: 'ch27-l003', conceptId: 'vocabulary.life-events',
    promptEn: 'Listen. Where is the woman going on Saturday?',
    script: [{ speaker: 'man', ko: '토요일에 같이 영화 볼까요?' }, { speaker: 'woman', ko: '미안해요. 토요일에는 이모 환갑 잔치에 가요.' }],
    scriptEn: 'Man: Shall we see a movie together on Saturday? Woman: Sorry. On Saturday I’m going to my aunt’s 60th birthday party.',
    choices: ['결혼식', '장례식', '돌잔치', '환갑 잔치'], correctChoiceId: 'd',
    explanation: '환갑 is a 60th birthday and 잔치 is a party.',
  }),
  l({
    id: 'ch27-l004', conceptId: 'grammar.a-eo-boda-experience',
    promptEn: 'Listen. What has the man tried?',
    script: [{ speaker: 'woman', ko: '한국에서 스키를 타 봤어요?' }, { speaker: 'man', ko: '아니요, 스케이트는 타 봤는데 스키는 아직 못 타 봤어요.' }],
    scriptEn: 'Woman: Have you ever skied in Korea? Man: No, I’ve tried skating, but I haven’t been able to try skiing yet.',
    choices: ['스키', '스케이트', '수영', '낚시'], correctChoiceId: 'b',
    explanation: '스케이트는 타 봤는데: he has tried skating. 아직 못 타 봤어요 means he has not skied yet.',
  }),
  l({
    id: 'ch27-l005', conceptId: 'vocabulary.life-events',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '이번 주 토요일에 우리 집들이에 오세요.' }],
    scriptEn: 'Please come to our housewarming party this Saturday.',
    choices: ['고마워요. 꼭 갈게요.', '네, 어제 이사했어요.', '토요일에 집을 팔았어요.', '아니요, 집이 커요.'], correctChoiceId: 'a',
    explanation: 'The woman is inviting you, so thank her and say you will come: 꼭 갈게요.',
  }),
  l({
    id: 'ch27-l006', conceptId: 'vocabulary.national-and-commemorative-days',
    promptEn: 'Listen. What will the woman and her mother do together?',
    script: [{ speaker: 'man', ko: '어버이날에 뭐 할 거예요?' }, { speaker: 'woman', ko: '어머니께 편지를 드리고 같이 영화를 볼 거예요.' }],
    scriptEn: 'Man: What are you going to do on Parent’s Day? Woman: I’m going to give my mother a letter, and we’ll watch a movie together.',
    choices: ['꽃을 사요.', '편지를 써요.', '여행을 가요.', '영화를 봐요.'], correctChoiceId: 'd',
    explanation: '같이 영화를 볼 거예요: they will watch a movie together. The letter is a gift for her mother.',
  }),
  l({
    id: 'ch27-l007', conceptId: 'grammar.a-eo-boda-experience',
    promptEn: 'Listen. What does the woman say about the bread?',
    script: [{ speaker: 'man', ko: '이 빵은 제가 만들었어요. 먹어 봤어요?' }, { speaker: 'woman', ko: '네, 아까 먹어 봤는데 정말 맛있었어요.' }],
    scriptEn: 'Man: I made this bread. Have you tried it? Woman: Yes, I tried it earlier, and it was really delicious.',
    choices: ['아직 안 먹었어요.', '맛있었어요.', '너무 비쌌어요.', '맛이 없었어요.'], correctChoiceId: 'b',
    explanation: '먹어 봤는데 정말 맛있었어요: she tried it, and it was delicious.',
  }),
  l({
    id: 'ch27-l008', conceptId: 'culture.special-days-in-korea',
    promptEn: 'Listen. Why is the woman wearing black clothes?',
    script: [{ speaker: 'man', ko: '오늘은 검은색 옷을 입었네요.' }, { speaker: 'woman', ko: '네, 저녁에 장례식에 가야 돼요.' }],
    scriptEn: 'Man: You’re wearing black today. Woman: Yes, I have to go to a funeral this evening.',
    choices: ['결혼식에 가요.', '돌잔치에 가요.', '장례식에 가요.', '회사 행사에 가요.'], correctChoiceId: 'c',
    explanation: '장례식 is a funeral. In Korea, visitors wear black.',
  }),
]
