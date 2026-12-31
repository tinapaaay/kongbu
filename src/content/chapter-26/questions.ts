import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch26')
const home = 'vocabulary.hanok-and-apartment'
const may = 'grammar.a-eo-do-doeda'
const food = 'vocabulary.food-traditions'
const but = 'grammar.neunde-contrast'
const table = 'culture.dining-etiquette'

/** Original draft practice; pending teacher review. */
export const chapter26Questions: Question[] = [
  make({
    id: 'ch26-q001', conceptId: home, format: 'vocabulary', difficulty: 1,
    prompt: '“마당”의 뜻을 고르십시오.',
    choices: ['yard', 'roof', 'perimeter wall', 'main gate'], correctChoiceId: 'a',
    explanation: '마당 is the open yard of a house, inside the wall (담).',
  }),
  make({
    id: 'ch26-q002', conceptId: home, format: 'vocabulary', difficulty: 1,
    prompt: '“둘러보다”의 뜻을 고르십시오.',
    choices: ['to feel stifled', 'to look around', 'to like (something)', 'to serve'], correctChoiceId: 'b',
    explanation: '둘러보다 is to look around a place, for example a house or a shop.',
  }),
  make({
    id: 'ch26-q003', conceptId: home, format: 'vocabulary', difficulty: 1,
    prompt: '“방바닥”의 뜻을 고르십시오.',
    choices: ['room door', 'roof', 'floor', 'living room'], correctChoiceId: 'c',
    explanation: '방 is a room and 바닥 is the floor or bottom. A room door is 방문.',
  }),
  make({
    id: 'ch26-q004', conceptId: home, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '바닥이 따뜻해서 겨울에도 방이 안 추워요. 이 집에는 (          )이 있어요.' },
    choices: ['담', '지붕', '대문', '온돌'], correctChoiceId: 'd',
    explanation: 'A warm floor (바닥) means the house has 온돌, Korean floor heating.',
  }),
  make({
    id: 'ch26-q005', conceptId: home, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 신발이 어때요?\n나: 가볍고 예뻐서 아주 (          ).' },
    choices: ['마음에 들어요', '답답해요', '둘러봐요', '대접해요'], correctChoiceId: 'a',
    explanation: 'Light and pretty are good points, so the speaker likes the shoes: 마음에 들어요.',
  }),
  make({
    id: 'ch26-q006', conceptId: home, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 집은 아파트입니다. 거실은 밝은데 방은 좀 어둡습니다. 베란다에는 꽃이 많습니다. 난방이 잘 돼서 겨울에도 따뜻합니다.' },
    choices: ['우리 집은 한옥입니다.', '겨울에도 집이 안 춥습니다.', '방이 모두 밝습니다.', '베란다에 빨래가 많습니다.'], correctChoiceId: 'b',
    explanation: '겨울에도 따뜻합니다 means the home is not cold even in winter. The heating (난방) works well.',
  }),
  make({
    id: 'ch26-q007', conceptId: may, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 볼펜이 없는데 이 볼펜을 좀 (          )?' },
    choices: ['쓰어도 돼요', '쓰아도 돼요', '써도 돼요', '쓰도 돼요'], correctChoiceId: 'c',
    explanation: 'ㅡ drops before 어: 쓰 + 어도 → 써도 돼요?',
  }),
  make({
    id: 'ch26-q008', conceptId: may, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '여기에서 전화를 (          )?' },
    choices: ['받어도 돼요', '받도 돼요', '받으도 돼요', '받아도 돼요'], correctChoiceId: 'd',
    explanation: 'The stem vowel in 받 is ㅏ, so add 아도: 받아도 돼요?',
  }),
  make({
    id: 'ch26-q009', conceptId: may, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 방은 좀 작은데 괜찮아요?\n나: 네, 저는 혼자 살아서 방이 (          ).' },
    choices: ['작아도 돼요', '작어도 돼요', '작도 돼요', '작으도 돼요'], correctChoiceId: 'a',
    explanation: 'With an adjective, -아도/어도 돼요 means “it is okay if…” The stem vowel in 작 is ㅏ, so add 아도.',
  }),
  make({
    id: 'ch26-q010', conceptId: may, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '쉬는 시간에 음악을 (          )?' },
    choices: ['듣어도 돼요', '들어도 돼요', '들도 돼요', '듣아도 돼요'], correctChoiceId: 'b',
    explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel: 들어도 돼요?',
  }),
  make({
    id: 'ch26-q011', conceptId: may, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 신문을 가져가도 돼요?\n나: (          )' },
    choices: ['네, 신문이 재미있어요.', '아니요, 가져가세요.', '네, 가져가세요.', '네, 가져가지 마세요.'], correctChoiceId: 'c',
    explanation: 'To give permission, say 네 and then a polite request: 가져가세요. 아니요 goes with 가져가지 마세요.',
  }),
  make({
    id: 'ch26-q012', conceptId: may, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['여기에서 수영하도 돼요?', '냉장고를 열도 돼요?', '이 옷을 입아도 돼요?', '이 컴퓨터를 사용해도 돼요?'], correctChoiceId: 'd',
    explanation: '사용해도 돼요 is right. The others should be 수영해도, 열어도, and 입어도.',
  }),
  make({
    id: 'ch26-q013', conceptId: food, format: 'vocabulary', difficulty: 1,
    prompt: '“젓가락”의 뜻을 고르십시오.',
    choices: ['chopsticks', 'spoon', 'side dish', 'fork'], correctChoiceId: 'a',
    explanation: '젓가락 is chopsticks. A spoon is 숟가락.',
  }),
  make({
    id: 'ch26-q014', conceptId: food, format: 'vocabulary', difficulty: 1,
    prompt: '“동지”의 뜻을 고르십시오.',
    choices: ['birthday', 'winter solstice', 'the hottest days of summer', 'full moon day in January'], correctChoiceId: 'b',
    explanation: '동지 is the day with the longest night of the year. People eat red bean porridge (팥죽).',
  }),
  make({
    id: 'ch26-q015', conceptId: food, format: 'vocabulary', difficulty: 1,
    prompt: '“대접하다”의 뜻을 고르십시오.',
    choices: ['to look around', 'to be special', 'to serve', 'to feel stifled'], correctChoiceId: 'c',
    explanation: '대접하다 is to serve or treat a guest, for example with a meal.',
  }),
  make({
    id: 'ch26-q016', conceptId: food, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '국을 먹고 싶은데 (          )이 없어요. 하나만 주세요.' },
    choices: ['김', '방문', '담', '숟가락'], correctChoiceId: 'd',
    explanation: 'You eat soup (국) with a spoon, 숟가락.',
  }),
  make({
    id: 'ch26-q017', conceptId: food, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 삼계탕 식당에 사람이 정말 많네요.\n나: 네, 오늘이 (          )이에요.' },
    choices: ['복날', '정월대보름', '생일', '시험 날'], correctChoiceId: 'a',
    explanation: 'Many people eat 삼계탕 on 복날, the hottest days of summer.',
  }),
  make({
    id: 'ch26-q018', conceptId: food, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          )에는 편지를 많이 썼는데 요즘은 이메일을 많이 써요.' },
    choices: ['내년', '예전', '다음 달', '다음 주'], correctChoiceId: 'b',
    explanation: '썼는데 is past, and it is compared with 요즘 (these days), so 예전, in the past, fits.',
  }),
  make({
    id: 'ch26-q019', conceptId: but, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '형은 손이 (          ) 저는 손이 작아요.' },
    choices: ['크는데', '크은데', '큰데', '커는데'], correctChoiceId: 'c',
    explanation: '크다 is an adjective and its stem ends in a vowel, so add ㄴ데: 큰데.',
  }),
  make({
    id: 'ch26-q020', conceptId: but, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 커피를 (          ) 동생은 안 마셔요.' },
    choices: ['마신데', '마시은데', '마셔는데', '마시는데'], correctChoiceId: 'd',
    explanation: '마시다 is an action verb, so add 는데 to the stem: 마시는데.',
  }),
  make({
    id: 'ch26-q021', conceptId: but, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 바지는 (          ) 저 바지는 짧아요.' },
    choices: ['긴데', '길은데', '길는데', '길데'], correctChoiceId: 'a',
    explanation: '길다 is an adjective. ㄹ drops before ㄴ데: 긴데.',
  }),
  make({
    id: 'ch26-q022', conceptId: but, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지난주에는 (          ) 이번 주에는 따뜻해요.' },
    choices: ['추웠은데', '추웠는데', '춥었는데', '추운는데'], correctChoiceId: 'b',
    explanation: 'After a past form, always use 는데: 추웠 + 는데.',
  }),
  make({
    id: 'ch26-q023', conceptId: but, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 동생도 축구를 좋아해요?\n나: (          )' },
    choices: ['네, 동생은 축구를 싫어해요.', '아니요, 동생도 좋아하는데 저도 좋아해요.', '아니요, 저는 좋아하는데 동생은 싫어해요.', '축구를 어디에서 해요?'], correctChoiceId: 'c',
    explanation: '아니요 needs a difference: I like it (저는 좋아하는데), but my younger sibling does not (동생은 싫어해요).',
  }),
  make({
    id: 'ch26-q024', conceptId: but, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['여름은 더은데 겨울은 추워요.', '저는 차가 있은데 친구는 없어요.', '언니는 요리를 잘한데 저는 못해요.', '이 방은 조용한데 저 방은 시끄러워요.'], correctChoiceId: 'd',
    explanation: '조용한데 is right. The others should be 더운데, 있는데, and 잘하는데 (잘하다 is a verb).',
  }),
  make({
    id: 'ch26-q025', conceptId: table, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 밥을 더 드세요.\n나: 아니요, 다 먹었어요. (          )' },
    choices: ['잘 먹었습니다.', '잘 먹겠습니다.', '어서 오세요.', '처음 뵙겠습니다.'], correctChoiceId: 'a',
    explanation: 'After a meal, say 잘 먹었습니다. 잘 먹겠습니다 is for before you eat.',
  }),
  make({
    id: 'ch26-q026', conceptId: table, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 과장님 집에서 저녁을 먹었습니다. 과장님이 먼저 숟가락을 드셨습니다. 그 후에 저도 밥을 먹었습니다. 저는 빨리 다 먹었지만 자리에서 기다렸습니다.' },
    choices: ['제가 먼저 밥을 먹었습니다.', '과장님이 먼저 식사를 시작하셨습니다.', '저는 밥을 먹고 바로 집에 갔습니다.', '우리는 식당에서 저녁을 먹었습니다.'], correctChoiceId: 'b',
    explanation: '과장님이 먼저 숟가락을 드셨습니다: the manager started first. The writer finished early but stayed in the seat.',
  }),
  make({
    id: 'ch26-q027', conceptId: 'culture.dining-etiquette', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저는 다 먹었어요. 먼저 일어나도 돼요?\n나: 할아버지께서 아직 드시고 계세요. (          )' },
    choices: ['조금만 더 기다리세요.', '지금 바로 나가세요.', '그릇을 들고 드세요.', '크게 노래하세요.'], correctChoiceId: 'a',
    explanation: 'If you finish first, stay in your seat until the oldest person is done.',
  }),
  make({
    id: 'ch26-q028', conceptId: 'culture.dining-etiquette', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한국에서는 보통 국을 (          )으로 먹어요.' },
    choices: ['젓가락', '숟가락', '손', '컵'], correctChoiceId: 'b',
    explanation: 'The spoon (숟가락) is for soup and rice. Chopsticks (젓가락) are for side dishes.',
  }),
]
