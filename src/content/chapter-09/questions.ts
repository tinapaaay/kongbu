import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 9. All items are draft. */
const q = questionMaker('ch9')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter9Questions: Question[] = [
  // Dishes
  q({
    id: 'ch9-q001', conceptId: 'vocabulary.korean-dishes', format: 'vocabulary', difficulty: 1,
    prompt: 'Which dish is black-bean-sauce noodles?',
    choices: ['탕수육', '자장면', '우동', '라면'], correctChoiceId: 'b',
    explanation: '자장면 is black-bean-sauce noodles. 탕수육 is sweet and sour pork, often ordered with it.',
  }),
  q({
    id: 'ch9-q002', conceptId: 'vocabulary.korean-dishes', format: 'vocabulary', difficulty: 1,
    prompt: 'Which is soybean paste stew?',
    choices: ['김치찌개', '불고기', '된장찌개', '돈가스'], correctChoiceId: 'c',
    explanation: '된장찌개 is doenjang-jjigae (soybean paste stew). 김치찌개 is kimchi stew.',
  }),
  q({
    id: 'ch9-q003', conceptId: 'vocabulary.korean-dishes', format: 'vocabulary', difficulty: 2,
    prompt: 'Which one is not a noodle dish?',
    choices: ['우동', '라면', '자장면', '김밥'], correctChoiceId: 'd',
    explanation: '김밥 (gimbap) is rice rolled in seaweed. 우동, 라면 and 자장면 are all noodles.',
  }),

  // Likes and taste
  q({
    id: 'ch9-q004', conceptId: 'vocabulary.food-likes', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “to dislike”?',
    choices: ['좋아하다', '맛없다', '싫어하다', '맛있다'], correctChoiceId: 'c',
    explanation: '싫어하다 is to dislike. 맛없다 is about taste: to be not delicious.',
  }),
  q({
    id: 'ch9-q005', conceptId: 'vocabulary.food-likes', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 이 식당 불고기가 맛있어요?\n나: 아니요, (          ).' },
    choices: ['맛있어요', '맛없어요', '좋아해요', '싫어해요'], correctChoiceId: 'b',
    explanation: '아니요 answers “is it delicious?”, so the answer is 맛없어요. 싫어해요 needs a person who dislikes, with 을/를.',
  }),
  q({
    id: 'ch9-q006', conceptId: 'vocabulary.food-likes', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 치킨을 정말 (          ). 매일 먹어요.' },
    choices: ['좋아해요', '싫어해요', '맛없어요', '어려워요'], correctChoiceId: 'a',
    explanation: 'Someone who eats chicken every day likes it: 좋아해요.',
  }),

  // Native numbers
  q({
    id: 'ch9-q007', conceptId: 'vocabulary.native-numbers', format: 'vocabulary', difficulty: 1,
    prompt: 'What number is 여덟?',
    choices: ['6', '8', '9', '10'], correctChoiceId: 'b',
    explanation: '여덟 is eight. 여섯 is six, 아홉 nine and 열 ten.',
  }),
  q({
    id: 'ch9-q008', conceptId: 'vocabulary.native-numbers', format: 'vocabulary', difficulty: 2,
    prompt: 'Which is the native Korean word for 5, the one used with counting words?',
    choices: ['오', '넷', '여섯', '다섯'], correctChoiceId: 'd',
    explanation: '다섯 is five. 오 is also five, but it is the 일, 이, 삼 number used for dates and minutes.',
  }),
  q({
    id: 'ch9-q009', conceptId: 'vocabulary.native-numbers', format: 'dialogue-completion', difficulty: 2,
    prompt: 'There are four students. Choose what goes in the blank.',
    context: { kind: 'dialogue', text: '가: 식당에 학생이 몇 명 있어요?\n나: (          ) 명 있어요.' },
    choices: ['넷', '사', '네', '셋'], correctChoiceId: 'c',
    explanation: '넷 (four) shortens before a counting word, so four people is 네 명.',
  }),

  // Counting words
  q({
    id: 'ch9-q010', conceptId: 'vocabulary.counters', format: 'vocabulary', difficulty: 1,
    prompt: 'Which counting word do you use for books?',
    choices: ['권', '마리', '잔', '명'], correctChoiceId: 'a',
    explanation: '권 counts volumes: 책 두 권. 마리 is for animals, 잔 for cups and 명 for people.',
  }),
  q({
    id: 'ch9-q011', conceptId: 'vocabulary.counters', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '편의점에서 물을 세 (          ) 샀어요.' },
    choices: ['권', '명', '병', '마리'], correctChoiceId: 'c',
    explanation: 'Water from a shop comes in bottles, so 병.',
  }),
  q({
    id: 'ch9-q012', conceptId: 'vocabulary.counters', format: 'vocabulary', difficulty: 2,
    prompt: 'Which counting word shows respect when you count people?',
    choices: ['명', '개', '분', '잔'], correctChoiceId: 'c',
    explanation: '분 counts people respectfully, such as guests or older people. 명 is the everyday word.',
  }),
  q({
    id: 'ch9-q013', conceptId: 'vocabulary.counters', format: 'sentence-completion', difficulty: 3,
    prompt: 'You order a whole fried chicken. Choose what goes in the blank.',
    context: { kind: 'sentence', text: '치킨 한 (          ) 주세요.' },
    choices: ['마리', '명', '권', '잔'], correctChoiceId: 'a',
    explanation: 'A whole chicken is counted as an animal, with 마리. You will hear this at every chicken shop.',
  }),

  // 주세요
  q({
    id: 'ch9-q014', conceptId: 'grammar.juseyo-request', format: 'grammar', difficulty: 1,
    prompt: 'You want to order bulgogi. What do you say?',
    choices: ['불고기 있어요.', '불고기 주세요.', '불고기 먹어요.', '불고기가 맛있어요.'], correctChoiceId: 'b',
    explanation: 'To ask for something, put 주세요 after it.',
  }),
  q({
    id: 'ch9-q015', conceptId: 'grammar.juseyo-request', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['우동 둘 그릇 주세요.', '우동 이 그릇 주세요.', '우동 그릇 두 주세요.', '우동 두 그릇 주세요.'], correctChoiceId: 'd',
    explanation: 'The order is food, number, counting word, 주세요. Use the native number, and 둘 shortens to 두.',
  }),
  q({
    id: 'ch9-q016', conceptId: 'grammar.juseyo-request', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 어서 오세요. 뭐 드시겠어요?\n나: (          )' },
    choices: ['라면 한 그릇 주세요.', '라면을 좋아해요?', '라면이 없어요.', '라면 한 그릇 있어요.'], correctChoiceId: 'a',
    explanation: 'The server asks what you would like, so you order with 주세요.',
  }),
  q({
    id: 'ch9-q017', conceptId: 'grammar.juseyo-request', format: 'grammar', difficulty: 2,
    prompt: 'You want two bottles of juice. What do you say?',
    choices: ['주스 두 병 주세요.', '주스 두 잔 주세요.', '주스 둘 병 주세요.', '주스 이 병 주세요.'], correctChoiceId: 'a',
    explanation: 'Bottles are 병, and two before a counting word is 두. 잔 would be two cups.',
  }),
  q({
    id: 'ch9-q018', conceptId: 'grammar.juseyo-request', format: 'sentence-completion', difficulty: 1,
    prompt: 'You need tissues at your table. Choose what goes in the blank.',
    context: { kind: 'sentence', text: '여기 휴지 좀 (          ).' },
    choices: ['닦아요', '먹어요', '좋아해요', '주세요'], correctChoiceId: 'd',
    explanation: '좀 … 주세요 is a polite way to ask for something.',
  }),

  // 하고
  q({
    id: 'ch9-q019', conceptId: 'grammar.hago-and-with', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 점심에 김밥(          ) 라면을 먹었어요.' },
    choices: ['하고', '도', '을', '에'], correctChoiceId: 'a',
    explanation: '하고 joins two foods: gimbap and ramen. Only the last one takes 을/를.',
  }),
  q({
    id: 'ch9-q020', conceptId: 'grammar.hago-and-with', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '토요일에 친구(          ) 자장면을 먹었어요.' },
    choices: ['를', '하고', '에서', '이'], correctChoiceId: 'b',
    explanation: 'After a person, 하고 means “with”: I ate with a friend.',
  }),
  q({
    id: 'ch9-q021', conceptId: 'grammar.hago-and-with', format: 'sentence-completion', difficulty: 2,
    prompt: 'This sentence is written in a formal style. Choose what goes in the blank.',
    context: { kind: 'sentence', text: '식당에서 탕수육(          ) 자장면을 먹었습니다.' },
    choices: ['와', '과', '을', '도'], correctChoiceId: 'b',
    explanation: '탕수육 ends in a consonant (ㄱ), so the written form is 과. 와 follows a vowel.',
  }),
  q({
    id: 'ch9-q022', conceptId: 'grammar.hago-and-with', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 편의점에서 뭐 샀어요?\n나: (          )' },
    choices: ['과자하고 주스가 샀어요.', '과자를하고 주스를 샀어요.', '과자하고를 주스 샀어요.', '과자하고 주스를 샀어요.'], correctChoiceId: 'd',
    explanation: '하고 goes straight on the first noun, and only the last noun takes the object marker 을/를.',
  }),
  q({
    id: 'ch9-q023', conceptId: 'grammar.hago-and-with', format: 'grammar', difficulty: 3,
    prompt: 'In which sentence does 하고 mean “with”?',
    choices: ['형하고 누나가 있어요.', '라면하고 김밥을 먹어요.', '어머니하고 시장에 갔어요.', '치킨하고 피자를 좋아해요.'], correctChoiceId: 'c',
    explanation: 'Going to the market with your mother: 하고 links the person you did it with. The others list two people or two foods.',
  }),
  q({
    id: 'ch9-q024', conceptId: 'grammar.hago-and-with', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 주말에 친구하고 식당에 갔어요. 저는 된장찌개를 먹었어요. 친구는 돈가스하고 우동을 먹었어요. 된장찌개가 정말 맛있었어요.' },
    choices: ['저는 가족하고 식당에 갔어요.', '친구는 된장찌개를 먹었어요.', '된장찌개가 맛없었어요.', '친구는 우동을 먹었어요.'], correctChoiceId: 'd',
    explanation: 'The friend had pork cutlet and udon. The writer went with a friend, not family, and the stew was delicious.',
  }),

  // Culture
  q({
    id: 'ch9-q025', conceptId: 'culture.korean-meals', format: 'reading', difficulty: 1,
    prompt: 'At most Korean restaurants, the side dishes (반찬) are …',
    choices: ['free, and you can usually get more', 'paid for one by one', 'only for the oldest person', 'only served at dinner'], correctChoiceId: 'a',
    explanation: '반찬 come free with your meal, and you can usually ask for more or refill them yourself.',
  }),
  q({
    id: 'ch9-q026', conceptId: 'culture.korean-meals', format: 'reading', difficulty: 2,
    prompt: 'You order at a restaurant kiosk. What do you do after choosing your food?',
    choices: ['Show your passport', 'Pay by card or phone, then wait for your number', 'Tell the cook your name', 'Wait for a server to write the order'], correctChoiceId: 'b',
    explanation: 'At a kiosk you choose the food and how many, pay by card or phone, and wait for your order number.',
  }),
  q({
    id: 'ch9-q027', conceptId: 'culture.korean-meals', format: 'reading', difficulty: 1,
    prompt: 'At a Korean meal, which food does each person have in their own bowl?',
    choices: ['Kimchi', 'Seasoned vegetables', 'Rice', 'All the side dishes'], correctChoiceId: 'c',
    explanation: 'Everyone has their own rice. The side dishes sit in the middle and are shared.',
  }),
  q({
    id: 'ch9-q028', conceptId: 'culture.korean-meals', format: 'reading', difficulty: 2,
    prompt: 'A restaurant has a corner marked 셀프 (self). What can you do there?',
    choices: ['Wash your own bowl', 'Cook your own rice', 'Take photos of yourself', 'Take more side dishes yourself'], correctChoiceId: 'd',
    explanation: 'At the 셀프 corner you refill side dishes yourself, usually for free.',
  }),
]
