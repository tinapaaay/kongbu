import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 28 (Korean traditional holidays, issue #21). Original scripts using only grammar taught
 * through Chapter 28; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch28')

export const chapter28Listening: ListeningItem[] = [
  l({
    id: 'ch28-l001', conceptId: 'vocabulary.lunar-new-year',
    promptEn: 'Listen. What game did the woman play?',
    script: [{ speaker: 'man', ko: '설날에 뭐 했어요?' }, { speaker: 'woman', ko: '아이들하고 제기차기를 했어요. 정말 재미있었어요.' }],
    scriptEn: 'Man: What did you do on Lunar New Year? Woman: I played jegichagi with the children. It was really fun.',
    choices: ['연날리기', '제기차기', '윷놀이', '줄다리기'], correctChoiceId: 'b',
    explanation: '제기차기를 했어요: she played jegichagi, keeping a small object in the air with the foot.',
  }),
  l({
    id: 'ch28-l002', conceptId: 'grammar.go-naseo',
    promptEn: 'Listen. What will the man do first?',
    script: [{ speaker: 'woman', ko: '지금 퇴근할 거예요?' }, { speaker: 'man', ko: '아니요, 이 일을 끝내고 나서 퇴근할 거예요.' }],
    scriptEn: 'Woman: Are you leaving work now? Man: No, I’m going to leave after I finish this work.',
    choices: ['퇴근해요.', '밥을 먹어요.', '집에서 쉬어요.', '일을 끝내요.'], correctChoiceId: 'd',
    explanation: '일을 끝내고 나서 퇴근할 거예요: he finishes the work first, then leaves.',
  }),
  l({
    id: 'ch28-l003', conceptId: 'vocabulary.chuseok',
    promptEn: 'Listen. Where will the woman go during the holiday?',
    script: [{ speaker: 'man', ko: '추석 연휴에 고향에 내려가요?' }, { speaker: 'woman', ko: '아니요, 이번에는 서울에 있는 친척집에 갈 거예요.' }],
    scriptEn: 'Man: Are you going to your hometown for the Chuseok holiday? Woman: No, this time I’m going to a relative’s home in Seoul.',
    choices: ['친척집', '고향', '회사', '공항'], correctChoiceId: 'a',
    explanation: 'She says 아니요 to 고향, then 친척집에 갈 거예요: she will visit a relative’s home.',
  }),
  l({
    id: 'ch28-l004', conceptId: 'grammar.eul-jul-alda',
    promptEn: 'Listen. What does the man know how to do?',
    script: [{ speaker: 'woman', ko: '태권도를 할 줄 알아요?' }, { speaker: 'man', ko: '아니요, 태권도는 할 줄 몰라요. 하지만 수영은 할 줄 알아요.' }],
    scriptEn: 'Woman: Do you know how to do taekwondo? Man: No, I don’t know taekwondo. But I know how to swim.',
    choices: ['태권도', '축구', '수영', '낚시'], correctChoiceId: 'c',
    explanation: '수영은 할 줄 알아요: he knows how to swim. 몰라요 goes with 태권도.',
  }),
  l({
    id: 'ch28-l005', conceptId: 'grammar.eul-jul-alda',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '한국 노래를 부를 줄 알아요?' }],
    scriptEn: 'Do you know how to sing any Korean songs?',
    choices: ['네, 어제 한국에 왔어요.', '아니요, 노래를 들었어요.', '네, 여기에서 부르지 마세요.', '네, 하나 부를 줄 알아요.'], correctChoiceId: 'd',
    explanation: '하나 부를 줄 알아요 means “I know how to sing one.”',
  }),
  l({
    id: 'ch28-l006', conceptId: 'grammar.go-naseo',
    promptEn: 'Listen. When will the woman call?',
    script: [{ speaker: 'man', ko: '언제 전화할 거예요?' }, { speaker: 'woman', ko: '지금은 바빠요. 회의가 끝나고 나서 전화할게요.' }],
    scriptEn: 'Man: When are you going to call? Woman: I’m busy now. I’ll call after the meeting ends.',
    choices: ['회의 후에', '회의 때', '점심 때', '내일 아침에'], correctChoiceId: 'a',
    explanation: '회의가 끝나고 나서 means after the meeting ends, the same as 회의 후에.',
  }),
  l({
    id: 'ch28-l007', conceptId: 'vocabulary.lunar-new-year',
    promptEn: 'Listen. Why is the man wearing hanbok?',
    script: [{ speaker: 'woman', ko: '오늘 한복을 입었네요. 정말 멋있어요.' }, { speaker: 'man', ko: '고마워요. 할머니 댁에 세배하러 가요.' }],
    scriptEn: 'Woman: You’re wearing hanbok today. You look great. Man: Thank you. I’m going to my grandmother’s house to do the New Year’s bow.',
    choices: ['결혼식에 가려고', '사진을 찍으려고', '세배를 하려고', '한복을 팔려고'], correctChoiceId: 'c',
    explanation: '세배하러 가요: he is going to do the New Year’s bow.',
  }),
  l({
    id: 'ch28-l008', conceptId: 'culture.korean-traditional-holidays',
    promptEn: 'Listen. When will the restaurant be open?',
    script: [{ speaker: 'man', ko: '추석에도 문을 열어요?' }, { speaker: 'woman', ko: '아니요, 추석 연휴에는 쉬어요. 다음 주 월요일에 오세요.' }],
    scriptEn: 'Man: Are you open on Chuseok too? Woman: No, we’re closed for the Chuseok holiday. Please come next Monday.',
    choices: ['추석에', '다음 주 월요일에', '추석 전날에', '이번 주말에'], correctChoiceId: 'b',
    explanation: 'The restaurant rests during 추석 연휴. She asks him to come 다음 주 월요일에.',
  }),
]
