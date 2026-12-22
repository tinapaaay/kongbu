import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 24 (Bank, issue #21). Original scripts using only grammar taught through Chapter 24;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch24')

export const chapter24Listening: ListeningItem[] = [
  l({
    id: 'ch24-l001', conceptId: 'vocabulary.bank-accounts',
    promptEn: 'Listen. What is the woman’s ticket number?',
    script: [{ speaker: 'man', ko: '지금 이십삼 번이에요. 번호표가 몇 번이에요?' }, { speaker: 'woman', ko: '저는 이십오 번이에요. 조금 기다려야 돼요.' }],
    scriptEn: 'Man: They’re on number twenty-three now. What number is your ticket? Woman: I’m number twenty-five. I have to wait a little.',
    choices: ['이십 번', '이십삼 번', '이십사 번', '이십오 번'], correctChoiceId: 'd',
    explanation: 'She says 저는 이십오 번이에요 (25). Number 23 is being served now.',
  }),
  l({
    id: 'ch24-l002', conceptId: 'vocabulary.banking-tasks',
    promptEn: 'Listen. What is the man checking?',
    script: [{ speaker: 'woman', ko: '지금 뭐 해요?' }, { speaker: 'man', ko: '은행 앱에서 거래 내역을 확인하고 있어요.' }],
    scriptEn: 'Woman: What are you doing now? Man: I’m checking my transaction history in the bank app.',
    choices: ['거래 내역', '환율', '계좌 번호', '우편 요금'], correctChoiceId: 'a',
    explanation: '거래 내역 is the transaction history: the list of money going in and out.',
  }),
  l({
    id: 'ch24-l003', conceptId: 'grammar.euryeogo-purpose',
    promptEn: 'Listen. Why did the woman buy flowers?',
    script: [{ speaker: 'woman', ko: '내일이 어머니 생신이에요. 그래서 어머니께 드리려고 꽃을 샀어요.' }],
    scriptEn: 'Tomorrow is my mother’s birthday. So I bought flowers to give to her.',
    choices: ['집에 놓으려고', '친구에게 주려고', '어머니께 드리려고', '시장에서 팔려고'], correctChoiceId: 'c',
    explanation: '드리려고 gives her purpose: to give the flowers to her mother.',
  }),
  l({
    id: 'ch24-l004', conceptId: 'grammar.eu-myeon-doeda',
    promptEn: 'Listen. When does the man need to hand in the document?',
    script: [{ speaker: 'man', ko: '이 서류를 오늘 내야 돼요?' }, { speaker: 'woman', ko: '아니요, 금요일까지 내면 돼요.' }],
    scriptEn: 'Man: Do I have to hand in this document today? Woman: No, you just need to hand it in by Friday.',
    choices: ['오늘까지', '금요일까지', '토요일까지', '일요일까지'], correctChoiceId: 'b',
    explanation: '금요일까지 내면 돼요: by Friday is enough. It does not have to be today.',
  }),
  l({
    id: 'ch24-l005', conceptId: 'grammar.eu-myeon-doeda',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '도서관에서 책을 빌리고 싶은데 뭐가 필요해요?' }],
    scriptEn: 'I’d like to borrow a book from the library. What do I need?',
    choices: ['네, 책을 읽었어요.', '도서관이 아주 커요.', '아니요, 책이 아니에요.', '신분증만 보여 주면 돼요.'], correctChoiceId: 'd',
    explanation: 'She asks what she needs, so tell her what is enough: showing her ID, 보여 주면 돼요.',
  }),
  l({
    id: 'ch24-l006', conceptId: 'vocabulary.banking-tasks',
    promptEn: 'Listen. Why did the man buy dollars today?',
    script: [{ speaker: 'man', ko: '지난주에는 환율이 올랐는데 오늘은 내렸어요. 그래서 오늘 달러를 샀어요.' }],
    scriptEn: 'The exchange rate went up last week, but today it went down. So I bought dollars today.',
    choices: ['은행이 가까워서', '환율이 올라서', '환율이 내려서', '월급을 받아서'], correctChoiceId: 'c',
    explanation: '오늘은 내렸어요: the rate fell today, so dollars cost less. It rose (올랐는데) last week.',
  }),
  l({
    id: 'ch24-l007', conceptId: 'grammar.euryeogo-purpose',
    promptEn: 'Listen. What will the woman do at home?',
    script: [{ speaker: 'man', ko: '왜 벌써 집에 가요?' }, { speaker: 'woman', ko: '축구를 보려고 일찍 가요. 여덟 시에 시작해요.' }],
    scriptEn: 'Man: Why are you going home already? Woman: I’m going early to watch the soccer game. It starts at eight.',
    choices: ['축구를 해요.', '축구를 봐요.', '저녁을 만들어요.', '친구를 만나요.'], correctChoiceId: 'b',
    explanation: '축구를 보려고 means “to watch soccer.” She will watch it, not play it (축구를 하다).',
  }),
  l({
    id: 'ch24-l008', conceptId: 'culture.banks-in-korea',
    promptEn: 'Listen. Why was the bank closed?',
    script: [{ speaker: 'man', ko: '은행에 갔는데 문을 안 열었어요.' }, { speaker: 'woman', ko: '오늘은 공휴일이에요. 내일 아침에 다시 가 보세요.' }],
    scriptEn: 'Man: I went to the bank, but it wasn’t open. Woman: Today is a public holiday. Try going again tomorrow morning.',
    choices: ['오늘이 공휴일이어서', '사람이 많아서', '시간이 늦어서', '날씨가 나빠서'], correctChoiceId: 'a',
    explanation: '공휴일 is a public holiday. Banks in Korea usually close on public holidays.',
  }),
]
