import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 59 (registration and period of stay, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch59')

export const chapter59Listening: ListeningItem[] = [
  l({
    id: 'ch59-l001', conceptId: 'grammar.deorado',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '감기인데 내일 쉬는 게 어때요?' }, { speaker: 'man', ko: '내일은 중요한 회의가 있어서 아프더라도 가야 돼요.' }],
    scriptEn: 'Woman: You have a cold. How about resting tomorrow? Man: I have an important meeting tomorrow, so I have to go even if I’m sick.',
    choices: ['집에서 쉬어요.', '병원에 입원해요.', '회사에 가요.', '회의를 미뤄요.'], correctChoiceId: 'c',
    explanation: '아프더라도 가야 돼요: he will go even if he is sick.',
  }),
  l({
    id: 'ch59-l002', conceptId: 'grammar.neunji-reason',
    promptEn: 'Listen. What does the woman guess about Minho?',
    script: [{ speaker: 'man', ko: '민호 씨가 오늘 계속 웃네요.' }, { speaker: 'woman', ko: '네, 좋은 일이 있는지 아침부터 기분이 좋아요.' }],
    scriptEn: 'Man: Minho keeps smiling today. Woman: Yes, something good must have happened. He’s been in a good mood since morning.',
    choices: ['좋은 일이 있어요.', '아침을 못 먹었어요.', '몸이 아파요.', '회사를 그만둬요.'], correctChoiceId: 'a',
    explanation: '좋은 일이 있는지: she guesses that something good happened.',
  }),
  l({
    id: 'ch59-l003', conceptId: 'vocabulary.foreigner-registration',
    promptEn: 'Listen. What does the man need to bring again?',
    script: [{ speaker: 'woman', ko: '신청서하고 여권은 됐고요. 사진이 너무 오래됐네요.' }, { speaker: 'man', ko: '그럼 새로 찍어서 가져올게요.' }],
    scriptEn: 'Woman: The form and the passport are fine. But this photo is too old. Man: Then I’ll have a new one taken and bring it.',
    choices: ['여권', '신청서', '수수료', '사진'], correctChoiceId: 'd',
    explanation: '사진이 너무 오래됐네요: he needs a new photo.',
  }),
  l({
    id: 'ch59-l004', conceptId: 'vocabulary.extending-stay',
    promptEn: 'Listen. When does the woman’s period of stay end?',
    script: [{ speaker: 'man', ko: '체류 기간이 언제 끝나요?' }, { speaker: 'woman', ko: '십일월 이십 일이요. 다음 주에 연장을 신청하려고 해요.' }],
    scriptEn: 'Man: When does your period of stay end? Woman: November 20th. I’m going to apply for an extension next week.',
    choices: ['11월 10일', '11월 20일', '12월 20일', '다음 주'], correctChoiceId: 'b',
    explanation: '십일월 이십 일이요: November 20th. Next week is when she will apply.',
  }),
  l({
    id: 'ch59-l005', conceptId: 'grammar.neunji-reason',
    promptEn: 'Listen. Why does the man think the road is slow?',
    script: [{ speaker: 'woman', ko: '오늘 길이 왜 이렇게 막혀요?' }, { speaker: 'man', ko: '앞에서 사고가 났는지 차들이 안 움직이네요.' }],
    scriptEn: 'Woman: Why is the traffic so bad today? Man: There may have been an accident ahead. The cars aren’t moving.',
    choices: ['비가 와서', '사고가 나서', '명절이라서', '공사를 해서'], correctChoiceId: 'b',
    explanation: '사고가 났는지: he guesses that there was an accident.',
  }),
  l({
    id: 'ch59-l006', conceptId: 'grammar.deorado',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '한국어가 너무 어려워서 그만두고 싶어요.' }],
    scriptEn: 'Korean is so hard that I want to quit.',
    choices: ['네, 어려워서 쉬워요.', '한국어를 배우러 왔어요.', '벌써 끝났어요.', '어렵더라도 조금만 더 해 봐요.'], correctChoiceId: 'd',
    explanation: 'The person needs encouragement: keep trying even if it’s hard.',
  }),
  l({
    id: 'ch59-l007', conceptId: 'vocabulary.extending-stay',
    promptEn: 'Listen. Why did the woman call the man?',
    script: [{ speaker: 'man', ko: '아까 전화했지요? 무슨 일이에요?' }, { speaker: 'woman', ko: '저 이번에 이직하게 됐어요. 그 소식을 전하고 싶어서요.' }],
    scriptEn: 'Man: You called earlier, didn’t you? What’s up? Woman: I’m changing jobs. I wanted to tell you the news.',
    choices: ['회사를 옮기게 돼서', '귀국하게 돼서', '약속을 바꾸려고', '돈을 빌리려고'], correctChoiceId: 'a',
    explanation: '이직하게 됐어요: she is moving to a new company.',
  }),
  l({
    id: 'ch59-l008', conceptId: 'culture.residence-card',
    promptEn: 'Listen. How should the man make an appointment?',
    script: [{ speaker: 'man', ko: '출입국 사무소에 내일 가도 돼요?' }, { speaker: 'woman', ko: '먼저 예약해야 돼요. 하이코리아 홈페이지에서 하세요.' }],
    scriptEn: 'Man: Can I go to the immigration office tomorrow? Woman: You have to make an appointment first. Do it on the HiKorea website.',
    choices: ['편지를 보내요.', '회사에 가요.', '홈페이지에서 해요.', '은행에서 해요.'], correctChoiceId: 'c',
    explanation: '하이코리아 홈페이지에서 하세요: book on the website.',
  }),
]
