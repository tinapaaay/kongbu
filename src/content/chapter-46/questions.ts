import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch46')
const words1 = 'vocabulary.feeding-livestock'
const grammar1 = 'grammar.eun-jeogi-itda'
const words2 = 'vocabulary.barn-cleaning'
const grammar2 = 'grammar.ge-hada'
const culture = 'culture.meat-consumption'

/** Original draft practice; pending teacher review. */
export const chapter46Questions: Question[] = [
  make({
    id: 'ch46-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“돼지”의 뜻을 고르십시오.',
    choices: ['cow', 'pig', 'sheep', 'duck'], correctChoiceId: 'b',
    explanation: '돼지 is a pig, and 돼지고기 is pork.',
  }),
  make({
    id: 'ch46-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“키우다”의 뜻을 고르십시오.',
    choices: ['to feed', 'to clean', 'to move', 'to raise'], correctChoiceId: 'd',
    explanation: '키우다 is to raise an animal, a plant, or a child.',
  }),
  make({
    id: 'ch46-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“농장”의 뜻을 고르십시오.',
    choices: ['farm', 'barn', 'feeder', 'straw'], correctChoiceId: 'a',
    explanation: '농장 is a farm where people raise animals or grow crops.',
  }),
  make({
    id: 'ch46-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우리 농장에서는 (          )을 키워서 매일 달걀을 얻어요.' },
    choices: ['말', '양', '닭', '소'], correctChoiceId: 'c',
    explanation: 'Eggs come from chickens: 닭.',
  }),
  make({
    id: 'ch46-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '물의 양을 정확하게 재야 하니까 (          )을 사용하세요.' },
    choices: ['톱밥', '계량컵', '급이기', '짚'], correctChoiceId: 'b',
    explanation: 'A measuring cup shows the exact amount: 계량컵.',
  }),
  make({
    id: 'ch46-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고양이가 배가 고픈 것 같아요.\n나: 그럼 제가 (          )를 줄게요.' },
    choices: ['바가지', '오리', '사료조', '사료'], correctChoiceId: 'd',
    explanation: 'A hungry cat needs food: 사료.',
  }),
  make({
    id: 'ch46-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 토끼를 두 마리 키웁니다. 하루에 두 번 건초와 채소를 줍니다. 토끼는 물도 많이 마시기 때문에 물이 있는지 자주 확인해야 합니다. 토끼에게 초콜릿을 주면 안 됩니다.' },
    choices: ['토끼에게 물을 자주 줘야 합니다.', '토끼가 한 마리 있습니다.', '하루에 한 번 먹이를 줍니다.', '초콜릿을 줘도 됩니다.'], correctChoiceId: 'a',
    explanation: '물도 많이 마시기 때문에: rabbits drink a lot, so check their water often.',
  }),
  make({
    id: 'ch46-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 한국 음식을 직접 (          ) 적이 있어요.' },
    choices: ['만들은', '만드는', '만든', '만들'], correctChoiceId: 'c',
    explanation: '만들다 ends in ㄹ. ㄹ drops before ㄴ: 만든 적이 있어요.',
  }),
  make({
    id: 'ch46-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 노래를 (          ) 적이 있어요? 정말 좋아요.' },
    choices: ['듣은', '들은', '들는', '들을'], correctChoiceId: 'b',
    explanation: 'ㄷ changes to ㄹ before 은: 들은 적이 있어요.',
  }),
  make({
    id: 'ch46-q010', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 바다에서 수영해 봤어요?\n나: 아니요, 한 번도 (          ).' },
    choices: ['수영한 적이 없어요', '수영한 적이 있어요', '수영하는 적이 없어요', '수영할 적이 없어요'], correctChoiceId: 'a',
    explanation: '아니요 and 한 번도 (“not even once”) go with -(으)ㄴ 적이 없어요.',
  }),
  make({
    id: 'ch46-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전에 우리 어디에서 만난 적이 있지 않아요?\n나: (          )' },
    choices: ['아니요, 내일 만나요.', '네, 우리는 만날까 해요.', '네, 만난 적이 없어요.', '글쎄요, 저는 처음 뵙는 것 같아요.'], correctChoiceId: 'd',
    explanation: '글쎄요 shows doubt, and 처음 뵙다 means “to meet for the first time”.',
  }),
  make({
    id: 'ch46-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 어제 점심을 먹은 적이 있어요.', '비행기를 타는 적이 없어요.', '한복을 입어 본 적이 있어요.', '김치를 담글 적이 있어요.'], correctChoiceId: 'c',
    explanation: '입어 본 적이 있어요 is right. The pattern is not for yesterday’s lunch, and the verb takes -(으)ㄴ: 탄 적이, 담근 적이.',
  }),
  make({
    id: 'ch46-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“건초”의 뜻을 고르십시오.',
    choices: ['manure', 'sawdust', 'floor', 'hay'], correctChoiceId: 'd',
    explanation: '건초 is hay: dried grass for animals.',
  }),
  make({
    id: 'ch46-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“치우다”의 뜻을 고르십시오.',
    choices: ['to remove', 'to dry', 'to spray', 'to pour'], correctChoiceId: 'a',
    explanation: '치우다 is to clear something away and make a place tidy.',
  }),
  make({
    id: 'ch46-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“분무기”의 뜻을 고르십시오.',
    choices: ['tractor', 'tank', 'sprayer', 'stall'], correctChoiceId: 'c',
    explanation: '분무기 is a sprayer. You use it to spray water or disinfectant.',
  }),
  make({
    id: 'ch46-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방금 물청소를 해서 바닥이 미끄러워요. 바닥을 (          ) 들어오세요.' },
    choices: ['뿌린 후에', '말린 후에', '먹인 후에', '깐 후에'], correctChoiceId: 'b',
    explanation: 'The floor is wet and slippery, so it has to be dried first: 바닥을 말리다.',
  }),
  make({
    id: 'ch46-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 독감이 유행이래요. 사무실도 청소만 하면 될까요?\n나: 아니요, (          )도 뿌려야 돼요.' },
    choices: ['톱밥', '건초', '소독약', '분뇨'], correctChoiceId: 'c',
    explanation: 'When a sickness is going around, you use disinfectant: 소독약.',
  }),
  make({
    id: 'ch46-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 방에 책하고 옷이 너무 많아요.\n나: 그럼 안 쓰는 것부터 (          ).' },
    choices: ['치웁시다', '키웁시다', '먹읍시다', '뿌립시다'], correctChoiceId: 'a',
    explanation: 'A messy room needs to be cleared: 치우다.',
  }),
  make({
    id: 'ch46-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '매주 금요일은 축사를 청소하는 날입니다. 먼저 소를 다른 곳으로 이동시키고 톱밥과 분뇨를 치웁니다. 물청소를 하고 바닥을 말린 후에 새 톱밥을 깝니다. 마지막으로 소를 다시 데려옵니다.' },
    choices: ['매일 축사를 청소합니다.', '소가 있을 때 청소합니다.', '새 톱밥을 깔지 않습니다.', '바닥을 말린 후에 톱밥을 깝니다.'], correctChoiceId: 'd',
    explanation: '바닥을 말린 후에 새 톱밥을 깝니다: dry the floor, then put down new sawdust.',
  }),
  make({
    id: 'ch46-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '선생님이 학생들에게 책을 (          ) 했어요.' },
    choices: ['읽은', '읽게', '읽어게', '읽기'], correctChoiceId: 'b',
    explanation: 'Add 게 straight to the stem: 읽게 했어요.',
  }),
  make({
    id: 'ch46-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아이가 아파서 집에서 (          ) 했어요.' },
    choices: ['쉬게', '쉬어게', '쉬는게', '쉴게'], correctChoiceId: 'a',
    explanation: 'Add 게 straight to the stem: 쉬게 했어요.',
  }),
  make({
    id: 'ch46-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '위험하니까 아이들이 여기에 (          ) 하세요.' },
    choices: ['들어오게 못', '못 들어오지', '못 들어오는', '못 들어오게'], correctChoiceId: 'd',
    explanation: 'To stop someone from doing something, say 못 -게 하다: 못 들어오게 하세요.',
  }),
  make({
    id: 'ch46-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 손님이 벌써 오셨는데 사장님이 아직 안 오셨어요.\n나: (          )' },
    choices: ['손님을 못 오게 하세요.', '사장님을 앉게 하세요.', '그럼 손님을 여기 앉아서 기다리시게 하세요.', '손님이 사장님을 부르게 했어요.'], correctChoiceId: 'c',
    explanation: 'The guest is early, so have them sit and wait.',
  }),
  make({
    id: 'ch46-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['엄마가 동생에게 우유를 마시게 했어요.', '형이 저를 기다려게 했어요.', '사장님이 직원에게 일찍 퇴근한게 했어요.', '친구가 저를 웃으게 했어요.'], correctChoiceId: 'a',
    explanation: '마시게 했어요 is right. The others should be 기다리게, 퇴근하게, and 웃게.',
  }),
  make({
    id: 'ch46-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저는 고기를 안 먹는데 같이 식당에 갈 수 있을까요?\n나: (          )' },
    choices: ['네, 삼겹살이 정말 맛있어요.', '그럼 채소 비빔밥이 있는 식당으로 가요.', '고기를 많이 시킬게요.', '한우 식당을 예약할게요.'], correctChoiceId: 'b',
    explanation: 'The person doesn’t eat meat, so a place with vegetable bibimbap is a good choice.',
  }),
  make({
    id: 'ch46-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '한국 사람들은 돼지고기를 많이 먹습니다. 특히 삼겹살은 회식 때 자주 먹는 음식입니다. 여름에는 건강을 위해서 닭고기로 만든 삼계탕을 많이 먹습니다. 요즘은 고기를 안 먹는 사람도 늘고 있습니다.' },
    choices: ['삼계탕은 돼지고기로 만듭니다.', '한국 사람들은 돼지고기를 안 먹습니다.', '삼겹살은 겨울에만 먹습니다.', '삼계탕은 여름에 많이 먹습니다.'], correctChoiceId: 'd',
    explanation: '여름에는 삼계탕을 많이 먹습니다: samgyetang is popular in summer.',
  }),
  make({
    id: 'ch46-q027', conceptId: 'culture.meat-consumption', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저는 돼지고기를 안 먹어요.\n나: (          )' },
    choices: ['그럼 닭갈비를 먹을까요?', '그럼 삼겹살을 먹을까요?', '그럼 돼지갈비를 시킬까요?', '그럼 돼지고기를 더 드세요.'], correctChoiceId: 'a',
    explanation: '닭갈비 is made with chicken. 삼겹살 and 돼지갈비 are both pork.',
  }),
  make({
    id: 'ch46-q028', conceptId: 'culture.meat-consumption', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '설날에 회사에서 한우 선물 세트를 받았습니다. 한우는 비싸서 자주 먹지 못합니다. 그래서 친구들을 불러서 같이 구워 먹었습니다. 모두 맛있다고 했습니다.' },
    choices: ['친구에게 한우를 받았습니다.', '친구들과 한우를 먹었습니다.', '한우를 자주 먹습니다.', '한우를 혼자 다 먹었습니다.'], correctChoiceId: 'b',
    explanation: '친구들을 불러서 같이 구워 먹었습니다: the writer shared the beef with friends. 한우 is often given as a gift.',
  }),
]
