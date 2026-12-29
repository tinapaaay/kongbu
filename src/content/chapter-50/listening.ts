import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 50 (forestry, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch50')

export const chapter50Listening: ListeningItem[] = [
  l({
    id: 'ch50-l001', conceptId: 'grammar.short-quotation',
    promptEn: 'Listen. What did the boss say?',
    script: [{ speaker: 'man', ko: '사장님이 뭐래요?' }, { speaker: 'woman', ko: '오늘은 일찍 퇴근하래요.' }],
    scriptEn: 'Man: What did the boss say? Woman: The boss says to go home early today.',
    choices: ['일찍 퇴근하세요.', '일찍 출근하세요.', '늦게까지 일하세요.', '내일 쉬세요.'], correctChoiceId: 'a',
    explanation: '일찍 퇴근하래요: the boss told them to go home early.',
  }),
  l({
    id: 'ch50-l002', conceptId: 'grammar.daga',
    promptEn: 'Listen. How did the man break his glasses?',
    script: [{ speaker: 'woman', ko: '안경이 왜 부러졌어요?' }, { speaker: 'man', ko: '축구를 하다가 부러뜨렸어요.' }],
    scriptEn: 'Woman: Why are your glasses broken? Man: I broke them while playing soccer.',
    choices: ['잠을 자다가', '운전하다가', '운동하다가', '청소하다가'], correctChoiceId: 'c',
    explanation: '축구를 하다가: while playing soccer, which is exercise.',
  }),
  l({
    id: 'ch50-l003', conceptId: 'vocabulary.root-ball-wrapping',
    promptEn: 'Listen. What does the woman want?',
    script: [{ speaker: 'woman', ko: '가지가 너무 두꺼워서 가위로는 안 잘려요. 톱 좀 주세요.' }, { speaker: 'man', ko: '여기 있어요.' }],
    scriptEn: 'Woman: The branch is too thick to cut with shears. Please give me the saw. Man: Here you are.',
    choices: ['가위', '톱', '삽', '밴드'], correctChoiceId: 'b',
    explanation: '톱 좀 주세요: she asks for the saw.',
  }),
  l({
    id: 'ch50-l004', conceptId: 'vocabulary.logging',
    promptEn: 'Listen. Where should the man take the logs?',
    script: [{ speaker: 'man', ko: '이 나무를 벌채지에 둘까요?' }, { speaker: 'woman', ko: '아니요, 집재장으로 옮겨 주세요.' }],
    scriptEn: 'Man: Shall I leave this wood at the logging site? Woman: No, please move it to the log yard.',
    choices: ['벌채지', '창고', '사무실', '집재장'], correctChoiceId: 'd',
    explanation: '집재장으로 옮겨 주세요: to the log yard.',
  }),
  l({
    id: 'ch50-l005', conceptId: 'grammar.short-quotation',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '수진 씨가 언제 온대요?' }],
    scriptEn: 'When does Sujin say she’s coming?',
    choices: ['수진 씨가 갔어요.', '열 시쯤 도착한대요.', '같이 가재요.', '빨리 오세요.'], correctChoiceId: 'b',
    explanation: 'The question asks for the time Sujin gave. 도착한대요 passes it on.',
  }),
  l({
    id: 'ch50-l006', conceptId: 'grammar.daga',
    promptEn: 'Listen. What did the woman do in the middle of cleaning?',
    script: [{ speaker: 'man', ko: '청소 끝났어요?' }, { speaker: 'woman', ko: '아니요, 청소하다가 잠깐 커피 마시러 나왔어요.' }],
    scriptEn: 'Man: Have you finished cleaning? Woman: No, I came out for some coffee partway through.',
    choices: ['점심을 먹었어요.', '전화를 했어요.', '집에 갔어요.', '커피를 마시러 갔어요.'], correctChoiceId: 'd',
    explanation: '청소하다가 잠깐 커피 마시러 나왔어요: she stopped to have coffee.',
  }),
  l({
    id: 'ch50-l007', conceptId: 'grammar.short-quotation',
    promptEn: 'Listen. What does Minho want to do?',
    script: [{ speaker: 'woman', ko: '민호 씨한테서 전화가 왔어요. 저녁에 같이 운동하재요.' }, { speaker: 'man', ko: '좋아요. 몇 시에 만날까요?' }],
    scriptEn: 'Woman: Minho called. He wants us to work out together this evening. Man: Great. What time shall we meet?',
    choices: ['저녁을 먹어요.', '영화를 봐요.', '같이 운동해요.', '집에서 쉬어요.'], correctChoiceId: 'c',
    explanation: '같이 운동하재요: he suggests working out together.',
  }),
  l({
    id: 'ch50-l008', conceptId: 'culture.forest-resources',
    promptEn: 'Listen. What must you not bring up the mountain?',
    script: [{ speaker: 'man', ko: '요즘 산이 건조해서 불이 나기 쉽대요.' }, { speaker: 'woman', ko: '네, 그래서 라이터를 가지고 가면 안 된대요.' }],
    scriptEn: 'Man: They say the mountains are dry these days, so fires can start easily. Woman: Yes, so they say you can’t bring a lighter.',
    choices: ['라이터', '물', '모자', '과일'], correctChoiceId: 'a',
    explanation: '라이터를 가지고 가면 안 된대요: no lighters.',
  }),
]
