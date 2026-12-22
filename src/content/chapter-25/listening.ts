import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 25 (Foreign Workers Support Center, issue #21). Original scripts using only grammar taught
 * through Chapter 25; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch25')

export const chapter25Listening: ListeningItem[] = [
  l({
    id: 'ch25-l001', conceptId: 'vocabulary.education-programs',
    promptEn: 'Listen. When does the recruitment period end?',
    script: [{ speaker: 'woman', ko: '요리 수업 모집 기간이 언제예요?' }, { speaker: 'man', ko: '이번 주 월요일에 시작했어요. 다음 주 목요일까지예요.' }],
    scriptEn: 'Woman: When is the recruitment period for the cooking class? Man: It started on Monday this week. It’s until next Thursday.',
    choices: ['이번 주 월요일', '이번 주 목요일', '다음 주 월요일', '다음 주 목요일'], correctChoiceId: 'd',
    explanation: '다음 주 목요일까지예요: it runs until Thursday of next week. It started this Monday.',
  }),
  l({
    id: 'ch25-l002', conceptId: 'grammar.eureo-purpose',
    promptEn: 'Listen. Why is the man going to the airport?',
    script: [{ speaker: 'woman', ko: '지금 어디에 가요?' }, { speaker: 'man', ko: '공항에 가요. 오늘 부모님이 한국에 오셔서 만나러 가요.' }],
    scriptEn: 'Woman: Where are you going now? Man: To the airport. My parents are coming to Korea today, so I’m going to meet them.',
    choices: ['부모님을 만나러', '비행기를 타러', '선물을 사러', '친구를 도우러'], correctChoiceId: 'a',
    explanation: '만나러 가요 gives the purpose of going: to meet his parents (부모님).',
  }),
  l({
    id: 'ch25-l003', conceptId: 'vocabulary.program-participation',
    promptEn: 'Listen. What did the woman do on Saturday?',
    script: [{ speaker: 'man', ko: '토요일에 뭐 했어요?' }, { speaker: 'woman', ko: '공원에서 자원 봉사를 했어요. 사람들하고 같이 청소했어요.' }],
    scriptEn: 'Man: What did you do on Saturday? Woman: I volunteered at the park. I cleaned up together with other people.',
    choices: ['수업을 들었어요.', '무료 진료를 받았어요.', '자원 봉사를 했어요.', '상담을 받았어요.'], correctChoiceId: 'c',
    explanation: '자원 봉사를 하다 is to volunteer: to help without being paid.',
  }),
  l({
    id: 'ch25-l004', conceptId: 'grammar.gi-ttaemune-reason',
    promptEn: 'Listen. Why doesn’t the man want coffee?',
    script: [{ speaker: 'woman', ko: '커피 마실래요?' }, { speaker: 'man', ko: '아니요, 괜찮아요. 저녁에 커피를 마시면 잠을 못 자기 때문에 안 마셔요.' }],
    scriptEn: 'Woman: Would you like some coffee? Man: No, thank you. I don’t drink coffee in the evening because then I can’t sleep.',
    choices: ['커피가 비싸기 때문에', '잠을 못 자기 때문에', '배가 아프기 때문에', '커피가 뜨겁기 때문에'], correctChoiceId: 'b',
    explanation: '잠을 못 자기 때문에 is his reason: he can’t sleep if he drinks coffee in the evening.',
  }),
  l({
    id: 'ch25-l005', conceptId: 'vocabulary.education-programs',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '내일 회사에서 무슨 교육을 받아요?' }],
    scriptEn: 'What kind of training are you getting at work tomorrow?',
    choices: ['네, 회사원이에요.', '교육이 어제 끝났어요.', '회사가 아주 커요.', '안전 교육을 받아요.'], correctChoiceId: 'd',
    explanation: '무슨 교육 asks what kind of training, so name one: 안전 교육, safety education.',
  }),
  l({
    id: 'ch25-l006', conceptId: 'grammar.eureo-purpose',
    promptEn: 'Listen. What did the man come to do?',
    script: [{ speaker: 'man', ko: '어제 여기에서 이 신발을 샀는데 좀 작아요. 그래서 바꾸러 왔어요.' }],
    scriptEn: 'I bought these shoes here yesterday, but they’re a little small. So I came to exchange them.',
    choices: ['신발을 사러', '신발을 찾으러', '신발을 바꾸러', '신발을 팔러'], correctChoiceId: 'c',
    explanation: '바꾸러 왔어요 means “I came to exchange them.” He already bought the shoes (샀는데) yesterday.',
  }),
  l({
    id: 'ch25-l007', conceptId: 'grammar.gi-ttaemune-reason',
    promptEn: 'Listen. What will the woman do today?',
    script: [{ speaker: 'man', ko: '오늘 산에 가지요?' }, { speaker: 'woman', ko: '아니요, 비 때문에 못 가요. 집에서 영화를 볼 거예요.' }],
    scriptEn: 'Man: You’re going to the mountains today, right? Woman: No, I can’t go because of the rain. I’m going to watch a movie at home.',
    choices: ['산에 가요.', '영화를 봐요.', '우산을 사요.', '집을 청소해요.'], correctChoiceId: 'b',
    explanation: '비 때문에 못 가요: the rain stops her from going, so she will watch a movie at home.',
  }),
  l({
    id: 'ch25-l008', conceptId: 'culture.foreign-worker-counseling',
    promptEn: 'Listen. How did the man get counseling?',
    script: [{ speaker: 'woman', ko: '상담을 어떻게 받았어요?' }, { speaker: 'man', ko: '외국인력상담센터에 전화했어요. 한국어가 어려워서 영어로 이야기했어요.' }],
    scriptEn: 'Woman: How did you get counseling? Man: I called the Foreign Workers Counseling Center. Korean is difficult for me, so I spoke in English.',
    choices: ['영어로 전화했어요.', '한국어로 전화했어요.', '영어로 편지를 썼어요.', '친구하고 센터에 갔어요.'], correctChoiceId: 'a',
    explanation: 'He called (전화했어요) and spoke in English (영어로). The center offers counseling in many languages.',
  }),
]
