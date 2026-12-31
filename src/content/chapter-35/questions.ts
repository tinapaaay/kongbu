import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch35')
const words1 = 'vocabulary.workplace-upkeep'
const grammar1 = 'grammar.eupsida'
const words2 = 'vocabulary.warehouse-management'
const grammar2 = 'grammar.eul-modifier'
const culture = 'culture.industry-structure'

/** Original draft practice; pending teacher review. */
export const chapter35Questions: Question[] = [
  make({
    id: 'ch35-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“더럽다”의 뜻을 고르십시오.',
    choices: ['to be clean', 'to be pleasant', 'to be noisy', 'to be dirty'], correctChoiceId: 'd',
    explanation: '더럽다 is to be dirty. The opposite is 깨끗하다.',
  }),
  make({
    id: 'ch35-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“쓸다”의 뜻을 고르십시오.',
    choices: ['to sweep', 'to wipe', 'to open', 'to throw away'], correctChoiceId: 'a',
    explanation: '쓸다 is to sweep the floor with a broom. 닦다 is to wipe it.',
  }),
  make({
    id: 'ch35-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“도구”의 뜻을 고르십시오.',
    choices: ['workbench', 'tool', 'workplace', 'warehouse'], correctChoiceId: 'b',
    explanation: '도구 is a tool that you use to do a job.',
  }),
  make({
    id: 'ch35-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방에서 음식 냄새가 나요. 창문을 열고 (          ).' },
    choices: ['쓸어요', '닦아요', '환기해요', '버려요'], correctChoiceId: 'c',
    explanation: 'Opening the window to let fresh air in is 환기하다.',
  }),
  make({
    id: 'ch35-q005', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '기계 소리가 너무 커요. (          ) 때문에 귀가 아파요.' },
    choices: ['냄새', '온도', '도구', '소음'], correctChoiceId: 'd',
    explanation: 'A loud machine makes noise: 소음.',
  }),
  make({
    id: 'ch35-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 책상 위에 물을 쏟았어요.\n나: 여기 휴지가 있어요. 빨리 (          ).' },
    choices: ['닦으세요', '쓰세요', '여세요', '모으세요'], correctChoiceId: 'a',
    explanation: 'You wipe up spilled water: 닦으세요.',
  }),
  make({
    id: 'ch35-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 매일 아침 작업장에 제일 먼저 갑니다. 창문을 열어서 환기하고 바닥을 쓸고 닦습니다. 그다음에 도구를 정리합니다. 동료들은 작업장이 쾌적해서 좋다고 합니다.' },
    choices: ['동료가 바닥을 닦습니다.', '저는 아침마다 청소합니다.', '저는 작업장에 늦게 갑니다.', '동료들은 작업장이 더럽다고 합니다.'], correctChoiceId: 'b',
    explanation: '매일 아침 … 바닥을 쓸고 닦습니다 says the writer cleans every morning.',
  }),
  make({
    id: 'ch35-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '피곤하지요? 저기 의자에 좀 (          ).' },
    choices: ['앉습시다', '앉아읍시다', '앉읍시다', '앉ㅂ시다'], correctChoiceId: 'c',
    explanation: '앉다 ends in a consonant, so add 읍시다: 앉읍시다.',
  }),
  make({
    id: 'ch35-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 우리가 저녁을 (          ).' },
    choices: ['만들읍시다', '만들ㅂ시다', '만드읍시다', '만듭시다'], correctChoiceId: 'd',
    explanation: '만들다 ends in ㄹ. ㄹ drops and ㅂ시다 is added: 만듭시다.',
  }),
  make({
    id: 'ch35-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '조용히 하고 안내 방송을 (          ).' },
    choices: ['들읍시다', '듣읍시다', '듭시다', '들습시다'], correctChoiceId: 'a',
    explanation: 'In 듣다, ㄷ changes to ㄹ before 읍: 들읍시다.',
  }),
  make({
    id: 'ch35-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 버스를 탈까요, 지하철을 탈까요?\n나: 길이 막히니까 (          )' },
    choices: ['버스를 탔어요.', '지하철을 탑시다.', '택시가 비싸요.', '버스를 탑시다.'], correctChoiceId: 'b',
    explanation: 'The roads are jammed, so the subway is the better idea: 지하철을 탑시다.',
  }),
  make({
    id: 'ch35-q012', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 반장님, (          )\n나: 네, 좋아요. 같이 먹어요.' },
    choices: ['점심을 먹읍시다.', '점심을 먹자.', '점심 같이 드시겠어요?', '점심을 먹어라.'], correctChoiceId: 'c',
    explanation: 'Don’t use -(으)ㅂ시다 to your boss. Ask politely instead: 드시겠어요?',
  }),
  make({
    id: 'ch35-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“옮기다”의 뜻을 고르십시오.',
    choices: ['to cover', 'to store', 'to manage', 'to move'], correctChoiceId: 'd',
    explanation: '옮기다 is to move something from one place to another.',
  }),
  make({
    id: 'ch35-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“담당자”의 뜻을 고르십시오.',
    choices: ['person in charge', 'inventory', 'container', 'materials'], correctChoiceId: 'a',
    explanation: '담당자 is the person who is responsible for a job.',
  }),
  make({
    id: 'ch35-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“재고를 파악하다”의 뜻을 고르십시오.',
    choices: ['to maintain the temperature', 'to check inventory', 'to cover', 'to throw away'], correctChoiceId: 'b',
    explanation: '재고 is stock. 재고를 파악하다 is to check how much you have.',
  }),
  make({
    id: 'ch35-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아이스크림은 (          )에 보관해야 돼요.' },
    choices: ['작업대', '컨테이너 밖', '냉동 창고', '사무실'], correctChoiceId: 'c',
    explanation: 'Ice cream must stay frozen, so it goes in the freezer warehouse: 냉동 창고.',
  }),
  make({
    id: 'ch35-q017', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '비가 오면 자재가 젖어요. 그래서 자재 위에 (          )를 덮었어요.' },
    choices: ['온도', '재고', '도구', '덮개'], correctChoiceId: 'd',
    explanation: 'You put a cover over materials to keep them dry: 덮개를 덮다.',
  }),
  make({
    id: 'ch35-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 고기는 어디에 둘까요?\n나: 냉장 창고에 넣어 주세요. 온도를 잘 (          ) 돼요.' },
    choices: ['유지해야', '버려야', '옮겨야', '환기해야'], correctChoiceId: 'a',
    explanation: 'Meat has to be kept at the right temperature: 온도를 유지하다.',
  }),
  make({
    id: 'ch35-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 회사 물류 창고는 공장 뒤에 있습니다. 창고 담당자는 두 명입니다. 매주 금요일 오후에 재고를 파악합니다. 창고 안에서는 음식을 먹으면 안 됩니다.' },
    choices: ['창고는 공장 앞에 있습니다.', '금요일에 재고를 파악합니다.', '창고 담당자는 한 명입니다.', '창고 안에서 식사해도 됩니다.'], correctChoiceId: 'b',
    explanation: '매주 금요일 오후에 재고를 파악합니다: stock is checked every Friday.',
  }),
  make({
    id: 'ch35-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '목이 말라요. (          ) 물이 있어요?' },
    choices: ['마시는', '마신', '마실', '마시을'], correctChoiceId: 'c',
    explanation: 'The water is for drinking later, so use -(으)ㄹ: 마실 물.',
  }),
  make({
    id: 'ch35-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '주말에 친구들하고 (          ) 음식을 생각하고 있어요.' },
    choices: ['만들을', '만든', '만드는', '만들'], correctChoiceId: 'd',
    explanation: '만들다 already ends in ㄹ, so nothing is added: 만들 음식.',
  }),
  make({
    id: 'ch35-q022', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '기차에서 (          ) 책을 한 권 샀어요. 내일 기차를 타요.' },
    choices: ['읽을', '읽은', '읽었는', '읽ㄹ'], correctChoiceId: 'a',
    explanation: 'The trip is tomorrow, so the reading is still to come: 읽을 책.',
  }),
  make({
    id: 'ch35-q023', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이건 저녁에 (          ) 고기예요. 지금은 냉장고에 넣어 두세요.' },
    choices: ['굽을', '구울', '구운', '굽는'], correctChoiceId: 'b',
    explanation: 'In 굽다, ㅂ changes to 우 and ㄹ is added: 구울 고기. 구운 고기 is meat that is already grilled.',
  }),
  make({
    id: 'ch35-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 만날 친구는 민호예요.', '지금 먹을 빵이 정말 맛있네요. 벌써 다 먹었어요.', '내일 입을 옷을 샀어요.', '지난주에 볼 영화가 재미있었어요.'], correctChoiceId: 'c',
    explanation: '내일 입을 옷 is right, because tomorrow is still to come. Things already done need 만난, 먹은, and 본.',
  }),
  make({
    id: 'ch35-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 고향 친구들은 한국에서 여러 가지 일을 합니다. 한 친구는 자동차 부품 공장에서 일하고, 다른 친구는 바다에서 물고기를 잡습니다. 저는 딸기 농장에서 일합니다.' },
    choices: ['저는 공장에서 일합니다.', '친구들은 모두 농장에서 일합니다.', '친구들은 고향에서 일합니다.', '저는 농업 일을 합니다.'], correctChoiceId: 'd',
    explanation: 'The writer works on a strawberry farm, which is farming: 농업.',
  }),
  make({
    id: 'ch35-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국은 어떤 산업이 유명해요?\n나: (          )' },
    choices: ['자동차하고 전자 제품이 유명해요.', '저는 한국에서 살고 싶어요.', '한국은 겨울에 추워요.', '한국어 공부가 재미있어요.'], correctChoiceId: 'a',
    explanation: 'The question asks about industries. Cars and electronics are two that Korea is known for.',
  }),
  make({
    id: 'ch35-q027', conceptId: 'culture.industry-structure', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어떤 회사에서 일하세요?\n나: 휴대폰 부품을 만드는 회사예요. (          )' },
    choices: ['농업이에요.', '어업이에요.', '제조업이에요.', '임업이에요.'], correctChoiceId: 'c',
    explanation: '제조업 is manufacturing, making things in factories. 농업 is farming, 어업 fishing and 임업 forestry.',
  }),
  make({
    id: 'ch35-q028', conceptId: 'culture.industry-structure', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '옛날에는 한국에 농사를 짓는 사람이 많았습니다. 지금은 공장이나 회사에서 일하는 사람이 더 많습니다. 하지만 농업은 지금도 중요합니다. 우리가 매일 먹는 음식을 만들기 때문입니다.' },
    choices: ['지금은 농사를 짓는 사람이 더 많습니다.', '옛날에는 농사를 안 지었습니다.', '농업은 이제 필요 없습니다.', '농업은 지금도 중요합니다.'], correctChoiceId: 'd',
    explanation: 'Fewer people farm now, but 농업은 지금도 중요합니다 because it gives us food every day.',
  }),
]
