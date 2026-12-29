import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 42 (furniture making, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch42')

export const chapter42Listening: ListeningItem[] = [
  l({
    id: 'ch42-l001', conceptId: 'grammar.eulkka-bwa',
    promptEn: 'Listen. Why did the woman set two alarms?',
    script: [{ speaker: 'man', ko: '왜 알람을 두 개 맞췄어요?' }, { speaker: 'woman', ko: '내일 아침에 못 일어날까 봐 걱정돼서요.' }],
    scriptEn: 'Man: Why did you set two alarms? Woman: I’m worried I won’t be able to wake up tomorrow morning.',
    choices: ['시계가 고장 나서', '친구를 깨우려고', '못 일어날까 봐', '일찍 자고 싶어서'], correctChoiceId: 'c',
    explanation: '못 일어날까 봐 걱정돼서요: she is worried about not waking up.',
  }),
  l({
    id: 'ch42-l002', conceptId: 'grammar.neunyago-hada',
    promptEn: 'Listen. What did the group leader ask?',
    script: [{ speaker: 'woman', ko: '반장님이 뭐라고 하셨어요?' }, { speaker: 'man', ko: '점심을 먹었느냐고 하셨어요.' }],
    scriptEn: 'Woman: What did the group leader say? Man: They asked if I had eaten lunch.',
    choices: ['점심을 먹었는지', '점심이 맛있는지', '언제 일이 끝나는지', '어디에서 먹을지'], correctChoiceId: 'a',
    explanation: '점심을 먹었느냐고 하셨어요: whether the man had eaten lunch.',
  }),
  l({
    id: 'ch42-l003', conceptId: 'vocabulary.furniture-preparation',
    promptEn: 'Listen. Which box will the man buy?',
    script: [{ speaker: 'man', ko: '이 상자는 얼마예요?' }, { speaker: 'woman', ko: '작은 건 이천 원, 큰 건 오천 원이에요.' }, { speaker: 'man', ko: '그럼 오천 원짜리로 주세요.' }],
    scriptEn: 'Man: How much is this box? Woman: The small one is 2,000 won, and the big one is 5,000 won. Man: Then I’ll take the 5,000-won one.',
    choices: ['작은 상자', '이천 원짜리', '둘 다', '큰 상자'], correctChoiceId: 'd',
    explanation: '오천 원짜리로 주세요: the 5,000-won box, which is the big one.',
  }),
  l({
    id: 'ch42-l004', conceptId: 'vocabulary.sanding-painting',
    promptEn: 'Listen. What color will the door be?',
    script: [{ speaker: 'woman', ko: '문을 무슨 색으로 칠할까요?' }, { speaker: 'man', ko: '파란색은 너무 어두우니까 노란색이 좋겠어요.' }],
    scriptEn: 'Woman: What color shall we paint the door? Man: Blue is too dark, so yellow would be good.',
    choices: ['파란색', '노란색', '하얀색', '빨간색'], correctChoiceId: 'b',
    explanation: '노란색이 좋겠어요: yellow.',
  }),
  l({
    id: 'ch42-l005', conceptId: 'vocabulary.sanding-painting',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '페인트가 다 말랐어요?' }],
    scriptEn: 'Is the paint completely dry?',
    choices: ['네, 페인트를 사야 돼요.', '아니요, 페인트가 비싸요.', '네, 붓이 두 개 있어요.', '아니요, 한 시간쯤 더 기다려야 돼요.'], correctChoiceId: 'd',
    explanation: '아니요 means that it is still wet, so they have to wait longer.',
  }),
  l({
    id: 'ch42-l006', conceptId: 'grammar.neunyago-hada',
    promptEn: 'Listen. What did Sujin want to know?',
    script: [{ speaker: 'man', ko: '수진 씨하고 통화했어요?' }, { speaker: 'woman', ko: '네, 저한테 몇 시에 만나느냐고 물었어요. 그래서 일곱 시라고 했어요.' }],
    scriptEn: 'Man: Did you talk to Sujin on the phone? Woman: Yes, Sujin asked me what time we’re meeting, so I said seven.',
    choices: ['만나는 사람', '만나는 장소', '만나는 시간', '만나는 이유'], correctChoiceId: 'c',
    explanation: '몇 시에 만나느냐고 물었어요: the time.',
  }),
  l({
    id: 'ch42-l007', conceptId: 'grammar.eulkka-bwa',
    promptEn: 'Listen. Why did the man cover the table?',
    script: [{ speaker: 'woman', ko: '왜 책상에 종이를 깔았어요?' }, { speaker: 'man', ko: '페인트가 묻을까 봐 깔았어요.' }],
    scriptEn: 'Woman: Why did you put paper on the desk? Man: In case paint got on it.',
    choices: ['페인트가 묻을까 봐', '책상이 더러워서', '그림을 그리려고', '책상이 흔들려서'], correctChoiceId: 'a',
    explanation: '페인트가 묻을까 봐 깔았어요: he didn’t want paint on the desk.',
  }),
  l({
    id: 'ch42-l008', conceptId: 'culture.built-in-furniture',
    promptEn: 'Listen. What does the woman say about the kitchen?',
    script: [{ speaker: 'man', ko: '새 집은 어때요?' }, { speaker: 'woman', ko: '좋아요. 부엌에 오븐하고 식기 세척기가 빌트인으로 있어서 편해요.' }],
    scriptEn: 'Man: How is your new home? Woman: It’s good. The oven and dishwasher are built into the kitchen, so it’s convenient.',
    choices: ['부엌이 좁아요.', '오븐이 빌트인이에요.', '식기 세척기를 사야 돼요.', '오븐이 고장 났어요.'], correctChoiceId: 'b',
    explanation: '오븐하고 식기 세척기가 빌트인으로 있어서: the oven and dishwasher are built in.',
  }),
]
