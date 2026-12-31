import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 10. All items are draft. */
const q = questionMaker('ch10')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter10Questions: Question[] = [
  // Describing things
  q({
    id: 'ch10-q001', conceptId: 'vocabulary.item-descriptions', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word is the opposite of 싸다 (to be cheap)?',
    choices: ['비싸다', '적다', '가볍다', '짧다'], correctChoiceId: 'a',
    explanation: '비싸다 is to be expensive, the opposite of 싸다.',
  }),
  q({
    id: 'ch10-q002', conceptId: 'vocabulary.item-descriptions', format: 'vocabulary', difficulty: 2,
    prompt: 'The milk is past its date and smells bad. Which word fits?',
    choices: ['싱싱하다', '상하다', '크다', '많다'], correctChoiceId: 'b',
    explanation: '상하다 is to be spoiled. 싱싱하다 is the opposite: to be fresh.',
  }),
  q({
    id: 'ch10-q003', conceptId: 'vocabulary.item-descriptions', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '가방에 책이 많아요. 가방이 정말 (          ).' },
    choices: ['가벼워요', '짧아요', '무거워요', '적어요'], correctChoiceId: 'c',
    explanation: 'A bag full of books is heavy: 무거워요 (from 무겁다).',
  }),
  q({
    id: 'ch10-q004', conceptId: 'vocabulary.item-descriptions', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 그 연필이 길어요?\n나: 아니요, (          ).' },
    choices: ['길어요', '커요', '비싸요', '짧아요'], correctChoiceId: 'd',
    explanation: '아니요 means it is not long, so it is short: 짧아요.',
  }),

  // Fruit and shop words
  q({
    id: 'ch10-q005', conceptId: 'vocabulary.fruit-and-shop-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means strawberry?',
    choices: ['수박', '오렌지', '딸기', '사과'], correctChoiceId: 'c',
    explanation: '딸기 is strawberry. 수박 is watermelon.',
  }),
  q({
    id: 'ch10-q006', conceptId: 'vocabulary.fruit-and-shop-words', format: 'vocabulary', difficulty: 1,
    prompt: 'What is 원?',
    choices: ['The Korean currency', 'A box', 'A fruit', 'A coin'], correctChoiceId: 'a',
    explanation: '원 is won (Korean currency): 천 원, 만 원.',
  }),

  // Money and paying
  q({
    id: 'ch10-q007', conceptId: 'vocabulary.money-and-paying', format: 'vocabulary', difficulty: 1,
    prompt: 'How do you say 10,000 in Korean?',
    choices: ['천', '만', '백', '십'], correctChoiceId: 'b',
    explanation: '만 is ten thousand. 천 is a thousand and 백 a hundred.',
  }),
  q({
    id: 'ch10-q008', conceptId: 'vocabulary.money-and-paying', format: 'vocabulary', difficulty: 2,
    prompt: 'You take a shirt back to the shop and get your money back. Which word is this?',
    choices: ['교환하다', '포장하다', '환불하다', '계산하다'], correctChoiceId: 'c',
    explanation: '환불하다 is to refund. 교환하다 is to exchange it for another item.',
  }),
  q({
    id: 'ch10-q009', conceptId: 'vocabulary.money-and-paying', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means gift certificate?',
    choices: ['신용카드', '현금', '지폐', '상품권'], correctChoiceId: 'd',
    explanation: '상품권 is a gift certificate. 현금 is cash and 지폐 a banknote.',
  }),
  q({
    id: 'ch10-q010', conceptId: 'vocabulary.money-and-paying', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 시계는 (          )이 너무 비싸요.' },
    choices: ['값', '돈', '동전', '원'], correctChoiceId: 'a',
    explanation: '값 is the price, and a price can be 비싸다. 돈 is money itself.',
  }),

  // More shopping words
  q({
    id: 'ch10-q011', conceptId: 'vocabulary.shopping-extra-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means shoes?',
    choices: ['바지', '신발', '가방', '상자'], correctChoiceId: 'b',
    explanation: '신발 is shoes. 바지 is pants.',
  }),
  q({
    id: 'ch10-q012', conceptId: 'vocabulary.shopping-extra-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “together”?',
    choices: ['함께', '잘', '좀', '많이'], correctChoiceId: 'a',
    explanation: '함께 is together: 친구하고 함께 시장에 가요.',
  }),

  // -네요
  q({
    id: 'ch10-q013', conceptId: 'grammar.neyo-exclamation', format: 'grammar', difficulty: 1,
    prompt: 'You taste the stew and are pleasantly surprised. What do you say?',
    choices: ['된장찌개가 맛있었어요.', '된장찌개가 맛있네요.', '된장찌개가 맛있어요?', '된장찌개가 맛없어요.'], correctChoiceId: 'b',
    explanation: '-네요 reacts to something you notice right now, such as a taste.',
  }),
  q({
    id: 'ch10-q014', conceptId: 'grammar.neyo-exclamation', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['머리가 정말 길네요.', '머리가 정말 기네요.', '머리가 정말 길어네요.', '머리가 정말 길으네요.'], correctChoiceId: 'b',
    explanation: 'A stem ending in ㄹ drops it before 네요.',
  }),
  q({
    id: 'ch10-q015', conceptId: 'grammar.neyo-exclamation', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '와, 이 상자가 정말 (          ).' },
    choices: ['무거워네요', '무거우네요', '무겁네요', '무겁어네요'], correctChoiceId: 'c',
    explanation: '네요 starts with a consonant, so the ㅂ of 무겁다 stays. The ㅂ only changes before 아/어.',
  }),
  q({
    id: 'ch10-q016', conceptId: 'grammar.neyo-exclamation', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 이 신발은 만 원이에요.\n나: (          )' },
    choices: ['신발이 정말 싸네요.', '신발이 정말 크네요.', '신발을 환불해 주세요.', '신발이 상했네요.'], correctChoiceId: 'a',
    explanation: 'The shop owner tells you the price, so you react to the price: 싸네요.',
  }),
  q({
    id: 'ch10-q017', conceptId: 'grammar.neyo-exclamation', format: 'grammar', difficulty: 2,
    prompt: 'When is -네요 natural?',
    choices: ['Telling someone your own name', 'Seeing your friend’s new bag for the first time', 'Asking the price of a shirt', 'Ordering at a restaurant'], correctChoiceId: 'b',
    explanation: '-네요 reacts to something you have just noticed, like a friend’s new bag: 가방이 예쁘네요.',
  }),

  // -아/어 주세요
  q({
    id: 'ch10-q018', conceptId: 'grammar.a-eo-juseyo', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 우유가 상했어요. (          ).' },
    choices: ['환불해요 주세요', '환불하어 주세요', '환불해 주세요', '환불한 주세요'], correctChoiceId: 'c',
    explanation: 'A 하다 verb becomes 해, then add 주세요.',
  }),
  q({
    id: 'ch10-q019', conceptId: 'grammar.a-eo-juseyo', format: 'grammar', difficulty: 2,
    prompt: 'Ask the shop owner to put the oranges in a box.',
    choices: ['오렌지를 상자에 넣아 주세요.', '오렌지를 상자에 너어 주세요.', '오렌지를 상자에 넣고 주세요.', '오렌지를 상자에 넣어 주세요.'], correctChoiceId: 'd',
    explanation: 'The last vowel of 넣다 is ㅓ, so it takes 어, and the ㅎ is still written.',
  }),
  q({
    id: 'ch10-q020', conceptId: 'grammar.a-eo-juseyo', format: 'dialogue-completion', difficulty: 2,
    prompt: 'The watch is a present. Choose what goes in the blank.',
    context: { kind: 'dialogue', text: '가: 이 시계 주세요. 그리고 (          ).\n나: 네, 알겠습니다.' },
    choices: ['포장하 주세요', '포장해요 주세요', '포장한 주세요', '포장해 주세요'], correctChoiceId: 'd',
    explanation: '포장하다 is a 하다 verb, so it becomes 포장해 주세요.',
  }),
  q({
    id: 'ch10-q021', conceptId: 'grammar.a-eo-juseyo', format: 'sentence-completion', difficulty: 2,
    prompt: 'Ask a coworker to come to the company tomorrow afternoon. Choose what goes in the blank.',
    context: { kind: 'sentence', text: '내일 오후에 회사에 (          ).' },
    choices: ['와 주세요', '오아 주세요', '와요 주세요', '오 주세요'], correctChoiceId: 'a',
    explanation: '오다 joins with 아 into 와, as in 와요. Drop 요 and add 주세요.',
  }),
  q({
    id: 'ch10-q022', conceptId: 'grammar.a-eo-juseyo', format: 'grammar', difficulty: 2,
    prompt: 'Which sentence asks someone to do something for you?',
    choices: ['여기에서 계산했어요.', '여기에서 계산하네요.', '여기에서 계산해 주세요.', '여기에서 계산해요?'], correctChoiceId: 'c',
    explanation: '-아/어 주세요 asks someone to do something for you. The others report, react or ask a question.',
  }),

  // Reading
  q({
    id: 'ch10-q023', conceptId: 'vocabulary.item-descriptions', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 어제 친구하고 시장에 갔어요. 과일이 싱싱하고 쌌어요. 저는 수박 한 개를 샀어요. 친구는 딸기 두 상자를 샀어요. 수박은 만 원이었어요.' },
    choices: ['과일이 비쌌어요.', '친구는 수박을 샀어요.', '저는 딸기 두 상자를 샀어요.', '수박은 만 원이었어요.'], correctChoiceId: 'd',
    explanation: 'The watermelon was 만 원. The fruit was cheap, and the friend bought the strawberries.',
  }),

  // Culture
  q({
    id: 'ch10-q024', conceptId: 'culture.unmanned-stores', format: 'reading', difficulty: 1,
    prompt: 'At an unmanned store (무인 판매점), how do you usually pay?',
    choices: ['Scan your items and pay yourself by card or phone', 'Pay a clerk at the counter', 'Pay at the end of the month', 'You don’t need to pay'], correctChoiceId: 'a',
    explanation: 'There is no staff inside: you scan your items and pay at a machine, usually by card or phone.',
  }),
  q({
    id: 'ch10-q025', conceptId: 'culture.unmanned-stores', format: 'reading', difficulty: 2,
    prompt: 'Why should you scan every item at an unmanned store, even late at night?',
    choices: ['A clerk checks your bag at the door', 'Cameras record the store, and leaving without paying is theft', 'The door will not open otherwise', 'You get a discount for each scan'], correctChoiceId: 'b',
    explanation: 'Cameras record everything and owners check them. Not paying is stealing, whether or not anyone is there.',
  }),
  q({
    id: 'ch10-q026', conceptId: 'vocabulary.shopping-extra-words', format: 'vocabulary', difficulty: 2,
    prompt: 'What does 들다 mean?',
    choices: ['to close', 'to be messy', 'to put in', 'to hold'], correctChoiceId: 'd',
    explanation: '들다 is to hold. 닫다 is to close and 넣다 to put in.',
  }),
  q({
    id: 'ch10-q027', conceptId: 'vocabulary.fruit-and-shop-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one is not a fruit?',
    choices: ['상자', '수박', '딸기', '오렌지'], correctChoiceId: 'a',
    explanation: '상자 is a box. 수박 is watermelon, 딸기 is strawberry and 오렌지 is orange.',
  }),
  q({
    id: 'ch10-q028', conceptId: 'vocabulary.fruit-and-shop-words', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 수박이 얼마예요?\n나: 만 (          )이에요.' },
    choices: ['분', '원', '월', '층'], correctChoiceId: 'b',
    explanation: '얼마예요? asks the price, and Korean prices are in 원: 만 원 is 10,000 won.',
  }),
  q({
    id: 'ch10-q029', conceptId: 'culture.unmanned-stores', format: 'reading', difficulty: 1,
    prompt: 'The screen in a store says 셀프 계산. What should you do?',
    choices: ['Wait for a clerk to come', 'Show your ID at the door', 'Pay by yourself at the machine', 'Ask for your money back'], correctChoiceId: 'c',
    explanation: '셀프 is self and 계산 is paying, so you scan your items and pay by yourself.',
  }),
  q({
    id: 'ch10-q030', conceptId: 'culture.unmanned-stores', format: 'reading', difficulty: 2,
    prompt: 'Why can you use an unmanned store even with little Korean?',
    choices: ['A clerk speaks every language', 'Every item has the same price', 'You order by phone first', 'The screen shows pictures and prices'], correctChoiceId: 'd',
    explanation: 'There is no clerk to talk to. You follow the pictures and prices on the screen.',
  }),
]
