import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch48')
const words1 = 'vocabulary.ship-painting'
const grammar1 = 'grammar.a-eojida'
const words2 = 'vocabulary.scaffolding'
const grammar2 = 'grammar.deokbune'
const culture = 'culture.shipbuilding'

/** Original draft practice; pending teacher review. */
export const chapter48Questions: Question[] = [
  make({
    id: 'ch48-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“녹”의 뜻을 고르십시오.',
    choices: ['deck', 'rust', 'paint', 'area'], correctChoiceId: 'b',
    explanation: '녹 is rust: the brown layer on old metal.',
  }),
  make({
    id: 'ch48-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“매끄럽다”의 뜻을 고르십시오.',
    choices: ['to be smooth', 'to be cracked', 'to be wet', 'to be thick'], correctChoiceId: 'a',
    explanation: '매끄럽다 is to be smooth, with nothing rough on it.',
  }),
  make({
    id: 'ch48-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“마무리하다”의 뜻을 고르십시오.',
    choices: ['to begin', 'to spray', 'to rest', 'to finish'], correctChoiceId: 'd',
    explanation: '마무리하다 is to do the last part of a job and finish it.',
  }),
  make({
    id: 'ch48-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '샤워한 후에 수건으로 (          )를 닦으세요.' },
    choices: ['부식', '갑판', '물기', '면적'], correctChoiceId: 'c',
    explanation: 'You wipe off the water that is left: 물기.',
  }),
  make({
    id: 'ch48-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '빵에 잼을 (          ) 바르세요. 한쪽만 바르면 맛이 없어요.' },
    choices: ['골고루', '임시로', '갑자기', '반대로'], correctChoiceId: 'a',
    explanation: 'Spread the jam over the whole piece: 골고루, “evenly”.',
  }),
  make({
    id: 'ch48-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 휴대폰을 떨어뜨렸어요.\n나: 괜찮아요?\n가: 화면에 (          ). 바꿔야겠어요.' },
    choices: ['물기가 없어요', '색이 예뻐요', '녹이 슬었어요', '금이 갔어요'], correctChoiceId: 'd',
    explanation: 'A dropped phone often gets a cracked screen: 금이 가다.',
  }),
  make({
    id: 'ch48-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 문은 바다 근처에 있어서 녹이 빨리 생깁니다. 그래서 일 년에 한 번 페인트를 칠합니다. 먼저 녹을 제거하고 물기를 닦습니다. 완전히 마른 후에 페인트를 골고루 칠합니다.' },
    choices: ['문은 산에 있습니다.', '한 달에 한 번 칠합니다.', '녹을 제거한 후에 칠합니다.', '젖은 문에 바로 칠합니다.'], correctChoiceId: 'c',
    explanation: '먼저 녹을 제거하고: remove the rust first, then paint.',
  }),
  make({
    id: 'ch48-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '봄이 되어서 날씨가 (          ).' },
    choices: ['따뜻하졌어요', '따뜻해졌어요', '따뜻해었어요', '따뜻아졌어요'], correctChoiceId: 'b',
    explanation: '하다 becomes 해지다: 따뜻해졌어요.',
  }),
  make({
    id: 'ch48-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아이의 키가 많이 (          ).' },
    choices: ['크어졌어요', '크졌어요', '카졌어요', '커졌어요'], correctChoiceId: 'd',
    explanation: 'In 크다, ㅡ drops before 어: 커졌어요.',
  }),
  make({
    id: 'ch48-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '매일 연습해서 한국어 듣기가 (          ).' },
    choices: ['쉬워졌어요', '쉽어졌어요', '쉬와졌어요', '쉽졌어요'], correctChoiceId: 'a',
    explanation: 'ㅂ changes to 우, and 우 and 어 join: 쉬워졌어요.',
  }),
  make({
    id: 'ch48-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 요즘도 바빠요?\n나: 아니요, (          )' },
    choices: ['지난주부터 더 바빠졌어요.', '바쁜 덕분이에요.', '일이 끝나서 좀 한가해졌어요.', '저는 바쁜 사람이에요.'], correctChoiceId: 'c',
    explanation: '아니요 means not busy now, so things have changed: 한가해졌어요.',
  }),
  make({
    id: 'ch48-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['방이 깨끗하어졌어요.', '얼굴이 빨개졌어요.', '머리가 길아졌어요.', '기차가 빠르어졌어요.'], correctChoiceId: 'b',
    explanation: '빨개졌어요 is right. The others should be 깨끗해졌어요, 길어졌어요, and 빨라졌어요.',
  }),
  make({
    id: 'ch48-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“고객”의 뜻을 고르십시오.',
    choices: ['customer', 'quality', 'support', 'malfunction'], correctChoiceId: 'a',
    explanation: '고객 is a customer: someone who buys or uses a service.',
  }),
  make({
    id: 'ch48-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“임시로”의 뜻을 고르십시오.',
    choices: ['regularly', 'vertically', 'diagonally', 'temporarily'], correctChoiceId: 'd',
    explanation: '임시로 means only for a short time, not forever.',
  }),
  make({
    id: 'ch48-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“수평”의 뜻을 고르십시오.',
    choices: ['vertical', 'diagonal', 'horizontal', 'high'], correctChoiceId: 'c',
    explanation: '수평 is horizontal: flat, from side to side. 수직 is straight up and down.',
  }),
  make({
    id: 'ch48-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '텐트를 (          ) 기둥이 필요해요.' },
    choices: ['매끄러우려면', '세우려면', '닦으려면', '고객이려면'], correctChoiceId: 'b',
    explanation: 'You need poles to set up a tent: 세우다.',
  }),
  make({
    id: 'ch48-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 엘리베이터가 (          )이 났어요.\n나: 그럼 계단으로 가야겠네요.' },
    choices: ['고장', '품질', '능률', '안정성'], correctChoiceId: 'a',
    explanation: 'The elevator doesn’t work, so it has broken down: 고장이 나다.',
  }),
  make({
    id: 'ch48-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 가게 옷은 비싸네요.\n나: 네, 하지만 (          )이 좋아서 오래 입을 수 있어요.' },
    choices: ['면적', '고장', '수직', '품질'], correctChoiceId: 'd',
    explanation: 'Clothes that last a long time have good quality: 품질이 좋다.',
  }),
  make({
    id: 'ch48-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '비계 위에서 일할 때는 안전이 가장 중요합니다. 작업을 시작하기 전에 발판과 난간을 확인하세요. 안전 로프도 꼭 연결해야 합니다. 바람이 강하게 부는 날에는 비계에 올라가지 마세요.' },
    choices: ['난간은 확인하지 않아도 됩니다.', '작업이 끝난 후에 발판을 확인합니다.', '바람이 강하면 올라가면 안 됩니다.', '안전 로프는 필요 없습니다.'], correctChoiceId: 'c',
    explanation: '바람이 강하게 부는 날에는 비계에 올라가지 마세요: don’t go up when the wind is strong.',
  }),
  make({
    id: 'ch48-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '여러분 (          ) 행사가 잘 끝났습니다.' },
    choices: ['한 덕분에', '덕분에', '은 덕분에', '하는 덕분에'], correctChoiceId: 'b',
    explanation: '여러분 is a noun, so just add 덕분에.',
  }),
  make({
    id: 'ch48-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '약을 (          ) 덕분에 빨리 나았어요.' },
    choices: ['먹을', '먹', '먹어', '먹은'], correctChoiceId: 'd',
    explanation: 'The medicine was taken before getting better, so use 먹은 덕분에.',
  }),
  make({
    id: 'ch48-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 케이크를 (          ) 덕분에 파티가 즐거웠어요.' },
    choices: ['만든', '만들은', '만들', '만들어'], correctChoiceId: 'a',
    explanation: '만들다 ends in ㄹ. ㄹ drops before ㄴ: 만든 덕분에.',
  }),
  make({
    id: 'ch48-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국어를 정말 잘하시네요!\n나: (          )' },
    choices: ['비가 온 덕분에 늦었어요.', '감기 덕분에 아파요.', '좋은 선생님께 배운 덕분이에요.', '저는 한국어 때문에 싫어요.'], correctChoiceId: 'c',
    explanation: '덕분이에요 thanks someone for a good result, so it is a modest answer to praise.',
  }),
  make({
    id: 'ch48-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['길이 막힌 덕분에 지각했어요.', '동료가 도와준 덕분에 일찍 끝났어요.', '친구 도운 덕분에 고마워요.', '공부하 덕분에 합격했어요.'], correctChoiceId: 'b',
    explanation: '도와준 덕분에 is right. Being late is a bad result, so use 때문에, and 공부하다 becomes 공부한 덕분에.',
  }),
  make({
    id: 'ch48-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 거제에 있는 조선소에서 일합니다. 큰 배의 선체를 용접하는 일을 합니다. 배 한 척을 만드는 데 일 년이 넘게 걸립니다. 배가 완성되어 바다로 나갈 때 정말 기분이 좋습니다.' },
    choices: ['자동차 공장에서 일합니다.', '배를 한 달 만에 만듭니다.', '페인트를 칠하는 일을 합니다.', '배가 완성되면 기쁩니다.'], correctChoiceId: 'd',
    explanation: '배가 완성되어 바다로 나갈 때 정말 기분이 좋습니다: finishing a ship feels great.',
  }),
  make({
    id: 'ch48-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 비계가 좀 흔들리는 것 같아요.\n나: (          )' },
    choices: ['바로 내려와서 반장님께 말하세요.', '괜찮으니까 계속 일하세요.', '위에서 뛰어 보세요.', '안전 로프를 푸세요.'], correctChoiceId: 'a',
    explanation: 'A shaking scaffold is dangerous. Come down and tell the person in charge.',
  }),
  make({
    id: 'ch48-q027', conceptId: 'culture.shipbuilding', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 배는 무슨 배예요?\n나: (          )' },
    choices: ['컨테이너를 싣는 배예요.', '거제에서 만들었어요.', '내일 완성돼요.', '아주 비싸요.'], correctChoiceId: 'a',
    explanation: '무슨 배 asks what kind of ship it is: one that carries containers.',
  }),
  make({
    id: 'ch48-q028', conceptId: 'culture.shipbuilding', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 조선소에서 페인트를 칠합니다. 좁은 곳에서 일할 때는 꼭 마스크를 씁니다. 냄새 때문에 머리가 아프면 바로 밖으로 나와서 반장님께 말합니다.' },
    choices: ['저는 용접하는 일을 합니다.', '좁은 곳에서는 마스크를 씁니다.', '머리가 아파도 계속 일합니다.', '반장님께 말하지 않습니다.'], correctChoiceId: 'b',
    explanation: '좁은 곳에서 일할 때는 꼭 마스크를 씁니다: always wear a mask when you paint in closed spaces.',
  }),
]
