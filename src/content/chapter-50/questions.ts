import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch50')
const words1 = 'vocabulary.root-ball-wrapping'
const grammar1 = 'grammar.daga'
const words2 = 'vocabulary.logging'
const grammar2 = 'grammar.short-quotation'
const culture = 'culture.forest-resources'

/** Original draft practice; pending teacher review. */
export const chapter50Questions: Question[] = [
  make({
    id: 'ch50-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“뿌리”의 뜻을 고르십시오.',
    choices: ['leaf', 'branch', 'root', 'trunk'], correctChoiceId: 'c',
    explanation: '뿌리 is the root: the part of a plant under the ground.',
  }),
  make({
    id: 'ch50-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“감다”의 뜻을 고르십시오.',
    choices: ['to wrap', 'to loosen', 'to spill', 'to mark'], correctChoiceId: 'a',
    explanation: '감다 is to wrap something around, like a bandage on a hand.',
  }),
  make({
    id: 'ch50-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“둥글다”의 뜻을 고르십시오.',
    choices: ['to be long', 'to be round', 'to be sharp', 'to be flat'], correctChoiceId: 'b',
    explanation: '둥글다 is to be round, like a ball or the moon.',
  }),
  make({
    id: 'ch50-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '가을이 되면 나무의 (          )이 빨갛고 노랗게 변해요.' },
    choices: ['뿌리', '톱', '밴드', '잎'], correctChoiceId: 'd',
    explanation: 'In fall, the leaves change color: 잎.',
  }),
  make({
    id: 'ch50-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '커피를 책상에 (          ) 휴지로 닦았어요.' },
    choices: ['쏟아서', '감아서', '표시해서', '심어서'], correctChoiceId: 'a',
    explanation: 'You wipe the desk because you spilled the coffee: 쏟다.',
  }),
  make({
    id: 'ch50-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 신발 끈이 (          ). 넘어지겠어요.\n나: 아, 고마워요. 다시 묶을게요.' },
    choices: ['부러뜨렸어요', '둥글어요', '풀렸어요', '쏟았어요'], correctChoiceId: 'c',
    explanation: 'The laces have come loose, so the person ties them again: 풀리다.',
  }),
  make({
    id: 'ch50-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '나무를 옮겨 심을 때는 뿌리를 조심해야 합니다. 뿌리가 마르면 나무가 죽을 수 있습니다. 그래서 뿌리를 흙과 함께 천으로 감습니다. 옮긴 후에는 물을 많이 줍니다.' },
    choices: ['뿌리의 흙을 모두 없앱니다.', '뿌리를 천으로 감습니다.', '옮긴 후에 물을 주지 않습니다.', '뿌리를 햇빛에 말립니다.'], correctChoiceId: 'b',
    explanation: '뿌리를 흙과 함께 천으로 감습니다: wrap the roots and soil in cloth.',
  }),
  make({
    id: 'ch50-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '책을 (          ) 잠이 들었어요.' },
    choices: ['읽은다가', '읽어다가', '읽을다가', '읽다가'], correctChoiceId: 'd',
    explanation: 'Add 다가 straight to the stem: 읽다가.',
  }),
  make({
    id: 'ch50-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '음악을 (          ) 전화를 받았어요.' },
    choices: ['듣다가', '들다가', '들으다가', '듣는다가'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣다가.',
  }),
  make({
    id: 'ch50-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '요리를 (          ) 손을 다쳤어요.' },
    choices: ['하자고', '하도록', '하다가', '하려면'], correctChoiceId: 'c',
    explanation: 'The accident happened in the middle of cooking, so use 하다가.',
  }),
  make({
    id: 'ch50-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 영화 다 봤어요?\n나: 아니요, (          )' },
    choices: ['다 봐서 좋았어요.', '보다가 잤어요.', '영화를 보세요.', '내일 봤어요.'], correctChoiceId: 'b',
    explanation: '아니요 means the movie wasn’t finished. The person fell asleep partway: 보다가 잤어요.',
  }),
  make({
    id: 'ch50-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['운전하다가 길을 잃었어요.', '만드다가 쉬었어요.', '비가 온다가 그쳤어요.', '밥을 먹으다가 나갔어요.'], correctChoiceId: 'a',
    explanation: '운전하다가 is right. The others should be 만들다가, 오다가, and 먹다가.',
  }),
  make({
    id: 'ch50-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“챙기다”의 뜻을 고르십시오.',
    choices: ['to saw', 'to trim', 'to gather', 'to pack'], correctChoiceId: 'd',
    explanation: '챙기다 is to get your things ready and take them with you.',
  }),
  make({
    id: 'ch50-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“체인톱”의 뜻을 고르십시오.',
    choices: ['stake', 'chainsaw', 'harvester', 'log yard'], correctChoiceId: 'b',
    explanation: '체인톱 is a chainsaw. 톱 is a saw.',
  }),
  make({
    id: 'ch50-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“벌목”의 뜻을 고르십시오.',
    choices: ['planting', 'wrapping', 'felling', 'watering'], correctChoiceId: 'c',
    explanation: '벌목 is felling: cutting down trees.',
  }),
  make({
    id: 'ch50-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '여행 가기 전에 여권을 꼭 (          ).' },
    choices: ['챙기세요', '톱질하세요', '감으세요', '쏟으세요'], correctChoiceId: 'a',
    explanation: 'You must have your passport with you, so pack it: 챙기다.',
  }),
  make({
    id: 'ch50-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '텐트가 바람에 날아가지 않게 땅에 (          )을 박으세요.' },
    choices: ['잎', '집재장', '벌목', '말뚝'], correctChoiceId: 'd',
    explanation: 'A stake in the ground holds the tent: 말뚝을 박다.',
  }),
  make({
    id: 'ch50-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 생선이 너무 커서 냄비에 안 들어가요.\n나: 그럼 (          ) 넣으세요.' },
    choices: ['가지를 쳐서', '토막을 내서', '말뚝을 박아서', '뿌리를 심어서'], correctChoiceId: 'b',
    explanation: '토막을 내다 is to cut something into pieces, and it works for fish too.',
  }),
  make({
    id: 'ch50-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '체인톱을 사용할 때는 보호 장비를 꼭 착용하세요. 비가 오거나 바람이 많이 부는 날에는 작업하지 마세요. 나무가 넘어지는 쪽에 사람이 있는지 확인하세요. 혼자 작업하면 안 됩니다.' },
    choices: ['비가 와도 작업합니다.', '보호 장비는 필요 없습니다.', '두 명 이상 같이 작업합니다.', '사람이 있는 쪽으로 나무를 벱니다.'], correctChoiceId: 'c',
    explanation: '혼자 작업하면 안 됩니다: don’t work alone, so there must be two or more people.',
  }),
  make({
    id: 'ch50-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '민수 씨가 오늘 아파서 집에 (          ).' },
    choices: ['있대요', '있는재요', '있으래요', '있자요'], correctChoiceId: 'a',
    explanation: 'Someone told you a fact, so use 대요: 있대요.',
  }),
  make({
    id: 'ch50-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '의사 선생님이 물을 많이 (          ).' },
    choices: ['마시재요', '마신래요', '마실대요', '마시래요'], correctChoiceId: 'd',
    explanation: 'A doctor’s order is reported with -(으)래요: 마시래요.',
  }),
  make({
    id: 'ch50-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 주말에 같이 등산을 (          ).' },
    choices: ['가대요', '가재요', '간재요', '가자대요'], correctChoiceId: 'b',
    explanation: '같이 shows a suggestion, so use -재요: 가재요.',
  }),
  make({
    id: 'ch50-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지수 씨가 뭐래요?\n나: (          )' },
    choices: ['제가 배고파요.', '지수 씨예요.', '내일 이사한대요.', '뭐라고 하세요.'], correctChoiceId: 'c',
    explanation: '뭐래요? asks what someone said. 이사한대요 passes it on.',
  }),
  make({
    id: 'ch50-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['비가 내일 오재요.', '형이 내일 온대요.', '동생이 바쁘는대요.', '엄마가 밥을 먹대요.'], correctChoiceId: 'b',
    explanation: '온대요 is right. The others should be 온대요 or 올 거래요, 바쁘대요, and 먹으래요 or 먹는대요.',
  }),
  make({
    id: 'ch50-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '사월 오 일은 식목일입니다. 이날에는 여러 곳에서 나무를 심는 행사를 합니다. 저도 작년에 동료들과 함께 산에 가서 작은 나무를 심었습니다. 그 나무가 빨리 컸으면 좋겠습니다.' },
    choices: ['식목일은 오월입니다.', '올해 처음 나무를 심었습니다.', '혼자 나무를 심었습니다.', '동료들과 나무를 심었습니다.'], correctChoiceId: 'd',
    explanation: '동료들과 함께 산에 가서 작은 나무를 심었습니다: they planted trees with coworkers.',
  }),
  make({
    id: 'ch50-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 산에서 연기가 나요. 불이 난 것 같아요!\n나: (          )' },
    choices: ['빨리 119에 신고하세요.', '사진을 찍으세요.', '나무를 심으세요.', '내일 신고하세요.'], correctChoiceId: 'a',
    explanation: 'If you see a fire on a mountain, call 119 right away.',
  }),
  make({
    id: 'ch50-q027', conceptId: 'culture.forest-resources', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 산에서 담배를 피워도 돼요?\n나: 아니요, (          )' },
    choices: ['산불이 날 수 있어요.', '나무를 심어야 해요.', '산이 너무 높아요.', '공기가 깨끗해요.'], correctChoiceId: 'a',
    explanation: '산불 is a forest fire. Never smoke or light a fire on a mountain.',
  }),
  make({
    id: 'ch50-q028', conceptId: 'culture.forest-resources', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '한국에는 산이 많습니다. 옛날에는 나무가 없는 산이 많았지만 사람들이 오랫동안 나무를 심었습니다. 지금은 산이 푸릅니다. 주말에는 등산하는 사람도 많습니다.' },
    choices: ['한국에는 산이 거의 없습니다.', '사람들이 산에 나무를 심었습니다.', '옛날 산에는 나무가 아주 많았습니다.', '주말에는 산에 사람이 없습니다.'], correctChoiceId: 'b',
    explanation: '사람들이 오랫동안 나무를 심었습니다: people planted trees for many years, so the mountains are green now.',
  }),
]
