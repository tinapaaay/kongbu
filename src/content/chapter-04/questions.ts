import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 4. All items are draft. */
const q = questionMaker('ch4')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter4Questions: Question[] = [
  // Everyday verbs
  q({
    id: 'ch4-q001', conceptId: 'vocabulary.everyday-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the verb described.',
    context: { kind: 'sentence', text: 'You stand in the kitchen with a pan and some vegetables and make dinner.' },
    choices: ['쇼핑하다', '요리하다', '운동하다', '전화하다'], correctChoiceId: 'b',
    explanation: '요리하다 (to cook) is making food. 쇼핑하다 is to shop, 운동하다 to exercise and 전화하다 to call.',
  }),
  q({
    id: 'ch4-q002', conceptId: 'vocabulary.everyday-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the verb described.',
    context: { kind: 'sentence', text: 'You run in the park, then lift weights at the gym.' },
    choices: ['운동하다', '일하다', '쉬다', '자다'], correctChoiceId: 'a',
    explanation: '운동하다 (to exercise) covers running and working out. 일하다 is to work, 쉬다 to take a break and 자다 to sleep.',
  }),
  q({
    id: 'ch4-q003', conceptId: 'vocabulary.everyday-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “to call”?',
    choices: ['공부하다', '쇼핑하다', '일하다', '전화하다'], correctChoiceId: 'd',
    explanation: '전화하다 means to call (on the phone). 전화 is a phone call, and 하다 makes it a verb.',
  }),
  q({
    id: 'ch4-q004', conceptId: 'vocabulary.everyday-verbs', format: 'vocabulary', difficulty: 2,
    prompt: 'Choose the verb described.',
    context: { kind: 'sentence', text: 'After two hours on the line, you sit down, drink some water and rest for ten minutes. You don’t fall asleep.' },
    choices: ['자다', '쉬다', '오다', '하다'], correctChoiceId: 'b',
    explanation: '쉬다 (to take a break) is resting while awake. 자다 is to sleep, which the situation rules out.',
  }),
  q({
    id: 'ch4-q005', conceptId: 'vocabulary.everyday-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “to go”?',
    choices: ['오다', '하다', '가다', '쉬다'], correctChoiceId: 'c',
    explanation: '가다 is to go (away from where you are). 오다 is the opposite, to come. Both go with a place + 에.',
  }),

  // Food and drink
  q({
    id: 'ch4-q006', conceptId: 'vocabulary.food-and-drink', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'A round fruit, red or green, that grows on a tree.' },
    choices: ['사과', '과자', '빵', '우유'], correctChoiceId: 'a',
    explanation: '사과 is an apple. 과자 (snack) sounds a little like it but means packaged snacks such as crackers and chips.',
  }),
  q({
    id: 'ch4-q007', conceptId: 'vocabulary.food-and-drink', format: 'vocabulary', difficulty: 1,
    prompt: 'Which of these do you drink?',
    choices: ['밥', '빵', '과자', '우유'], correctChoiceId: 'd',
    explanation: '우유 (milk) is a drink. 밥 (rice), 빵 (bread) and 과자 (snack) are things you eat.',
  }),
  q({
    id: 'ch4-q008', conceptId: 'vocabulary.food-and-drink', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “bread”?',
    choices: ['밥', '물', '빵', '과자'], correctChoiceId: 'c',
    explanation: '빵 is bread. 밥 is rice (and, more widely, a meal), 물 is water and 과자 is a snack.',
  }),
  q({
    id: 'ch4-q009', conceptId: 'vocabulary.food-and-drink', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'A hot, dark, bitter drink that many office workers have to wake up.' },
    choices: ['우유', '커피', '주스', '물'], correctChoiceId: 'b',
    explanation: '커피 is coffee. 우유 is milk, 주스 is juice and 물 is water.',
  }),

  // Watching, reading, now and today
  q({
    id: 'ch4-q010', conceptId: 'vocabulary.watching-reading', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'At a cinema, you watch a two-hour story on a big screen.' },
    choices: ['신문', '책', '텔레비전', '영화'], correctChoiceId: 'd',
    explanation: '영화 is a movie. At a cinema you watch a movie, not a television set; 신문 (newspaper) and 책 (book) are for reading.',
  }),
  q({
    id: 'ch4-q011', conceptId: 'vocabulary.watching-reading', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “today”?',
    choices: ['오늘', '지금', '여기', '어디'], correctChoiceId: 'a',
    explanation: '오늘 is today. 지금 is now, a much shorter moment; 여기 (here) and 어디 (where) are place words from Chapter 3.',
  }),
  q({
    id: 'ch4-q012', conceptId: 'vocabulary.watching-reading', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “to read”?',
    choices: ['보다', '마시다', '읽다', '먹다'], correctChoiceId: 'c',
    explanation: '읽다 is to read. 보다 is to watch, 마시다 to drink and 먹다 to eat.',
  }),

  // -아요/어요
  q({
    id: 'ch4-q013', conceptId: 'grammar.a-eoyo-polite', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the correct polite form of 가다.',
    context: { kind: 'sentence', text: '저는 지금 집에 (          ).' },
    choices: ['가아요', '가어요', '가요', '가다요'], correctChoiceId: 'c',
    explanation: 'The last vowel is ㅏ, so it takes 아요, and ㅏ + 아 merge into one ㅏ. 요 never goes straight onto the dictionary form.',
  }),
  q({
    id: 'ch4-q014', conceptId: 'grammar.a-eoyo-polite', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the correct polite form of 마시다.',
    context: { kind: 'sentence', text: '저는 지금 우유를 (          ).' },
    choices: ['마시요', '마셔요', '마사요', '마시다요'], correctChoiceId: 'b',
    explanation: 'The last vowel is ㅣ, so it takes 어요, and ㅣ + 어 merge into ㅕ. 마시요 leaves out the ending; 마사요 uses the wrong vowel.',
  }),
  q({
    id: 'ch4-q015', conceptId: 'grammar.a-eoyo-polite', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the correct polite form of 일하다.',
    context: { kind: 'sentence', text: '선생님은 오늘 (          ).' },
    choices: ['일해요', '일하요', '일하어요', '일아요'], correctChoiceId: 'a',
    explanation: 'Every 하다 verb changes 하다 to 해요. 일하요 and 일하어요 treat 하 like an ordinary syllable; 일아요 drops 하.',
  }),
  q({
    id: 'ch4-q016', conceptId: 'grammar.a-eoyo-polite', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 지금 쉬아요.', '저는 지금 쉬요.', '저는 지금 쉬다요.', '저는 지금 쉬어요.'], correctChoiceId: 'd',
    explanation: '쉬다 ends in ㅟ, which is not ㅏ or ㅗ, so it takes 어요 and the two vowels don’t merge. 쉬아요 uses the wrong ending, and the other two leave it out.',
  }),
  q({
    id: 'ch4-q017', conceptId: 'grammar.a-eoyo-polite', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the correct polite form of 보다.',
    context: { kind: 'sentence', text: '선생님도 지금 텔레비전을 (          )?' },
    choices: ['보요', '봐요', '보어요', '보다요'], correctChoiceId: 'b',
    explanation: 'The last vowel is ㅗ, so it takes 아요, and ㅗ + 아 merge into ㅘ. 보어요 uses the ending for other vowels.',
  }),
  q({
    id: 'ch4-q018', conceptId: 'grammar.a-eoyo-polite', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 지금 뭐 해요?\n나: 신문을 (          ).' },
    choices: ['읽어요', '읽아요', '읽요', '읽다요'], correctChoiceId: 'a',
    explanation: '읽다 ends in a consonant and its vowel is ㅣ, so add 어요 with nothing merging. 읽아요 uses the ending for ㅏ and ㅗ.',
  }),

  // 을/를
  q({
    id: 'ch4-q019', conceptId: 'grammar.eul-reul', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '저는 지금 과자(          ) 먹어요.' },
    choices: ['을', '이', '를', '에'], correctChoiceId: 'c',
    explanation: '과자 is what you eat, the object, and it ends in a vowel, so it takes 를. 이 marks a subject and 에 a place.',
  }),
  q({
    id: 'ch4-q020', conceptId: 'grammar.eul-reul', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the two blanks, in order.',
    context: { kind: 'sentence', text: '물(          ) 마셔요. / 커피(          ) 마셔요.' },
    choices: ['을 – 를', '를 – 을', '이 – 가', '을 – 을'], correctChoiceId: 'a',
    explanation: '물 ends in the consonant ㄹ, so it takes 을. 커피 ends in a vowel, so it takes 를. 이/가 would make them subjects.',
  }),
  q({
    id: 'ch4-q021', conceptId: 'grammar.eul-reul', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['주스을 마셔요.', '밥를 먹어요.', '영화에 봐요.', '신문을 읽어요.'], correctChoiceId: 'd',
    explanation: '신문 ends in a consonant, so 을 is right. 주스 needs 를, 밥 needs 을, and a movie is what you watch, not a place, so it takes 를, not 에.',
  }),
  q({
    id: 'ch4-q022', conceptId: 'grammar.eul-reul', format: 'grammar', difficulty: 2,
    prompt: 'Which sentence means the same as 저는 요리해요?',
    choices: ['저는 요리을 해요.', '저는 요리를 해요.', '저는 요리가 해요.', '저는 요리에 해요.'], correctChoiceId: 'b',
    explanation: 'An action noun + 하다 can split into noun + 을/를 + 해요. 요리 ends in a vowel, so it takes 를.',
  }),
  q({
    id: 'ch4-q023', conceptId: 'grammar.eul-reul', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 지금 뭐 해요?\n나: 저는 (          ).' },
    choices: ['주스을 마셔요', '주스가 마셔요', '주스를 마셔요', '주스에 마셔요'], correctChoiceId: 'c',
    explanation: 'Juice is what you drink, the object. 주스 ends in a vowel, so it takes 를.',
  }),
  q({
    id: 'ch4-q024', conceptId: 'grammar.eul-reul', format: 'sentence-completion', difficulty: 3,
    prompt: 'Choose what goes in the two blanks, in order.',
    context: { kind: 'sentence', text: '저(          ) 오늘 밥(          ) 먹어요.' },
    choices: ['는 – 을', '은 – 를', '는 – 를', '을 – 는'], correctChoiceId: 'a',
    explanation: '저 is the topic, and it ends in a vowel, so it takes 는. 밥 is what gets eaten, and it ends in a consonant, so it takes 을.',
  }),

  // Korea's floor-sitting culture
  q({
    id: 'ch4-q025', conceptId: 'culture.floor-sitting', format: 'reading', difficulty: 1,
    prompt: 'What is ondol (온돌)?',
    choices: ['A low table for eating on the floor', 'A thick mattress rolled out at night', 'A sliding door made of paper', 'Traditional heating that warms the floor'], correctChoiceId: 'd',
    explanation: 'Ondol heats the floor from below. Traditionally it used heat from a fire; today apartments run hot water through pipes under the floor.',
  }),
  q({
    id: 'ch4-q026', conceptId: 'culture.floor-sitting', format: 'reading', difficulty: 1,
    prompt: 'You visit a Korean coworker’s apartment. What do you usually do at the entrance?',
    choices: ['Keep your shoes on until you sit down', 'Take off your shoes', 'Put slippers on over your shoes', 'Leave your shoes outside the building'], correctChoiceId: 'b',
    explanation: 'Koreans sit, and sometimes sleep, on the floor, so shoes come off in the entrance area just inside the door.',
  }),
  q({
    id: 'ch4-q027', conceptId: 'culture.floor-sitting', format: 'reading', difficulty: 1,
    prompt: 'Where do people leave their shoes in a Korean home?',
    choices: ['In the entrance area by the door', 'Under the low table', 'On the warm bedroom floor', 'On the kitchen counter'], correctChoiceId: 'a',
    explanation: 'Shoes stay in the small, lower entrance area, because people sit and sometimes sleep on the floor.',
  }),
  q({
    id: 'ch4-q028', conceptId: 'culture.floor-sitting', format: 'reading', difficulty: 2,
    prompt: 'Why is the floor often the warmest place in a Korean home in winter?',
    choices: ['The carpet is very thick', 'The heating is under the floor', 'The sun shines on it all day', 'Warm air blows down from the ceiling'], correctChoiceId: 'b',
    explanation: 'Most apartments send hot water through pipes under the floor. This heating is called ondol.',
  }),
]
