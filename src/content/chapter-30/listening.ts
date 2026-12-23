import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 30 (Korean popular culture, issue #21). Original scripts using only grammar taught
 * through Chapter 30; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch30')

export const chapter30Listening: ListeningItem[] = [
  l({
    id: 'ch30-l001', conceptId: 'vocabulary.watching-sports',
    promptEn: 'Listen. What did the man do?',
    script: [{ speaker: 'woman', ko: '토요일 배구 경기 표가 있어요?' }, { speaker: 'man', ko: '네, 어제 두 장 예매했어요. 같이 가요.' }],
    scriptEn: 'Woman: Do you have tickets for Saturday’s volleyball game? Man: Yes, I reserved two yesterday. Let’s go together.',
    choices: ['유니폼을 샀어요.', '응원가를 불렀어요.', '배구를 했어요.', '표를 예매했어요.'], correctChoiceId: 'd',
    explanation: '어제 두 장 예매했어요: he reserved two tickets yesterday.',
  }),
  l({
    id: 'ch30-l002', conceptId: 'grammar.neun-geot-gatda',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '이 방이 조금 추운 것 같아요.' }, { speaker: 'man', ko: '그래요? 그럼 창문을 닫을게요.' }],
    scriptEn: 'Woman: I think this room is a little cold. Man: Really? Then I’ll close the window.',
    choices: ['창문을 닫아요.', '창문을 열어요.', '불을 꺼요.', '방을 청소해요.'], correctChoiceId: 'a',
    explanation: '창문을 닫을게요: he will close the window, because she thinks the room is cold.',
  }),
  l({
    id: 'ch30-l003', conceptId: 'vocabulary.hallyu',
    promptEn: 'Listen. What does the woman watch these days?',
    script: [{ speaker: 'man', ko: '요즘 뭐 봐요?' }, { speaker: 'woman', ko: '휴대폰으로 K-예능을 봐요. 아주 재미있어요.' }],
    scriptEn: 'Man: What do you watch these days? Woman: I watch K-variety shows on my phone. They’re really fun.',
    choices: ['K-드라마', 'K-웹툰', 'K-예능', '야구 경기'], correctChoiceId: 'c',
    explanation: 'K-예능 are Korean variety shows.',
  }),
  l({
    id: 'ch30-l004', conceptId: 'grammar.gi-swipda',
    promptEn: 'Listen. What does the man think of the chair?',
    script: [{ speaker: 'woman', ko: '이 의자 어때요?' }, { speaker: 'man', ko: '앉기 편해요. 그런데 좀 비싸요.' }],
    scriptEn: 'Woman: How is this chair? Man: It’s comfortable to sit on. But it’s a bit expensive.',
    choices: ['앉기 불편해요.', '편하지만 비싸요.', '싸고 좋아요.', '너무 작아요.'], correctChoiceId: 'b',
    explanation: '앉기 편해요 means comfortable to sit on, and 그런데 좀 비싸요 adds that it is expensive.',
  }),
  l({
    id: 'ch30-l005', conceptId: 'grammar.gi-swipda',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '그 책은 읽기 어려워요?' }],
    scriptEn: 'Is that book difficult to read?',
    choices: ['네, 모르는 단어가 많아요.', '네, 어제 책을 샀어요.', '아니요, 책이 없어요.', '네, 도서관에 가요.'], correctChoiceId: 'a',
    explanation: '모르는 단어가 많아요, “there are many words I don’t know,” explains why it is difficult.',
  }),
  l({
    id: 'ch30-l006', conceptId: 'vocabulary.watching-sports',
    promptEn: 'Listen. Why is the man wearing a uniform?',
    script: [{ speaker: 'woman', ko: '왜 빨간색 유니폼을 입었어요?' }, { speaker: 'man', ko: '저녁에 축구장에 응원하러 가요.' }],
    scriptEn: 'Woman: Why are you wearing a red uniform? Man: I’m going to the soccer stadium this evening to cheer.',
    choices: ['축구를 배우려고', '일을 하려고', '응원을 하려고', '사진을 찍으려고'], correctChoiceId: 'c',
    explanation: '응원하러 가요: he is going there to cheer.',
  }),
  l({
    id: 'ch30-l007', conceptId: 'grammar.neun-geot-gatda',
    promptEn: 'Listen. Where does the man think the team leader is?',
    script: [{ speaker: 'woman', ko: '팀장님이 어디에 계세요?' }, { speaker: 'man', ko: '회의실에서 전화하시는 것 같아요.' }],
    scriptEn: 'Woman: Where is the team leader? Man: I think they’re on the phone in the meeting room.',
    choices: ['사무실', '회의실', '식당', '주차장'], correctChoiceId: 'b',
    explanation: '회의실에서 전화하시는 것 같아요 is a guess: on the phone in the meeting room.',
  }),
  l({
    id: 'ch30-l008', conceptId: 'culture.hallyu-culture',
    promptEn: 'Listen. How did the woman first hear K-pop?',
    script: [{ speaker: 'man', ko: 'K-팝을 언제부터 좋아했어요?' }, { speaker: 'woman', ko: '학생 때 친구가 영상을 보여 줬어요. 그때부터 좋아했어요.' }],
    scriptEn: 'Man: Since when have you liked K-pop? Woman: When I was a student, a friend showed me a video. I’ve liked it since then.',
    choices: ['한국에 와서 들었어요.', '학교에서 배웠어요.', '콘서트에 갔어요.', '친구가 보여 줬어요.'], correctChoiceId: 'd',
    explanation: '친구가 영상을 보여 줬어요: a friend showed her a video.',
  }),
]
