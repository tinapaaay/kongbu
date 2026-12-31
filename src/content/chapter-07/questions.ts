import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 7. All items are draft. */
const q = questionMaker('ch7')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter7Questions: Question[] = [
  // Seasons
  q({
    id: 'ch7-q001', conceptId: 'vocabulary.seasons', format: 'vocabulary', difficulty: 1,
    prompt: 'Which season comes after 여름 (summer)?',
    choices: ['봄', '겨울', '가을', '계절'], correctChoiceId: 'c',
    explanation: 'The order is 봄, 여름, 가을, 겨울, so 가을 (fall) follows summer. 계절 is the word for “seasons” itself.',
  }),
  q({
    id: 'ch7-q002', conceptId: 'vocabulary.seasons', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means winter?',
    choices: ['겨울', '여름', '가을', '봄'], correctChoiceId: 'a',
    explanation: '겨울 is winter. 여름 is summer, 가을 fall and 봄 spring.',
  }),
  q({
    id: 'ch7-q003', conceptId: 'vocabulary.seasons', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 지금 (          ) 계절이에요?\n나: 봄이에요.' },
    choices: ['몇', '무슨', '어디', '언제'], correctChoiceId: 'b',
    explanation: '무슨 asks which kind of thing: 무슨 계절 (which season). 몇 asks for a number, and 어디 and 언제 ask where and when.',
  }),

  // How a season feels
  q({
    id: 'ch7-q004', conceptId: 'vocabulary.season-temperatures', format: 'vocabulary', difficulty: 1,
    prompt: 'Spring in Korea is mild, not hot and not cold. How is the weather?',
    choices: ['추워요', '더워요', '따뜻해요', '차가워요'], correctChoiceId: 'c',
    explanation: '따뜻하다 is to be warm. 차갑다 is cold for objects, like water, not for the weather.',
  }),
  q({
    id: 'ch7-q005', conceptId: 'vocabulary.season-temperatures', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “to be cool”?',
    choices: ['춥다', '따뜻하다', '덥다', '시원하다'], correctChoiceId: 'd',
    explanation: '시원하다 is to be cool, like a fall breeze. 춥다 is cold, 따뜻하다 warm and 덥다 hot.',
  }),
  q({
    id: 'ch7-q006', conceptId: 'vocabulary.season-temperatures', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '겨울에는 날씨가 (          ).' },
    choices: ['추워요', '시원해요', '뜨거워요', '따뜻해요'], correctChoiceId: 'a',
    explanation: 'Winter weather is cold: 추워요. 뜨겁다 is hot for objects, not for the weather.',
  }),

  // Describing things
  q({
    id: 'ch7-q007', conceptId: 'vocabulary.describing-words', format: 'vocabulary', difficulty: 2,
    prompt: 'Your coffee was just made and you can’t drink it yet. Which word fits?',
    choices: ['차가워요', '쉬워요', '뜨거워요', '더워요'], correctChoiceId: 'c',
    explanation: '뜨겁다 is hot for things you touch or drink. 덥다 is hot weather, and 차갑다 is cold for objects.',
  }),
  q({
    id: 'ch7-q008', conceptId: 'vocabulary.describing-words', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 이 책은 어때요?\n나: (          ). 저는 매일 읽어요.' },
    choices: ['쉬워요', '차가워요', '시원해요', '흐려요'], correctChoiceId: 'a',
    explanation: 'A book can be easy: 쉬워요. 차가워요, 시원해요 and 흐려요 describe temperature or the sky.',
  }),

  // Weather
  q({
    id: 'ch7-q009', conceptId: 'vocabulary.weather', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one means “to rain”?',
    choices: ['눈이 오다', '비가 오다', '바람이 불다', '비가 그치다'], correctChoiceId: 'b',
    explanation: '비 is rain, and rain “comes”: 비가 오다. 비가 그치다 is the opposite, to stop raining.',
  }),
  q({
    id: 'ch7-q010', conceptId: 'vocabulary.weather', format: 'vocabulary', difficulty: 1,
    prompt: 'The sky is grey and you can’t see the sun. Which word fits?',
    choices: ['맑다', '따뜻하다', '그치다', '흐리다'], correctChoiceId: 'd',
    explanation: '흐리다 is to be cloudy. 맑다 is the opposite, a clear sky.',
  }),
  q({
    id: 'ch7-q011', conceptId: 'vocabulary.weather', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '눈이 (          ). 지금은 날씨가 맑아요.' },
    choices: ['그쳤어요', '와요', '불어요', '흐려요'], correctChoiceId: 'a',
    explanation: 'The sky is clear now, so the snow has stopped: 눈이 그쳤어요. 불다 goes with 바람 (wind), not 눈.',
  }),
  q({
    id: 'ch7-q012', conceptId: 'vocabulary.weather', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 날씨가 어때요?\n나: 바람이 많이 (          ).' },
    choices: ['와요', '그쳐요', '맑아요', '불어요'], correctChoiceId: 'd',
    explanation: 'Wind “blows” in Korean: 바람이 불어요. Rain and snow 와요 (come).',
  }),

  // How much
  q({
    id: 'ch7-q013', conceptId: 'vocabulary.degree-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “really, truly”?',
    choices: ['별로', '조금', '많이', '정말'], correctChoiceId: 'd',
    explanation: '정말 means really: 정말 추워요 (it’s really cold). 별로 is not really, 조금 a little and 많이 much.',
  }),
  q({
    id: 'ch7-q014', conceptId: 'vocabulary.degree-words', format: 'dialogue-completion', difficulty: 2,
    prompt: 'Choose the word that means “not really.”',
    context: { kind: 'dialogue', text: '가: 오늘 많이 추워요?\n나: 아니요, (          ) 안 추워요.' },
    choices: ['정말', '많이', '별로', '너무'], correctChoiceId: 'c',
    explanation: '별로 goes with 안 to mean not really: 별로 안 추워요 (it isn’t really cold).',
  }),

  // 'ㅂ' irregular
  q({
    id: 'ch7-q015', conceptId: 'grammar.b-irregular', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the polite form of 덥다.',
    context: { kind: 'sentence', text: '여름에는 날씨가 (          ).' },
    choices: ['덥어요', '더워요', '더와요', '덥아요'], correctChoiceId: 'b',
    explanation: 'Before 어요, ㅂ becomes 우, and 우 + 어요 joins into 워요: 더워요.',
  }),
  q({
    id: 'ch7-q016', conceptId: 'grammar.b-irregular', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['우유가 차가워요.', '우유가 차갑어요.', '우유가 차가와요.', '우유가 차가요.'], correctChoiceId: 'a',
    explanation: '차갑다 is a ㅂ word: 차갑 → 차가우 → 차가워요. The ㅂ can’t stay before 어요, and it never becomes 와 here.',
  }),
  q({
    id: 'ch7-q017', conceptId: 'grammar.b-irregular', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the past form of 춥다.',
    context: { kind: 'sentence', text: '어제는 정말 (          ).' },
    choices: ['춥었어요', '추워요', '추왔어요', '추웠어요'], correctChoiceId: 'd',
    explanation: 'The past also starts with a vowel (었), so ㅂ changes: 추우 + 었어요 → 추웠어요. 추워요 is present, which doesn’t fit 어제.',
  }),
  q({
    id: 'ch7-q018', conceptId: 'grammar.b-irregular', format: 'grammar', difficulty: 3,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 매일 이 옷을 이워요.', '저는 매일 이 옷을 입워요.', '저는 매일 이 옷을 이와요.', '저는 매일 이 옷을 입어요.'], correctChoiceId: 'd',
    explanation: '입다 (to wear) ends in ㅂ but is regular, so it keeps ㅂ: 입어요.',
  }),
  q({
    id: 'ch7-q019', conceptId: 'grammar.b-irregular', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the formal form of 춥다.',
    context: { kind: 'sentence', text: '오늘은 날씨가 (          ).' },
    choices: ['추웁니다', '춥습니다', '추워습니다', '춥니다'], correctChoiceId: 'b',
    explanation: '습니다 starts with a consonant, so the ㅂ stays and the stem takes 습니다: 춥습니다.',
  }),
  q({
    id: 'ch7-q020', conceptId: 'grammar.b-irregular', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 이 일이 어려워요?\n나: 아니요, (          ). 쉬워요.' },
    choices: ['안 어려워요', '어려워요', '안 어렵어요', '어렵 안 해요'], correctChoiceId: 'a',
    explanation: '안 goes before the word, and 어렵다 still changes ㅂ to 워: 안 어려워요.',
  }),

  // 안
  q({
    id: 'ch7-q021', conceptId: 'grammar.an-negation', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '오늘은 비가 (          ). 날씨가 맑아요.' },
    choices: ['와요', '안 와요', '와요 안', '안 오아요'], correctChoiceId: 'b',
    explanation: 'The sky is clear, so it isn’t raining: 안 goes right before the verb, 안 와요. 오 + 아요 still joins into 와요.',
  }),
  q({
    id: 'ch7-q022', conceptId: 'grammar.an-negation', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 주말에 안 청소해요.', '저는 주말에 청소 안 해요.', '저는 주말에 청소해요 안.', '저는 주말에 청소 안 하요.'], correctChoiceId: 'b',
    explanation: 'With a noun + 하다 verb, 안 goes between the noun and 하다: 청소 안 해요. 하다 still becomes 해요.',
  }),
  q({
    id: 'ch7-q023', conceptId: 'grammar.an-negation', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 어제 운동했어요?\n나: 아니요, (          ). 집에서 쉬었어요.' },
    choices: ['운동 안 해요', '운동했어요', '운동 안 했어요', '운동하 안 했어요'], correctChoiceId: 'c',
    explanation: '어제 needs the past, and 안 goes between 운동 and 하다: 운동 안 했어요.',
  }),
  q({
    id: 'ch7-q024', conceptId: 'grammar.an-negation', format: 'grammar', difficulty: 3,
    prompt: 'Which sentence says “I don’t like summer”?',
    choices: ['저는 여름을 좋아 안 해요.', '저는 여름을 안 좋아해요.', '저는 여름을 좋아해요 안.', '저는 여름을 안 좋아요.'], correctChoiceId: 'b',
    explanation: '좋아하다 (to like) isn’t a noun + 하다 verb, so 안 goes in front: 안 좋아해요. 안 좋아요 means “isn’t good” and can’t take 을.',
  }),

  // Weather through Korea's year
  q({
    id: 'ch7-q025', conceptId: 'culture.korean-seasons', format: 'reading', difficulty: 1,
    prompt: 'What is 장마 in Korea?',
    choices: ['The summer rainy season', 'A winter snow festival', 'Fall leaf viewing', 'Spring fine dust'], correctChoiceId: 'a',
    explanation: '장마 is the rainy season at the start of summer, usually from late June into July.',
  }),
  q({
    id: 'ch7-q026', conceptId: 'culture.korean-seasons', format: 'reading', difficulty: 2,
    prompt: 'What does the saying 삼한사온 describe?',
    choices: ['Three months of rain in summer', 'Four clear seasons in a year', 'About three cold days, then four milder days, in winter', 'Four hot days, then three cool days, in fall'], correctChoiceId: 'c',
    explanation: '삼 is three and 사 is four: 한 (cold) and 온 (warm). It describes winter weeks with about three cold days and four milder ones.',
  }),
  q({
    id: 'ch7-q027', conceptId: 'vocabulary.describing-words', format: 'vocabulary', difficulty: 1,
    prompt: 'You can’t answer any question on the test. How is the test?',
    choices: ['쉬워요', '차가워요', '어려워요', '뜨거워요'], correctChoiceId: 'c',
    explanation: '어렵다 is difficult: 어려워요. 쉬워요 is the opposite, easy.',
  }),
  q({
    id: 'ch7-q028', conceptId: 'vocabulary.describing-words', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '아이스크림은 (          ).' },
    choices: ['뜨거워요', '어려워요', '쉬워요', '차가워요'], correctChoiceId: 'd',
    explanation: 'Ice cream is cold to touch, so use 차갑다: 차가워요.',
  }),
  q({
    id: 'ch7-q029', conceptId: 'vocabulary.degree-words', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '오늘은 비가 (          ) 와요.' },
    choices: ['많이', '별로', '언제', '어디'], correctChoiceId: 'a',
    explanation: '많이 means a lot: 비가 많이 와요 (it rains a lot). 별로 needs a negative such as 안.',
  }),
  q({
    id: 'ch7-q030', conceptId: 'vocabulary.degree-words', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 영어가 어려워요?\n나: 아니요, 별로 (          ).' },
    choices: ['어려워요', '안 어려워요', '많이 어려워요', '너무 어려워요'], correctChoiceId: 'b',
    explanation: '별로 goes with a negative: 별로 안 어려워요 (it isn’t really difficult).',
  }),
  q({
    id: 'ch7-q031', conceptId: 'culture.korean-seasons', format: 'reading', difficulty: 1,
    prompt: 'When do cherry blossoms usually fill Korea’s parks?',
    choices: ['In August', 'In October', 'In April', 'In January'], correctChoiceId: 'c',
    explanation: 'Cherry blossoms come in spring, around April. Fall has colorful leaves instead.',
  }),
  q({
    id: 'ch7-q032', conceptId: 'culture.korean-seasons', format: 'reading', difficulty: 2,
    prompt: 'The news says 미세먼지 is high today. What do many people do?',
    choices: ['Take an umbrella', 'Put on thick gloves', 'Take off their shoes', 'Wear a mask outside'], correctChoiceId: 'd',
    explanation: '미세먼지 is fine dust in the air, most common in spring. A mask helps when the level is high.',
  }),
]
