import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch52')
const words1 = 'vocabulary.managing-ingredients'
const grammar1 = 'grammar.asseoya-haetneunde'
const words2 = 'vocabulary.food-safety'
const grammar2 = 'grammar.eun-ji'
const culture = 'culture.k-food'

/** Original draft practice; pending teacher review. */
export const chapter52Questions: Question[] = [
  make({
    id: 'ch52-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“썩다”의 뜻을 고르십시오.',
    choices: ['to melt', 'to sprout', 'to open', 'to rot'], correctChoiceId: 'd',
    explanation: '썩다 is to rot, like old fruit.',
  }),
  make({
    id: 'ch52-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“통조림”의 뜻을 고르십시오.',
    choices: ['canned food', 'plastic wrap', 'sauce', 'newspaper'], correctChoiceId: 'a',
    explanation: '통조림 is food in a can, like tuna or corn.',
  }),
  make({
    id: 'ch52-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“개봉하다”의 뜻을 고르십시오.',
    choices: ['to inspect', 'to divide', 'to open', 'to freeze'], correctChoiceId: 'c',
    explanation: '개봉하다 is to open something that was closed, like a package.',
  }),
  make({
    id: 'ch52-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아이스크림을 밖에 두면 (          ).' },
    choices: ['시들어요', '녹아요', '싹이 나요', '개봉해요'], correctChoiceId: 'b',
    explanation: 'Ice cream melts when it gets warm: 녹다.',
  }),
  make({
    id: 'ch52-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '꽃에 물을 안 줘서 다 (          ).' },
    choices: ['시들었어요', '녹았어요', '나눴어요', '검수했어요'], correctChoiceId: 'a',
    explanation: 'Flowers without water wilt: 시들다.',
  }),
  make({
    id: 'ch52-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고기가 너무 많아요. 한 번에 다 못 먹겠어요.\n나: 그럼 조금씩 (          ) 냉동실에 넣어 두세요.' },
    choices: ['썩어서', '시들어서', '녹아서', '나눠서'], correctChoiceId: 'd',
    explanation: 'Divide the meat into small portions, and then freeze it: 나누다 → 나눠서.',
  }),
  make({
    id: 'ch52-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '시장에서 산 감자는 냉장고에 넣지 마세요. 햇빛이 없고 바람이 잘 통하는 곳에 두면 됩니다. 싹이 난 감자는 몸에 좋지 않으니까 먹지 마세요. 사과를 같이 넣으면 싹이 늦게 납니다.' },
    choices: ['감자는 냉장고에 넣어야 합니다.', '싹이 난 감자는 먹어도 됩니다.', '감자를 사과와 같이 두면 좋습니다.', '감자는 햇빛이 있는 곳에 둡니다.'], correctChoiceId: 'c',
    explanation: '사과를 같이 넣으면 싹이 늦게 납니다: an apple keeps potatoes from sprouting early.',
  }),
  make({
    id: 'ch52-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제 병원에 (          ) 바빠서 못 갔어요.' },
    choices: ['가야 하는데요', '갔어야 했는데', '갈어야 했는데', '가았어야 했는데'], correctChoiceId: 'b',
    explanation: 'The chance is over, so use 갔어야 했는데: should have gone.',
  }),
  make({
    id: 'ch52-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '시험 전에 더 열심히 (          ) 후회가 돼요.' },
    choices: ['공부했어야 했는데', '공부하었어야 했는데', '공부한어야 했는데', '공부핬어야 했는데'], correctChoiceId: 'a',
    explanation: '하다 becomes 했어야 했는데: 공부했어야 했는데.',
  }),
  make({
    id: 'ch52-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '미리 물어보고 음식을 (          ) 너무 매운 것을 시켰어요.' },
    choices: ['고르었어야 했는데', '골렀어야 했는데', '골랐어야 했는데', '고랐어야 했는데'], correctChoiceId: 'c',
    explanation: '르 changes to ㄹ라 after ㅗ: 골랐어야 했는데.',
  }),
  make({
    id: 'ch52-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 표가 다 팔렸대요.\n나: (          )' },
    choices: ['표를 사지 말았어야 했는데.', '표가 많네요.', '영화가 재미있었어요.', '아, 어제 예매했어야 했는데.'], correctChoiceId: 'd',
    explanation: 'The tickets are gone, so the person is sorry about not booking yesterday.',
  }),
  make({
    id: 'ch52-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['창문을 닫었어야 했는데 잊어버렸어요.', '약을 먹었어야 했는데 깜빡했어요.', '전화를 하어야 했는데 못 했어요.', '내일 갔어야 할 거예요.'], correctChoiceId: 'b',
    explanation: '먹었어야 했는데 is right. The others should be 닫았어야, 했어야, and 가야 할 거예요.',
  }),
  make({
    id: 'ch52-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“도마”의 뜻을 고르십시오.',
    choices: ['ladle', 'grater', 'peeler', 'cutting board'], correctChoiceId: 'd',
    explanation: '도마 is the board that you cut food on.',
  }),
  make({
    id: 'ch52-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“해산물”의 뜻을 고르십시오.',
    choices: ['seafood', 'grains', 'meats', 'dairy products'], correctChoiceId: 'a',
    explanation: '해산물 is seafood: fish, shrimp, clams, and so on.',
  }),
  make({
    id: 'ch52-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“실온”의 뜻을 고르십시오.',
    choices: ['freezer', 'hot water', 'room temperature', 'bacteria'], correctChoiceId: 'c',
    explanation: '실온 is room temperature: not in the refrigerator.',
  }),
  make({
    id: 'ch52-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '국을 그릇에 담을 때 (          )를 사용해요.' },
    choices: ['강판', '국자', '도마', '식칼'], correctChoiceId: 'b',
    explanation: 'You use a ladle for soup: 국자.',
  }),
  make({
    id: 'ch52-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우유와 치즈는 (          )이에요.' },
    choices: ['곡류', '육류', '해산물', '유제품'], correctChoiceId: 'd',
    explanation: 'Milk and cheese are dairy products: 유제품.',
  }),
  make({
    id: 'ch52-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 빵 먹어도 돼요?\n나: 안 돼요. 여기 파란 (          ).' },
    choices: ['곰팡이가 피었어요', '벌레를 먹어요', '핏물을 마셔요', '세균을 해동해요'], correctChoiceId: 'a',
    explanation: 'A blue spot on old bread is mold: 곰팡이가 피다.',
  }),
  make({
    id: 'ch52-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '여름에는 식중독에 걸리기 쉽습니다. 음식을 만들기 전에 손을 깨끗이 씻으세요. 고기와 채소는 다른 도마에서 자르세요. 남은 음식은 바로 냉장고에 넣고, 냄새가 이상하면 버리세요.' },
    choices: ['겨울에 식중독이 많습니다.', '남은 음식은 밖에 둡니다.', '고기와 채소는 다른 도마를 씁니다.', '냄새가 나도 끓이면 됩니다.'], correctChoiceId: 'c',
    explanation: '고기와 채소는 다른 도마에서 자르세요: use separate cutting boards.',
  }),
  make({
    id: 'ch52-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 회사에서 (          ) 삼 년이 됐어요.' },
    choices: ['일하는 지', '일한 지', '일했는 지', '일할 지'], correctChoiceId: 'b',
    explanation: '하 ends in a vowel, so add ㄴ 지: 일한 지.',
  }),
  make({
    id: 'ch52-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '서울에 (          ) 얼마나 됐어요?' },
    choices: ['산 지', '살은 지', '사는 지', '살 지'], correctChoiceId: 'a',
    explanation: '살다 ends in ㄹ. ㄹ drops before ㄴ: 산 지.',
  }),
  make({
    id: 'ch52-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 소식을 (          ) 한 시간밖에 안 됐어요.' },
    choices: ['듣은 지', '듣는 지', '들은 지', '들 지'], correctChoiceId: 'c',
    explanation: 'ㄷ changes to ㄹ before 은: 들은 지.',
  }),
  make({
    id: 'ch52-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 운동을 시작한 지 얼마나 됐어요?\n나: (          )' },
    choices: ['매일 아침 일곱 시예요.', '공원에서 했어요.', '친구하고 같이 할 거예요.', '두 달쯤 됐어요.'], correctChoiceId: 'd',
    explanation: '얼마나 됐어요? asks how much time has passed: about two months.',
  }),
  make({
    id: 'ch52-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['점심을 먹는 지 두 시간이 됐어요.', '집을 떠난 지 오래됐어요.', '커피를 마신 지 한 시간에 갔어요.', '이사했은 지 일주일이 지났어요.'], correctChoiceId: 'b',
    explanation: '떠난 지 오래됐어요 is right. The others should be 먹은 지, 한 시간이 됐어요, and 이사한 지.',
  }),
  make({
    id: 'ch52-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 동생은 한국 라면을 좋아합니다. 고향의 슈퍼에서도 한국 라면을 살 수 있지만 종류가 많지 않습니다. 그래서 저는 고향에 갈 때 여러 가지 맛의 라면을 사 갑니다. 이번에는 동생이 김도 부탁했습니다.' },
    choices: ['이번에는 라면과 김을 가져갈 것 같습니다.', '고향에서는 한국 라면을 살 수 없습니다.', '동생은 매운 음식을 싫어합니다.', '동생이 한국에 옵니다.'], correctChoiceId: 'a',
    explanation: 'The writer always takes 라면 home, and this time the younger sibling asked for 김 too.',
  }),
  make({
    id: 'ch52-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 삼계탕은 어떻게 만들어요?\n나: 다 된 음식이에요. (          )' },
    choices: ['닭을 사 오세요.', '한 시간 동안 만드세요.', '먼저 채소를 사세요.', '몇 분만 데우면 돼요.'], correctChoiceId: 'd',
    explanation: '다 된 음식 is a ready meal, so you only heat it for a few minutes.',
  }),
  make({
    id: 'ch52-q027', conceptId: 'culture.k-food', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 만두를 먹어도 될까요? 소비 기한이 지난주까지예요.\n나: (          )' },
    choices: ['먹지 말고 버리세요.', '맛있게 드세요.', '다음 주에 드세요.', '동생에게 주세요.'], correctChoiceId: 'a',
    explanation: '소비 기한 is the last day you can eat food safely. It has passed, so throw the food away.',
  }),
  make({
    id: 'ch52-q028', conceptId: 'culture.k-food', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '한국 만두는 여러 나라에서 인기가 많습니다. 나라마다 좋아하는 맛이 달라서 만두에 넣는 재료도 다릅니다. 고기를 안 먹는 사람을 위해서 채소만 넣은 만두도 있습니다.' },
    choices: ['한국 만두는 한국에서만 팝니다.', '고기가 없는 만두도 있습니다.', '모든 만두에 고기가 들어갑니다.', '만두의 맛은 모두 같습니다.'], correctChoiceId: 'b',
    explanation: '채소만 넣은 만두 has only vegetables in it, so it has no meat.',
  }),
]
