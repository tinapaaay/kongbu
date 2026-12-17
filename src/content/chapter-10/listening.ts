import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 10 (Shopping). Original scripts using only grammar taught through Chapter 10, plus
 * the fixed phrase 어서 오세요; none reuse the book's dialogues or its p.149 listening items. Read aloud by the
 * device's own Korean voice. All draft.
 */
const l = listeningMaker('ch10')

export const chapter10Listening: ListeningItem[] = [
  l({
    id: 'ch10-l001', conceptId: 'vocabulary.item-descriptions',
    promptEn: 'Listen. What is the bag like?',
    script: [{ speaker: 'woman', ko: '이 가방은 작고 가벼워요.' }],
    scriptEn: 'This bag is small and light.',
    choices: ['Small and light', 'Big and heavy', 'Small and heavy', 'Big and light'], correctChoiceId: 'a',
    explanation: '작고 is small (and), and 가벼워요 is light.',
  }),
  l({
    id: 'ch10-l002', conceptId: 'vocabulary.money-and-paying',
    promptEn: 'Listen. How much are the shoes?',
    script: [{ speaker: 'man', ko: '이 신발은 이만 칠천 원이에요.' }],
    scriptEn: 'These shoes are 27,000 won.',
    choices: ['₩17,000', '₩27,000', '₩72,000', '₩20,700'], correctChoiceId: 'b',
    explanation: '이만 is 20,000 and 칠천 is 7,000.',
  }),
  l({
    id: 'ch10-l003', conceptId: 'grammar.neyo-exclamation',
    promptEn: 'Listen. What does the man think of the strawberries?',
    script: [
      { speaker: 'woman', ko: '딸기 한 상자에 오천 원이에요.' },
      { speaker: 'man', ko: '와, 정말 싸네요.' },
    ],
    scriptEn: 'It’s 5,000 won for a box of strawberries. — Wow, that’s really cheap!',
    choices: ['They look fresh', 'They are too expensive', 'They are cheap', 'They are spoiled'], correctChoiceId: 'c',
    explanation: '싸네요 reacts to the price: it’s cheap.',
  }),
  l({
    id: 'ch10-l004', conceptId: 'grammar.a-eo-juseyo',
    promptEn: 'Listen. What does the woman ask for?',
    script: [{ speaker: 'woman', ko: '이 과일 좀 포장해 주세요.' }],
    scriptEn: 'Please wrap up this fruit.',
    choices: ['A discount', 'A refund', 'An exchange', 'To have it wrapped up'], correctChoiceId: 'd',
    explanation: '포장해 주세요 asks the shop to wrap it up.',
  }),
  l({
    id: 'ch10-l005', conceptId: 'vocabulary.money-and-paying',
    promptEn: 'Listen. What does the man have a lot of?',
    script: [{ speaker: 'man', ko: '저는 지폐가 없어요. 동전이 많이 있어요.' }],
    scriptEn: 'I don’t have any banknotes. I have a lot of coins.',
    choices: ['Banknotes', 'Coins', 'Gift certificates', 'Credit cards'], correctChoiceId: 'b',
    explanation: '지폐가 없어요 is no banknotes; 동전이 많이 있어요 is a lot of coins.',
  }),
  l({
    id: 'ch10-l006', conceptId: 'grammar.a-eo-juseyo',
    promptEn: 'Listen. What does the man want?',
    script: [
      { speaker: 'woman', ko: '어서 오세요.' },
      { speaker: 'man', ko: '어제 이 시계를 샀어요. 환불해 주세요.' },
    ],
    scriptEn: 'Welcome. — I bought this watch yesterday. Please give me a refund.',
    choices: ['His money back', 'A cheaper watch', 'Gift wrapping', 'A paper bag'], correctChoiceId: 'a',
    explanation: '환불해 주세요 asks for a refund: his money back.',
  }),
  l({
    id: 'ch10-l007', conceptId: 'vocabulary.item-descriptions',
    promptEn: 'Listen. What does the woman say about the oranges?',
    script: [{ speaker: 'woman', ko: '오렌지가 많고 싱싱하네요.' }],
    scriptEn: 'There are lots of oranges, and they look fresh!',
    choices: ['Few and fresh', 'Many and spoiled', 'Few and spoiled', 'Many and fresh'], correctChoiceId: 'd',
    explanation: '많고 is many (and), and 싱싱하네요 is fresh.',
  }),
  l({
    id: 'ch10-l008', conceptId: 'vocabulary.fruit-and-shop-words',
    promptEn: 'Listen. What does the man buy?',
    script: [{ speaker: 'man', ko: '오렌지 세 개하고 수박 한 개 주세요.' }],
    scriptEn: 'Three oranges and one watermelon, please.',
    choices: ['Three watermelons and an orange', 'Three oranges and two watermelons', 'Three oranges and a watermelon', 'One orange and three watermelons'], correctChoiceId: 'c',
    explanation: '오렌지 세 개 is three oranges, and 수박 한 개 is one watermelon.',
  }),
]
