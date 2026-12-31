import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch54')
const words1 = 'vocabulary.safety-health-rules'
const grammar1 = 'grammar.dorok-hada'
const words2 = 'vocabulary.accident-prevention'
const grammar2 = 'grammar.gi-wihae'
const culture = 'culture.evacuation-signs'

/** Original draft practice; pending teacher review. */
export const chapter54Questions: Question[] = [
  make({
    id: 'ch54-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“소음”의 뜻을 고르십시오.',
    choices: ['chemical', 'oxygen', 'noise', 'rule'], correctChoiceId: 'c',
    explanation: '소음 is noise: loud, unpleasant sound.',
  }),
  make({
    id: 'ch54-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“수칙을 지키다”의 뜻을 고르십시오.',
    choices: ['to follow the rules', 'to break the rules', 'to wear earplugs', 'to shower after work'], correctChoiceId: 'a',
    explanation: '지키다 is to keep or follow, so it means to follow the rules.',
  }),
  make({
    id: 'ch54-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“밀폐공간”의 뜻을 고르십시오.',
    choices: ['noise', 'a restricted sign', 'chemical substances', 'confined spaces'], correctChoiceId: 'd',
    explanation: '밀폐 means closed with no air coming in, so 밀폐공간 is a confined space.',
  }),
  make({
    id: 'ch54-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '요리할 때 냄새가 많이 나면 (          )를 켜세요.' },
    choices: ['귀마개', '환기 장치', '석면', '보호구'], correctChoiceId: 'b',
    explanation: '환기 장치 brings in fresh air and takes the smell out.',
  }),
  make({
    id: 'ch54-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '옆집이 너무 시끄러워서 잘 때 (          )를 껴요.' },
    choices: ['귀마개', '안전모', '안전화', '환기 장치'], correctChoiceId: 'a',
    explanation: 'You wear earplugs when it’s too noisy: 귀마개를 끼다.',
  }),
  make({
    id: 'ch54-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 문으로 들어가도 돼요?\n나: 아니요, 저기는 (          )' },
    choices: ['누구나 쉬는 곳이에요.', '샤워하는 곳이에요. 들어가세요.', '아주 넓고 좋아요.', '출입 금지 장소예요.'], correctChoiceId: 'd',
    explanation: '아니요 shows that they can’t go in. 출입 금지 means no entry.',
  }),
  make({
    id: 'ch54-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 공장은 소리가 아주 큽니다. 그래서 모두 귀마개를 착용합니다. 화학물질도 있어서 작업장에서 음식을 먹을 수 없습니다. 점심은 옆 건물에 있는 식당에서 먹습니다.' },
    choices: ['공장은 조용합니다.', '작업장에서 점심을 먹습니다.', '식사는 다른 건물에서 합니다.', '귀마개는 한 사람만 낍니다.'], correctChoiceId: 'c',
    explanation: '점심은 옆 건물에 있는 식당에서 먹습니다: they eat in the building next door.',
  }),
  make({
    id: 'ch54-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '회의 시간에 늦지 (          ) 하세요.' },
    choices: ['않으러', '않도록', '않고', '안도록'], correctChoiceId: 'b',
    explanation: 'An instruction not to do something is -지 않도록 하세요.',
  }),
  make({
    id: 'ch54-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '매일 물을 많이 (          ) 하세요.' },
    choices: ['마시도록', '마셔도록', '마신도록', '마시는도록'], correctChoiceId: 'a',
    explanation: 'Add 도록 straight to the stem: 마시도록 하세요.',
  }),
  make({
    id: 'ch54-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '모르는 것은 선생님께 (          ) 하세요.' },
    choices: ['물도록', '물으도록', '물어도록', '묻도록'], correctChoiceId: 'd',
    explanation: 'ㄷ changes only before a vowel, so 묻 stays: 묻도록 하세요.',
  }),
  make({
    id: 'ch54-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일까지 서류를 준비해 주세요.\n나: (          )' },
    choices: ['네, 준비하도록 하세요.', '네, 내일 준비했어요.', '네, 준비하도록 하겠습니다.', '네, 서류가 예뻐요.'], correctChoiceId: 'c',
    explanation: 'To promise to do what you were asked, say -도록 하겠습니다.',
  }),
  make({
    id: 'ch54-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['문을 잠가도록 하세요.', '약을 꼭 먹도록 하세요.', '창문을 닫은도록 하세요.', '일찍 자는도록 하세요.'], correctChoiceId: 'b',
    explanation: '먹도록 하세요 is right. The others should be 잠그도록, 닫도록, and 자도록.',
  }),
  make({
    id: 'ch54-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“반드시”의 뜻을 고르십시오.',
    choices: ['slowly', 'sometimes', 'early', 'absolutely'], correctChoiceId: 'd',
    explanation: '반드시 means absolutely, without fail. It is like 꼭.',
  }),
  make({
    id: 'ch54-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“조작하다”의 뜻을 고르십시오.',
    choices: ['to operate', 'to fall', 'to reduce', 'to repair'], correctChoiceId: 'a',
    explanation: '조작하다 is to operate a machine.',
  }),
  make({
    id: 'ch54-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“사고를 막다”의 뜻을 고르십시오.',
    choices: ['to have an accident', 'to see an accident', 'to prevent accidents', 'to report an accident'], correctChoiceId: 'c',
    explanation: '막다 is to block or stop, so it means to prevent accidents.',
  }),
  make({
    id: 'ch54-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '자전거를 탈 때는 머리를 다치지 않게 (          )를 쓰세요.' },
    choices: ['안전화', '안전모', '안전대', '덮개'], correctChoiceId: 'b',
    explanation: '안전모 is a safety helmet. It protects your head.',
  }),
  make({
    id: 'ch54-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '전기 요금을 (          ) 쓰지 않는 불은 끄세요.' },
    choices: ['줄이려면', '조작하려면', '착용하려면', '설치하려면'], correctChoiceId: 'a',
    explanation: 'To make the bill smaller, turn off lights: 줄이다.',
  }),
  make({
    id: 'ch54-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 기계에서 이상한 소리가 나요. 열어 볼까요?\n나: 잠깐만요. (          )' },
    choices: ['손을 먼저 넣으세요.', '방호덮개를 빼고 켜세요.', '더 빨리 돌리세요.', '먼저 전원을 차단하세요.'], correctChoiceId: 'd',
    explanation: 'Always cut the power before you check or repair a machine.',
  }),
  make({
    id: 'ch54-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지난달에 우리 회사에서 작은 사고가 있었습니다. 직원 한 명이 사다리에서 떨어졌습니다. 다행히 안전모를 쓰고 있어서 크게 다치지 않았습니다. 그 후에 회사에서는 매주 안전 교육을 합니다.' },
    choices: ['직원이 크게 다쳤습니다.', '직원은 안전모를 안 썼습니다.', '안전 교육을 매주 합니다.', '사고는 지난주에 났습니다.'], correctChoiceId: 'c',
    explanation: '회사에서는 매주 안전 교육을 합니다: safety training every week.',
  }),
  make({
    id: 'ch54-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '시험에 (          ) 위해 열심히 공부해요.' },
    choices: ['합격해', '합격하기', '합격하는', '합격한'], correctChoiceId: 'b',
    explanation: 'Add 기 위해 to the stem: 합격하기 위해.',
  }),
  make({
    id: 'ch54-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 위해 담배를 끊었어요.' },
    choices: ['건강을', '건강이', '건강하', '건강에서'], correctChoiceId: 'a',
    explanation: 'With a noun, use 을/를 위해: 건강을 위해.',
  }),
  make({
    id: 'ch54-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한국 음식을 (          ) 위해 요리 학원에 다녀요.' },
    choices: ['만드기', '만들으기', '만든', '만들기'], correctChoiceId: 'd',
    explanation: 'Add 기 위해 straight to the stem. ㄹ stays: 만들기 위해.',
  }),
  make({
    id: 'ch54-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 매달 돈을 모으세요?\n나: (          )' },
    choices: ['돈이 많기 위해 있어요.', '은행은 아홉 시에 열어요.', '고향에 집을 짓기 위해 모아요.', '어제 돈을 썼기 위해요.'], correctChoiceId: 'c',
    explanation: 'The question asks for a purpose: 집을 짓기 위해, to build a house.',
  }),
  make({
    id: 'ch54-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['친구 위해 선물을 샀어요.', '잊지 않기 위해 메모해요.', '빨리 가는 위해 택시를 탔어요.', '살을 빼 위해 운동해요.'], correctChoiceId: 'b',
    explanation: '잊지 않기 위해 is right. The others should be 친구를 위해, 가기 위해, and 빼기 위해.',
  }),
  make({
    id: 'ch54-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 불이 났어요! 엘리베이터를 탈까요?\n나: (          )' },
    choices: ['네, 엘리베이터가 빨라요.', '네, 위로 올라가서 기다려요.', '아니요, 창문을 닫고 자요.', '아니요, 비상구로 나가야 해요.'], correctChoiceId: 'd',
    explanation: 'Never use an elevator in a fire. Go out through the emergency exit.',
  }),
  make({
    id: 'ch54-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '새로운 건물에 가면 먼저 비상구가 어디에 있는지 보세요. 비상구 표지는 초록색입니다. 비상구 앞에 물건을 두면 안 됩니다. 불이 났을 때 사람들이 빨리 나갈 수 없기 때문입니다.' },
    choices: ['비상구 앞에는 물건이 없어야 합니다.', '비상구 표지는 빨간색입니다.', '비상구는 불이 난 후에 찾습니다.', '비상구 앞에 물건을 정리해 둡니다.'], correctChoiceId: 'a',
    explanation: '비상구 앞에 물건을 두면 안 됩니다: keep the space in front of the exit clear.',
  }),
  make({
    id: 'ch54-q027', conceptId: 'culture.evacuation-signs', format: 'vocabulary', difficulty: 2,
    prompt: '‘당기세요’라고 쓰여 있는 문은 어떻게 엽니까?',
    choices: ['내 쪽으로 엽니다.', '앞으로 밉니다.', '옆으로 밉니다.', '위로 올립니다.'], correctChoiceId: 'a',
    explanation: '당기세요 means pull, so the door opens toward you. 미세요 means push.',
  }),
  make({
    id: 'ch54-q028', conceptId: 'culture.evacuation-signs', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘 회사에서 소방 훈련을 했습니다. 벨이 울려서 모두 계단으로 내려갔습니다. 젖은 수건으로 코와 입을 막고 몸을 낮췄습니다. 오 분 안에 모두 건물 밖으로 나왔습니다.' },
    choices: ['모두 엘리베이터를 탔습니다.', '모두 계단으로 나왔습니다.', '회사에 진짜 불이 났습니다.', '모두 건물 안에서 기다렸습니다.'], correctChoiceId: 'b',
    explanation: '계단으로 내려갔습니다: use the stairs, never the elevator. It was a drill (훈련), not a real fire.',
  }),
]
