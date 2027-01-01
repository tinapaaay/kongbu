import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 57 (the Employment Permit System, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch57')

export const chapter57Listening: ListeningItem[] = [
  l({
    id: 'ch57-l001', conceptId: 'grammar.neun-jul-alatda',
    promptEn: 'Listen. What did the woman think?',
    script: [{ speaker: 'man', ko: '저 형 없어요. 누나만 있어요.' }, { speaker: 'woman', ko: '그래요? 어제 같이 온 분이 형인 줄 알았어요.' }],
    scriptEn: 'Man: I don’t have a brother. I only have a sister. Woman: Really? I thought the person who came with you yesterday was your brother.',
    choices: ['남자에게 누나가 있어요.', '어제 온 사람이 형이에요.', '남자가 혼자 왔어요.', '남자는 결혼했어요.'], correctChoiceId: 'b',
    explanation: '형인 줄 알았어요: she thought it was his brother, but it wasn’t.',
  }),
  l({
    id: 'ch57-l002', conceptId: 'grammar.ge-doeda',
    promptEn: 'Listen. What news does the man have?',
    script: [{ speaker: 'man', ko: '저 다음 달부터 인천에서 일하게 됐어요.' }, { speaker: 'woman', ko: '축하해요! 이사도 해야겠네요.' }],
    scriptEn: 'Man: I’ll be working in Incheon from next month. Woman: Congratulations! You’ll have to move, too.',
    choices: ['고향에 돌아가요.', '결혼을 해요.', '학교에 들어가요.', '일하는 곳이 바뀌어요.'], correctChoiceId: 'd',
    explanation: '인천에서 일하게 됐어요: he will work in Incheon.',
  }),
  l({
    id: 'ch57-l003', conceptId: 'vocabulary.eps-industries',
    promptEn: 'Listen. What industry did the woman apply for?',
    script: [{ speaker: 'man', ko: '저는 제조업을 신청했어요. 수미 씨는요?' }, { speaker: 'woman', ko: '저는 농사를 지어 봐서 농업으로 했어요.' }],
    scriptEn: 'Man: I applied for manufacturing. What about you, Sumi? Woman: I’ve done farming, so I chose agriculture.',
    choices: ['농업', '제조업', '어업', '광업'], correctChoiceId: 'a',
    explanation: '농업으로 했어요: she chose agriculture.',
  }),
  l({
    id: 'ch57-l004', conceptId: 'vocabulary.eps-procedures',
    promptEn: 'Listen. When is the skills test?',
    script: [{ speaker: 'woman', ko: '한국어 시험은 지난주에 끝났지요? 기능 시험은 언제예요?' }, { speaker: 'man', ko: '이번 달 이십오 일이에요.' }],
    scriptEn: 'Woman: The Korean test finished last week, right? When is the skills test? Man: It’s on the 25th of this month.',
    choices: ['지난주', '이번 달 15일', '이번 달 25일', '다음 달 25일'], correctChoiceId: 'c',
    explanation: '이번 달 이십오 일이에요: the 25th of this month.',
  }),
  l({
    id: 'ch57-l005', conceptId: 'grammar.ge-doeda',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '한국에는 어떻게 오게 됐어요?' }],
    scriptEn: 'How did you come to be in Korea?',
    choices: ['비행기가 비싸요.', '한국어 시험에 합격해서 일하러 오게 됐어요.', '네, 내일 오게 하세요.', '한국은 겨울이 추워요.'], correctChoiceId: 'b',
    explanation: '어떻게 오게 됐어요? asks for the reason you came, so tell your story.',
  }),
  l({
    id: 'ch57-l006', conceptId: 'grammar.neun-jul-alatda',
    promptEn: 'Listen. What didn’t the man know?',
    script: [{ speaker: 'woman', ko: '오늘 회식인데 왜 안 왔어요?' }, { speaker: 'man', ko: '정말요? 회식이 있는 줄 몰랐어요. 문자를 못 봤어요.' }],
    scriptEn: 'Woman: Today is the staff dinner. Why didn’t you come? Man: Really? I didn’t know there was a staff dinner. I didn’t see the message.',
    choices: ['식당이 어디인지', '누가 오는지', '내일 쉬는 날인 것', '회식이 있는 것'], correctChoiceId: 'd',
    explanation: '회식이 있는 줄 몰랐어요: he didn’t know about the dinner.',
  }),
  l({
    id: 'ch57-l007', conceptId: 'vocabulary.eps-procedures',
    promptEn: 'Listen. What is the man doing now?',
    script: [{ speaker: 'woman', ko: '요즘 뭐 해요? 일 시작했어요?' }, { speaker: 'man', ko: '아니요, 지금은 취업 교육을 받고 있어요. 다음 주에 회사로 가요.' }],
    scriptEn: 'Woman: What are you doing these days? Have you started work? Man: No, I’m having employment training now. I go to the company next week.',
    choices: ['교육을 받고 있어요.', '회사에서 일하고 있어요.', '시험을 준비하고 있어요.', '비자를 기다리고 있어요.'], correctChoiceId: 'a',
    explanation: '취업 교육을 받고 있어요: he is in training.',
  }),
  l({
    id: 'ch57-l008', conceptId: 'culture.employment-permit-system',
    promptEn: 'Listen. Who should the woman call?',
    script: [{ speaker: 'woman', ko: '계약서에 모르는 것이 있는데 누구한테 물어봐야 할까요?' }, { speaker: 'man', ko: '1350으로 전화해 보세요. 영어로도 상담해 줘요.' }],
    scriptEn: 'Woman: There’s something in my contract I don’t understand. Who should I ask? Man: Try calling 1350. They can help you in English, too.',
    choices: ['119', '112', '1350', '회사 친구'], correctChoiceId: 'c',
    explanation: '1350으로 전화해 보세요: the labor ministry’s helpline.',
  }),
]
