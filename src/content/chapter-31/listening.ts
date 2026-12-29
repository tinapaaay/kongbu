import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 31 (attire and work attitude, issue #21). Original scripts using only grammar taught
 * through Chapter 31; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch31')

export const chapter31Listening: ListeningItem[] = [
  l({
    id: 'ch31-l001', conceptId: 'vocabulary.work-attire',
    promptEn: 'Listen. Where can the man change his clothes?',
    script: [{ speaker: 'man', ko: '유니폼은 어디에서 갈아입어요?' }, { speaker: 'woman', ko: '2층 휴게실 옆에 방이 있어요. 거기에서 갈아입으세요.' }],
    scriptEn: 'Man: Where do I change into my uniform? Woman: There’s a room next to the lounge on the 2nd floor. Please change there.',
    choices: ['1층 화장실', '1층 사무실', '3층 회의실', '2층 휴게실 옆'], correctChoiceId: 'd',
    explanation: '2층 휴게실 옆에 방이 있어요: the room is next to the lounge on the 2nd floor.',
  }),
  l({
    id: 'ch31-l002', conceptId: 'grammar.a-eo-boida',
    promptEn: 'Listen. What does the man think of the hat?',
    script: [{ speaker: 'woman', ko: '이 모자 어때요?' }, { speaker: 'man', ko: '색깔은 예뻐요. 그런데 조금 작아 보여요.' }],
    scriptEn: 'Woman: How is this hat? Man: The color is pretty. But it looks a little small.',
    choices: ['작은 것 같아요.', '비싼 것 같아요.', '색깔이 싫어요.', '아주 커요.'], correctChoiceId: 'a',
    explanation: '조금 작아 보여요 means it looks a little small. He likes the color.',
  }),
  l({
    id: 'ch31-l003', conceptId: 'vocabulary.work-attitude',
    promptEn: 'Listen. What are the people on the woman’s team like?',
    script: [{ speaker: 'man', ko: '팀 사람들은 어때요?' }, { speaker: 'woman', ko: '모두 예의가 있어요. 그리고 서로 존댓말을 해요.' }],
    scriptEn: 'Man: What are the people on your team like? Woman: They’re all polite. And they speak to each other in honorifics.',
    choices: ['반말을 해요.', '의견을 무시해요.', '서로 존댓말을 해요.', '항상 늦게 와요.'], correctChoiceId: 'c',
    explanation: '서로 존댓말을 해요: they use respectful speech with each other.',
  }),
  l({
    id: 'ch31-l004', conceptId: 'grammar.ge-adverb',
    promptEn: 'Listen. What kind of coffee does the man want?',
    script: [{ speaker: 'woman', ko: '커피를 어떻게 드릴까요?' }, { speaker: 'man', ko: '달게 해 주세요. 그리고 얼음도 넣어 주세요.' }],
    scriptEn: 'Woman: How would you like your coffee? Man: Please make it sweet. And please put ice in it too.',
    choices: ['달고 뜨거운 커피', '달고 차가운 커피', '쓰고 뜨거운 커피', '쓰고 차가운 커피'], correctChoiceId: 'b',
    explanation: '달게 means sweet, and 얼음 (ice) makes the coffee cold.',
  }),
  l({
    id: 'ch31-l005', conceptId: 'grammar.a-eo-boida',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '오늘 좀 슬퍼 보여요. 무슨 일이 있어요?' }],
    scriptEn: 'You look a little sad today. Is something wrong?',
    choices: ['네, 이 옷은 새 옷이에요.', '네, 가족이 보고 싶어요.', '아니요, 양복이 아니에요.', '네, 여섯 시에 끝나요.'], correctChoiceId: 'b',
    explanation: 'She asks why he looks sad. Missing his family explains it: 가족이 보고 싶어요.',
  }),
  l({
    id: 'ch31-l006', conceptId: 'vocabulary.work-attire',
    promptEn: 'Listen. Why did the woman buy formal wear?',
    script: [{ speaker: 'man', ko: '정장을 샀어요?' }, { speaker: 'woman', ko: '네, 다음 주에 언니 결혼식이 있어요. 그때 입을 거예요.' }],
    scriptEn: 'Man: Did you buy formal wear? Woman: Yes, my older sister’s wedding is next week. I’m going to wear it then.',
    choices: ['회사에서 입으려고', '친구에게 주려고', '여행 갈 때 입으려고', '결혼식 때 입으려고'], correctChoiceId: 'd',
    explanation: '언니 결혼식이 있어요. 그때 입을 거예요: she will wear it at her sister’s wedding.',
  }),
  l({
    id: 'ch31-l007', conceptId: 'vocabulary.work-attitude',
    promptEn: 'Listen. Why did the woman like the meeting?',
    script: [{ speaker: 'man', ko: '오늘 회의는 어땠어요?' }, { speaker: 'woman', ko: '참 좋았어요. 모두 제 의견을 잘 들어 줬어요.' }],
    scriptEn: 'Man: How was today’s meeting? Woman: It was really good. Everyone listened well to my opinion.',
    choices: ['의견을 잘 들어 줘서', '회의가 빨리 끝나서', '회의실이 넓어서', '점심이 맛있어서'], correctChoiceId: 'a',
    explanation: '모두 제 의견을 잘 들어 줬어요: everyone listened to her opinion.',
  }),
  l({
    id: 'ch31-l008', conceptId: 'culture.workplace-language',
    promptEn: 'Listen. What does the man tell the woman to do?',
    script: [{ speaker: 'woman', ko: '새 직원이 저보다 어려요. 반말을 해도 돼요?' }, { speaker: 'man', ko: '아니요, 회사에서는 존댓말을 하는 게 좋아요.' }],
    scriptEn: 'Woman: The new employee is younger than me. May I use casual speech? Man: No, at work it’s better to use respectful speech.',
    choices: ['나이를 물어보세요.', '반말을 하세요.', '존댓말을 하세요.', '말하지 마세요.'], correctChoiceId: 'c',
    explanation: '존댓말을 하는 게 좋아요: respectful speech is better at work, even with younger people.',
  }),
]
