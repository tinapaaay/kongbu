import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 9 (Ordering Food). Original scripts using only grammar taught through Chapter 9,
 * plus the fixed phrase 어서 오세요; none reuse the book's dialogues or its p.139 listening items. Read aloud by
 * the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch9')

export const chapter9Listening: ListeningItem[] = [
  l({
    id: 'ch9-l001', conceptId: 'vocabulary.korean-dishes',
    promptEn: 'Listen. What did the woman have for lunch?',
    script: [{ speaker: 'woman', ko: '저는 점심에 우동을 먹었어요.' }],
    scriptEn: 'I had udon for lunch.',
    choices: ['Udon', 'Ramen', 'Gimbap', 'Pork cutlet'], correctChoiceId: 'a',
    explanation: '우동 is udon.',
  }),
  l({
    id: 'ch9-l002', conceptId: 'grammar.juseyo-request',
    promptEn: 'Listen. What does the man order?',
    script: [{ speaker: 'man', ko: '된장찌개 두 그릇 주세요.' }],
    scriptEn: 'Two soybean paste stews, please.',
    choices: ['One soybean paste stew', 'Two soybean paste stews', 'Two kimchi stews', 'One kimchi stew'], correctChoiceId: 'b',
    explanation: '된장찌개 is soybean paste stew, and 두 그릇 is two dishes.',
  }),
  l({
    id: 'ch9-l003', conceptId: 'vocabulary.native-numbers',
    promptEn: 'Listen. How many bottles of juice does the man want?',
    script: [{ speaker: 'man', ko: '주스 세 병하고 과자 두 개 주세요.' }],
    scriptEn: 'Three bottles of juice and two snacks, please.',
    choices: ['One', 'Two', 'Three', 'Four'], correctChoiceId: 'c',
    explanation: '세 병 is three bottles. 두 개 is the number of snacks.',
  }),
  l({
    id: 'ch9-l004', conceptId: 'vocabulary.food-likes',
    promptEn: 'Listen. What does the woman like?',
    script: [{ speaker: 'woman', ko: '저는 라면을 싫어해요. 김밥을 좋아해요.' }],
    scriptEn: 'I dislike ramen. I like gimbap.',
    choices: ['Ramen', 'Pizza', 'Udon', 'Gimbap'], correctChoiceId: 'd',
    explanation: '싫어해요 is dislike and 좋아해요 is like, so she likes 김밥.',
  }),
  l({
    id: 'ch9-l005', conceptId: 'grammar.hago-and-with',
    promptEn: 'Listen. Who did the woman eat with?',
    script: [
      { speaker: 'man', ko: '주말에 뭐 했어요?' },
      { speaker: 'woman', ko: '언니하고 시장에서 불고기를 먹었어요.' },
    ],
    scriptEn: 'What did you do at the weekend? — I ate bulgogi at the market with my older sister.',
    choices: ['Her mother', 'Her older sister', 'A friend', 'Her younger brother'], correctChoiceId: 'b',
    explanation: '언니하고 means with her older sister (a woman’s word for older sister).',
  }),
  l({
    id: 'ch9-l006', conceptId: 'vocabulary.counters',
    promptEn: 'Listen. How many Korean people are at the company?',
    script: [{ speaker: 'man', ko: '회사에 한국 사람이 다섯 명 있어요.' }],
    scriptEn: 'There are five Korean people at the company.',
    choices: ['Five', 'Four', 'Six', 'Seven'], correctChoiceId: 'a',
    explanation: '다섯 명 is five people.',
  }),
  l({
    id: 'ch9-l007', conceptId: 'grammar.juseyo-request',
    promptEn: 'Listen. What does the man ask for?',
    script: [
      { speaker: 'woman', ko: '어서 오세요.' },
      { speaker: 'man', ko: '여기 물하고 휴지 좀 주세요.' },
    ],
    scriptEn: 'Welcome. — Some water and tissues here, please.',
    choices: ['A menu and water', 'Water only', 'Tissues only', 'Water and tissues'], correctChoiceId: 'd',
    explanation: '물하고 휴지 is water and tissues, and 좀 주세요 asks for them politely.',
  }),
  l({
    id: 'ch9-l008', conceptId: 'vocabulary.food-likes',
    promptEn: 'Listen. Which dish does the man say is delicious here?',
    script: [{ speaker: 'man', ko: '이 식당 탕수육은 맛없어요. 자장면은 정말 맛있어요.' }],
    scriptEn: 'The sweet and sour pork at this restaurant isn’t good. The black-bean-sauce noodles are really delicious.',
    choices: ['The sweet and sour pork', 'The pork cutlet', 'The black-bean-sauce noodles', 'The bulgogi'], correctChoiceId: 'c',
    explanation: '탕수육 is 맛없어요 (not delicious), but 자장면 is 정말 맛있어요.',
  }),
]
