import type { Question } from '../schemas'
import { PROMPTS, questionMaker } from '../questionBuilder'
const make = questionMaker('ch19')

/** Original draft content; pending Korean teacher review. */
export const chapter19Questions: Question[] = [
make({
  id: 'ch19-q001',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to be nutty”의 뜻을 고르십시오.',
  choices: [
    '고소하다',
    '맵다',
    '시다',
    '싱겁다'
  ],
  correctChoiceId: 'a',
  explanation: '고소하다 describes a nutty taste. The others mean spicy, sour, and bland.'
}),
make({
  id: 'ch19-q002',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '빈칸에 들어갈 말을 고르십시오.',
  choices: [
    '싱거워요',
    '달아요',
    '매워요',
    '써요'
  ],
  correctChoiceId: 'b',
  explanation: 'Adding a lot of sugar makes the drink sweet: 달아요.',
  context: {
    kind: 'sentence',
    text: '설탕을 많이 넣었어요. 음료가 너무 (          ).'
  }
}),
make({
  id: 'ch19-q003',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to be bitter”의 뜻을 고르십시오.',
  choices: [
    '달다',
    '고소하다',
    '쓰다',
    '짜다'
  ],
  correctChoiceId: 'c',
  explanation: '쓰다 means bitter when describing taste. Its other meanings depend on context.'
}),
make({
  id: 'ch19-q004',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '빈칸에 들어갈 말을 고르십시오.',
  choices: [
    '싱거워요',
    '달아요',
    '셔요',
    '짜요'
  ],
  correctChoiceId: 'd',
  explanation: 'Too much salt makes the soup salty: 짜요.',
  context: {
    kind: 'sentence',
    text: '소금을 너무 많이 넣었어요. 국이 (          ).'
  }
}),
make({
  id: 'ch19-q005',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to be bland”의 뜻을 고르십시오.',
  choices: [
    '싱겁다',
    '시다',
    '맵다',
    '맛이 좋다'
  ],
  correctChoiceId: 'a',
  explanation: '싱겁다 describes food that tastes bland or insufficiently seasoned.'
}),
make({
  id: 'ch19-q006',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.food-tastes',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“요리 교실”은 무엇입니까?',
  choices: [
    'post office',
    'cooking class',
    'sports club',
    'train station'
  ],
  correctChoiceId: 'b',
  explanation: '요리 교실 is a cooking class, where people learn to cook.'
}),
make({
  id: 'ch19-q007',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“후추”의 뜻을 고르십시오.',
  choices: [
    'garlic',
    'carrot',
    'pepper',
    'sugar'
  ],
  correctChoiceId: 'c',
  explanation: '후추 is pepper, a seasoning. 마늘 is garlic and 당근 is carrot.'
}),
make({
  id: 'ch19-q008',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to steam”에 알맞은 말을 고르십시오.',
  choices: [
    '굽다',
    '볶다',
    '깎다',
    '찌다'
  ],
  correctChoiceId: 'd',
  explanation: '찌다 means to steam. The others mean grill, stir fry, and peel.'
}),
make({
  id: 'ch19-q009',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“돼지고기”의 뜻을 고르십시오.',
  choices: [
    'pork',
    'beef',
    'chicken',
    'fish'
  ],
  correctChoiceId: 'a',
  explanation: '돼지고기 is pork. 소고기 is beef and 닭고기 is chicken.'
}),
make({
  id: 'ch19-q010',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to deep fry”에 알맞은 말을 고르십시오.',
  choices: [
    '데우다',
    '튀기다',
    '썰다',
    '삶다'
  ],
  correctChoiceId: 'b',
  explanation: '튀기다 means deep frying. 데우다 is to reheat, 썰다 to slice and 삶다 to boil in water.'
}),
make({
  id: 'ch19-q011',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“간장”의 뜻을 고르십시오.',
  choices: [
    'rice cake',
    'onion',
    'soy sauce',
    'salt'
  ],
  correctChoiceId: 'c',
  explanation: '간장 is soy sauce. 소금 is salt, 떡 is rice cake, and 양파 is onion.'
}),
make({
  id: 'ch19-q012',
  reviewStatus: 'draft',
  conceptId: 'vocabulary.cooking-methods',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“to boil (in broth)”에 알맞은 말을 고르십시오.',
  choices: [
    '삶다',
    '볶다',
    '굽다',
    '끓이다'
  ],
  correctChoiceId: 'd',
  explanation: '끓이다 is to boil soup or stew, or to bring water to a boil. 삶다 is to cook food in boiling water, such as eggs or potatoes.'
}),
make({
  id: 'ch19-q013',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '입어',
    '입아',
    '이벼',
    '입었어'
  ],
  correctChoiceId: 'a',
  explanation: '입다 takes 어 before 보다; this asks someone to try wearing the jacket.',
  context: {
    kind: 'sentence',
    text: '이 재킷을 한번 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q014',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '연습했어',
    '연습해',
    '연습하',
    '연습허'
  ],
  correctChoiceId: 'b',
  explanation: '하다 changes to 해 before 보다.',
  context: {
    kind: 'sentence',
    text: '새 노래를 집에서 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q015',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '쓰아',
    '썼어',
    '써',
    '쓰어'
  ],
  correctChoiceId: 'c',
  explanation: '쓰다 loses ㅡ before 어: 쓰 + 어 becomes 써.',
  context: {
    kind: 'sentence',
    text: '이 모자를 한번 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q016',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '굽어',
    '굽아',
    '구웠어',
    '구워'
  ],
  correctChoiceId: 'd',
  explanation: '굽다 is ㅂ-irregular: use 구워 before 보다.',
  context: {
    kind: 'sentence',
    text: '오늘은 버섯을 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q017',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '찾아',
    '찾어',
    '찾으어',
    '찾았어'
  ],
  correctChoiceId: 'a',
  explanation: '찾다 takes 아; 보다 expresses trying the action.',
  context: {
    kind: 'sentence',
    text: '다른 방법을 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q018',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eo-boda-try',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '썰었어',
    '썰어',
    '썰아',
    '써러'
  ],
  correctChoiceId: 'b',
  explanation: '썰다 takes 어 and keeps ㄹ before the vowel ending.',
  context: {
    kind: 'sentence',
    text: '오늘은 양파를 작게 (          ) 보세요.'
  }
}),
make({
  id: 'ch19-q019',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '씨서서',
    '씻었어서',
    '씻어서',
    '씻아서'
  ],
  correctChoiceId: 'c',
  explanation: 'Use 씻어 plus 서 to link washing the carrot to putting it away.',
  context: {
    kind: 'sentence',
    text: '당근을 깨끗이 (          ) 냉장고에 넣어요.'
  }
}),
make({
  id: 'ch19-q020',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '사어서',
    '샀어서',
    '사으서',
    '사서'
  ],
  correctChoiceId: 'd',
  explanation: '사다 contracts with 아서 to 사서. Past tense is on 넣었어요.',
  context: {
    kind: 'sentence',
    text: '친구에게 줄 빵을 (          ) 봉투에 넣었어요.'
  }
}),
make({
  id: 'ch19-q021',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '썰어서',
    '썰아서',
    '써러서',
    '썰었어서'
  ],
  correctChoiceId: 'a',
  explanation: '썰다 takes 어서 and keeps ㄹ. The sliced onion goes into the bowl.',
  context: {
    kind: 'sentence',
    text: '양파를 작게 (          ) 그릇에 담아요.'
  }
}),
make({
  id: 'ch19-q022',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '구웠어서',
    '구워서',
    '굽어서',
    '굽아서'
  ],
  correctChoiceId: 'b',
  explanation: '굽다 changes to 구워 before 서; the final predicate carries past tense.',
  context: {
    kind: 'sentence',
    text: '감자를 (          ) 접시에 놓았어요.'
  }
}),
make({
  id: 'ch19-q023',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '준비허서',
    '준비했어서',
    '준비해서',
    '준비하서'
  ],
  correctChoiceId: 'c',
  explanation: '하다 becomes 해서; preparing the lunch leads to giving it to a coworker.',
  context: {
    kind: 'sentence',
    text: '도시락을 (          ) 동료에게 줬어요.'
  }
}),
make({
  id: 'ch19-q024',
  reviewStatus: 'draft',
  conceptId: 'grammar.a-eoseo-sequence',
  format: 'grammar',
  difficulty: 2,
  prompt: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  choices: [
    '볶어서',
    '보까서',
    '볶았어서',
    '볶아서'
  ],
  correctChoiceId: 'd',
  explanation: '볶다 takes 아서 because its stem vowel is ㅗ. Past tense stays on the last predicate.',
  context: {
    kind: 'sentence',
    text: '돼지고기를 (          ) 가족하고 나눠 먹었어요.'
  }
}),
make({
  id: 'ch19-q025',
  reviewStatus: 'draft',
  conceptId: 'culture.special-occasion-food',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '생일에 흔히 먹는 음식은 무엇입니까?',
  choices: [
    '미역국',
    '떡국',
    '피자',
    '김밥'
  ],
  correctChoiceId: 'a',
  explanation: 'The lesson links seaweed soup, 미역국, with birthdays and gratitude to one’s mother.'
}),
make({
  id: 'ch19-q026',
  reviewStatus: 'draft',
  conceptId: 'culture.special-occasion-food',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '설날 아침에 가족과 함께 먹는 전통 음식은 무엇입니까?',
  choices: [
    '스파게티',
    '떡국',
    '삼계탕',
    '햄버거'
  ],
  correctChoiceId: 'b',
  explanation: '떡국 is traditionally shared at Lunar New Year; 삼계탕 is associated with summer 복날.'
}),
  make({
    id: 'ch19-q027', conceptId: 'culture.special-occasion-food', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한국 사람들은 여름 복날에 (          )을 많이 먹어요. 닭고기 음식이에요.' },
    choices: ['미역국', '떡국', '삼계탕', '김밥'], correctChoiceId: 'c',
    explanation: '삼계탕 is chicken soup eaten on 복날, the hottest days of summer. 떡국 is for Lunar New Year.',
  }),
  make({
    id: 'ch19-q028', conceptId: 'culture.special-occasion-food', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘은 제 생일이에요. 아침에 룸메이트가 미역국을 끓여 줬어요. 소고기도 넣어서 맛있었어요. 정말 고마웠어요.' },
    choices: ['제가 미역국을 끓였어요.', '오늘은 룸메이트 생일이에요.', '미역국에 고기가 없었어요.', '룸메이트가 미역국을 만들었어요.'], correctChoiceId: 'd',
    explanation: '룸메이트가 미역국을 끓여 줬어요: the roommate made birthday soup for the writer, with beef in it.',
  }),
]
