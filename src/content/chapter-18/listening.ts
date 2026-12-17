import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 18 (Hobbies, issue #21). Original scripts using only grammar taught through Chapter 18;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch18')

export const chapter18Listening: ListeningItem[] = [
  l({
    id: 'ch18-l001', conceptId: 'vocabulary.hobby-activities',
    promptEn: 'Listen. What does the woman do in her free time?',
    script: [{ speaker: 'woman', ko: '저는 시간이 있을 때 기타를 쳐요.' }],
    scriptEn: 'When I have time, I play the guitar.',
    choices: ['기타를 쳐요.', '피아노를 쳐요.', '그림을 그려요.', '춤을 춰요.'], correctChoiceId: 'a',
    explanation: '기타를 치다 is to play the guitar.',
  }),
  l({
    id: 'ch18-l002', conceptId: 'grammar.neun-geot',
    promptEn: 'Listen. What does the man like?',
    script: [{ speaker: 'man', ko: '저는 사진을 찍는 것을 좋아해요. 그래서 주말마다 공원에 가요.' }],
    scriptEn: 'I like taking photos. So I go to the park every weekend.',
    choices: ['음악을 듣는 것', '사진을 찍는 것', '책을 읽는 것', '요리하는 것'], correctChoiceId: 'b',
    explanation: '-는 것 turns 사진을 찍다 into a thing you can like: taking photos.',
  }),
  l({
    id: 'ch18-l003', conceptId: 'vocabulary.sports-actions',
    promptEn: 'Listen. What does the woman do in winter?',
    script: [{ speaker: 'woman', ko: '겨울에는 친구들하고 산에 가서 스키를 타요.' }],
    scriptEn: 'In winter I go to the mountains with friends and ski.',
    choices: ['수영을 해요.', '볼링을 쳐요.', '스키를 타요.', '테니스를 쳐요.'], correctChoiceId: 'c',
    explanation: '스키를 타다 is to ski. Korean uses 타다 for skis and bicycles, 치다 for tennis and bowling.',
  }),
  l({
    id: 'ch18-l004', conceptId: 'grammar.eul-kkayo-suggestion',
    promptEn: 'Listen. What will the two people do?',
    script: [{ speaker: 'man', ko: '날씨가 좋아요. 같이 자전거를 탈까요?' }, { speaker: 'woman', ko: '좋아요. 한강에 갈까요?' }],
    scriptEn: 'Man: The weather is nice. Shall we ride bikes together? Woman: Sounds good. Shall we go to the Han River?',
    choices: ['영화를 봐요.', '등산해요.', '수영해요.', '자전거를 타요.'], correctChoiceId: 'd',
    explanation: '탈까요? suggests riding bikes, and she agrees and suggests where.',
  }),
  l({
    id: 'ch18-l005', conceptId: 'grammar.eul-kkayo-suggestion',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '주말에 같이 배드민턴을 칠까요?' }],
    scriptEn: 'Shall we play badminton together on the weekend?',
    choices: ['네, 배드민턴을 쳤어요.', '좋아요. 같이 쳐요.', '배드민턴이 재미없어요?', '아니요, 배드민턴이에요.'], correctChoiceId: 'b',
    explanation: '-(으)ㄹ까요? is a suggestion, so the natural reply accepts or declines it: 좋아요. 같이 쳐요.',
  }),
  l({
    id: 'ch18-l006', conceptId: 'grammar.neun-geot',
    promptEn: 'Listen. What is the man’s hobby?',
    script: [{ speaker: 'woman', ko: '취미가 뭐예요?' }, { speaker: 'man', ko: '외국어를 배우는 것이 제 취미예요. 요즘 영어를 배워요.' }],
    scriptEn: 'Woman: What’s your hobby? Man: My hobby is learning foreign languages. These days I’m learning English.',
    choices: ['외국어를 배우는 것', '노래하는 것', '낚시하는 것', '여행하는 것'], correctChoiceId: 'a',
    explanation: '외국어를 배우는 것: learning foreign languages, made into a noun with -는 것.',
  }),
  l({
    id: 'ch18-l007', conceptId: 'culture.leisure-in-korea',
    promptEn: 'Listen. Which leisure activity is very popular in Korea?',
    script: [{ speaker: 'man', ko: '한국에는 등산을 좋아하는 사람이 많아요. 주말에는 산에 사람이 아주 많아요.' }],
    scriptEn: 'Many people in Korea like hiking. On weekends the mountains are very crowded.',
    choices: ['Skiing in summer', 'Golf on weekdays only', 'Surfing in winter', 'Hiking in the mountains'], correctChoiceId: 'd',
    explanation: 'Hiking is one of Korea’s most popular pastimes; weekend trails near cities are often crowded.',
  }),
  l({
    id: 'ch18-l008', conceptId: 'vocabulary.sports-actions',
    promptEn: 'Listen. What is the woman learning?',
    script: [{ speaker: 'woman', ko: '저는 수영을 못 해요. 그래서 요즘 수영을 배워요.' }],
    scriptEn: 'I can’t swim. So these days I’m learning to swim.',
    choices: ['테니스', '골프', '수영', '조깅'], correctChoiceId: 'c',
    explanation: 'She can’t swim (수영을 못 해요), so she is learning 수영.',
  }),
]
