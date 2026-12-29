import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 58 (working conditions and pay, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch58')

export const chapter58Listening: ListeningItem[] = [
  l({
    id: 'ch58-l001', conceptId: 'grammar.eumyeon-joketda',
    promptEn: 'Listen. What does the woman hope for?',
    script: [{ speaker: 'man', ko: '휴가 때 뭐 하고 싶어요?' }, { speaker: 'woman', ko: '제주도에 가면 좋겠어요. 아직 한 번도 못 가 봤거든요.' }],
    scriptEn: 'Man: What do you want to do on your vacation? Woman: I’d love to go to Jeju Island. I’ve never been there.',
    choices: ['집에서 쉬는 것', '고향에 가는 것', '일을 하는 것', '제주도에 가는 것'], correctChoiceId: 'd',
    explanation: '제주도에 가면 좋겠어요: she hopes to go to Jeju Island.',
  }),
  l({
    id: 'ch58-l002', conceptId: 'grammar.ppunman-anira',
    promptEn: 'Listen. What does the man like about the company?',
    script: [{ speaker: 'woman', ko: '새 회사는 어때요?' }, { speaker: 'man', ko: '월급이 많을 뿐만 아니라 일도 재미있어요.' }],
    scriptEn: 'Woman: How is your new company? Man: Not only is the pay good, but the work is interesting, too.',
    choices: ['월급만 좋아요.', '월급과 일이 다 좋아요.', '집에서 가까워요.', '휴가가 길어요.'], correctChoiceId: 'b',
    explanation: '월급이 많을 뿐만 아니라 일도 재미있어요: both the pay and the work.',
  }),
  l({
    id: 'ch58-l003', conceptId: 'vocabulary.working-conditions',
    promptEn: 'Listen. When is payday?',
    script: [{ speaker: 'man', ko: '임금 지급일이 언제예요?' }, { speaker: 'woman', ko: '매달 십 일이에요. 십 일이 휴일이면 구 일에 줘요.' }],
    scriptEn: 'Man: When is payday? Woman: The 10th of every month. If the 10th is a holiday, they pay on the 9th.',
    choices: ['매달 9일', '매달 19일', '매달 10일', '매달 20일'], correctChoiceId: 'c',
    explanation: '매달 십 일이에요: the 10th of every month.',
  }),
  l({
    id: 'ch58-l004', conceptId: 'vocabulary.pay-stub',
    promptEn: 'Listen. Why is the man’s pay higher this month?',
    script: [{ speaker: 'woman', ko: '이번 달 월급이 많이 들어왔네요.' }, { speaker: 'man', ko: '네, 밤에 일을 많이 해서 야간 수당이 나왔어요.' }],
    scriptEn: 'Woman: You got a lot of pay this month. Man: Yes, I worked many nights, so I got night-work pay.',
    choices: ['밤에 일해서', '상여금을 받아서', '월급이 올라서', '세금을 안 내서'], correctChoiceId: 'a',
    explanation: '밤에 일을 많이 해서 야간 수당이 나왔어요: he worked at night.',
  }),
  l({
    id: 'ch58-l005', conceptId: 'grammar.eumyeon-joketda',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '저 다음 주에 고향에 가요. 일 년 만에 가족을 만나요.' }],
    scriptEn: 'I’m going home next week. I’ll see my family for the first time in a year.',
    choices: ['아니요, 고향이 멀어요.', '좋겠어요! 저도 가족을 만나면 좋겠어요.', '네, 다음 주에 오면 안 돼요.', '가족이 몇 명이면 돼요?'], correctChoiceId: 'b',
    explanation: '좋겠어요! means “Lucky you!”, and then the speaker shares the same wish.',
  }),
  l({
    id: 'ch58-l006', conceptId: 'vocabulary.working-conditions',
    promptEn: 'Listen. How long is the probationary period?',
    script: [{ speaker: 'woman', ko: '계약 기간은 삼 년이지요? 수습 기간도 있어요?' }, { speaker: 'man', ko: '네, 두 달이에요. 그 후에 월급이 조금 올라요.' }],
    scriptEn: 'Woman: The contract is for three years, right? Is there a probationary period, too? Man: Yes, two months. After that, your pay goes up a little.',
    choices: ['3년', '3개월', '2년', '2개월'], correctChoiceId: 'd',
    explanation: '네, 두 달이에요: two months. Three years is the whole contract.',
  }),
  l({
    id: 'ch58-l007', conceptId: 'grammar.ppunman-anira',
    promptEn: 'Listen. What does the restaurant sell?',
    script: [{ speaker: 'man', ko: '저 식당은 냉면만 팔아요?' }, { speaker: 'woman', ko: '아니요, 냉면뿐만 아니라 만두하고 갈비탕도 있어요.' }],
    scriptEn: 'Man: Does that restaurant sell only cold noodles? Woman: No, they have not only cold noodles but also dumplings and short-rib soup.',
    choices: ['여러 가지 음식', '냉면만', '만두만', '갈비탕만'], correctChoiceId: 'a',
    explanation: '냉면뿐만 아니라 만두하고 갈비탕도: several kinds of food.',
  }),
  l({
    id: 'ch58-l008', conceptId: 'culture.standard-labor-contract',
    promptEn: 'Listen. What does the woman tell the man to check?',
    script: [{ speaker: 'man', ko: '내일 계약서에 서명할 거예요.' }, { speaker: 'woman', ko: '서명하기 전에 숙식비를 누가 내는지 꼭 확인하세요.' }],
    scriptEn: 'Man: I’m going to sign the contract tomorrow. Woman: Before you sign, be sure to check who pays for housing and meals.',
    choices: ['회사가 어디에 있는지', '동료가 몇 명인지', '집과 밥값을 누가 내는지', '옷을 주는지'], correctChoiceId: 'c',
    explanation: '숙식비를 누가 내는지: who pays for housing and meals.',
  }),
]
