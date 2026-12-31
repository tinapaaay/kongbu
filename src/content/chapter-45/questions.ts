import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch45')
const words1 = 'vocabulary.field-crops'
const grammar1 = 'grammar.eulkka-hada'
const words2 = 'vocabulary.orchard'
const grammar2 = 'grammar.ji-malgo'
const culture = 'culture.smart-farm'

/** Original draft practice; pending teacher review. */
export const chapter45Questions: Question[] = [
  make({
    id: 'ch45-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“감자”의 뜻을 고르십시오.',
    choices: ['radish', 'pepper', 'potato', 'cabbage'], correctChoiceId: 'c',
    explanation: '감자 is a potato. 고구마 is a sweet potato.',
  }),
  make({
    id: 'ch45-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“넘어지다”의 뜻을 고르십시오.',
    choices: ['to fall over', 'to pull out', 'to sow', 'to plant'], correctChoiceId: 'a',
    explanation: '넘어지다 is to fall over.',
  }),
  make({
    id: 'ch45-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“밭”의 뜻을 고르십시오.',
    choices: ['paddy', 'greenhouse', 'orchard', 'field'], correctChoiceId: 'd',
    explanation: '밭 is a dry field for vegetables. 논 is a wet field for rice.',
  }),
  make({
    id: 'ch45-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '땅을 파야 하니까 (          )을 가져오세요.' },
    choices: ['잎사귀', '삽', '고라니', '비료'], correctChoiceId: 'b',
    explanation: 'You dig the ground with a shovel: 삽.',
  }),
  make({
    id: 'ch45-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '나무에서 사과를 (          ) 바로 먹었어요.' },
    choices: ['캐서', '뽑아서', '따서', '뿌려서'], correctChoiceId: 'c',
    explanation: 'You pick fruit from a tree: 따다. 캐다 is for things under the ground.',
  }),
  make({
    id: 'ch45-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고구마가 어디에 있어요?\n나: 땅속에 있어요. 호미로 (          ).' },
    choices: ['캐세요', '따세요', '베세요', '심으세요'], correctChoiceId: 'a',
    explanation: 'Sweet potatoes grow under the ground, so you dig them up: 캐다.',
  }),
  make({
    id: 'ch45-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 작년부터 집 근처에서 작은 밭을 가꿉니다. 봄에는 고추와 오이 모종을 심었습니다. 여름에는 거의 매일 오이를 따 먹었습니다. 지금은 배추가 자라고 있습니다.' },
    choices: ['봄에 배추를 심었습니다.', '밭이 집에서 멉니다.', '고추를 팔았습니다.', '여름에 오이를 먹었습니다.'], correctChoiceId: 'd',
    explanation: '여름에는 거의 매일 오이를 따 먹었습니다: cucumbers almost every day in summer.',
  }),
  make({
    id: 'ch45-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘 저녁에는 비빔밥을 (          ) 해요.' },
    choices: ['먹까', '먹을까', '먹는까', '먹어까'], correctChoiceId: 'b',
    explanation: 'The stem ends in a consonant, so add 을까: 먹을까 해요.',
  }),
  make({
    id: 'ch45-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구 생일에 케이크를 직접 (          ) 해요.' },
    choices: ['만들을까', '만드까', '만들어까', '만들까'], correctChoiceId: 'd',
    explanation: '만들다 already ends in ㄹ, so add 까: 만들까 해요.',
  }),
  make({
    id: 'ch45-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '날씨가 좋아서 집까지 (          ) 해요.' },
    choices: ['걸을까', '걷을까', '걸까', '걷까'], correctChoiceId: 'a',
    explanation: 'ㄷ changes to ㄹ before 으: 걸을까 해요.',
  }),
  make({
    id: 'ch45-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 휴가 때 뭐 할 거예요?\n나: 아직 모르겠어요. (          )' },
    choices: ['휴가가 있을까 해요.', '벌써 제주도에 갔다 왔어요.', '제주도에 갈까 해요.', '친구가 바쁠까 해요.'], correctChoiceId: 'c',
    explanation: '아직 모르겠어요 shows that nothing is fixed, so 갈까 해요 fits.',
  }),
  make({
    id: 'ch45-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['내일은 추울까 해요.', '저는 내년에 이사할까 해요.', '동생은 자을까 해요.', '비가 올까 해요.'], correctChoiceId: 'b',
    explanation: '이사할까 해요 is right. This pattern is only for your own plan, so it doesn’t fit the weather or your brother or sister.',
  }),
  make({
    id: 'ch45-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“포도”의 뜻을 고르십시오.',
    choices: ['pear', 'peach', 'tangerine', 'grape'], correctChoiceId: 'd',
    explanation: '포도 is a grape. 배 is a pear, and 귤 is a tangerine.',
  }),
  make({
    id: 'ch45-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“수확하다”의 뜻을 고르십시오.',
    choices: ['to harvest', 'to gather weeds', 'to ripen', 'to load'], correctChoiceId: 'a',
    explanation: '수확하다 is to harvest: to bring in crops that are ready.',
  }),
  make({
    id: 'ch45-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“사다리”의 뜻을 고르십시오.',
    choices: ['weed cutter', 'bag', 'ladder', 'truck'], correctChoiceId: 'c',
    explanation: '사다리 is a ladder. You climb it to reach high places.',
  }),
  make({
    id: 'ch45-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 바나나는 아직 초록색이에요. 더 (          ) 후에 먹읍시다.' },
    choices: ['담은', '익은', '모은', '나른'], correctChoiceId: 'b',
    explanation: 'A green banana isn’t ripe yet: 익다.',
  }),
  make({
    id: 'ch45-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 많은 책을 어떻게 옮길까요?\n나: 먼저 상자에 (          ).' },
    choices: ['담읍시다', '익읍시다', '변합시다', '씌웁시다'], correctChoiceId: 'a',
    explanation: 'You put the books in a box before you move them: 상자에 담다.',
  }),
  make({
    id: 'ch45-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 복숭아에 봉지를 씌워요?\n나: (          )' },
    choices: ['봉지가 비싸서요.', '복숭아를 먹고 싶어서요.', '장갑이 없어서요.', '벌레가 먹지 않게 하려고요.'], correctChoiceId: 'd',
    explanation: 'The bag protects the peach, so the purpose is to keep bugs away.',
  }),
  make({
    id: 'ch45-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '과수원에서 일할 사람을 찾습니다. 하는 일은 귤 따기와 상자에 담기입니다. 기간은 11월 한 달이고 점심을 드립니다. 장갑과 모자는 직접 가져오셔야 합니다.' },
    choices: ['점심을 가져와야 합니다.', '포도를 따는 일입니다.', '장갑은 직접 준비해야 합니다.', '일 년 동안 일합니다.'], correctChoiceId: 'c',
    explanation: '장갑과 모자는 직접 가져오셔야 합니다: bring your own gloves and hat.',
  }),
  make({
    id: 'ch45-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '여기에서 (          ) 말고 밖에서 전화하세요.' },
    choices: ['전화하고', '전화하지', '전화해', '전화한'], correctChoiceId: 'b',
    explanation: 'Add 지 말고 to the stem: 전화하지 말고.',
  }),
  make({
    id: 'ch45-q021', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 고기 (          ) 생선을 먹읍시다.' },
    choices: ['지 말고', '하지 말고', '않고', '말고'], correctChoiceId: 'd',
    explanation: '고기 is a noun, so just add 말고.',
  }),
  make({
    id: 'ch45-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 음식은 상했으니까 (          ) 버리세요.' },
    choices: ['먹지 말고', '먹지 않고 말고', '먹으지 말고', '먹는 말고'], correctChoiceId: 'a',
    explanation: 'Add 지 말고 straight to the stem: 먹지 말고.',
  }),
  make({
    id: 'ch45-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 엘리베이터가 고장 났어요. 기다릴까요?\n나: 아니요, (          )' },
    choices: ['기다리지 말고 기다립시다.', '계단 말고 기다립시다.', '기다리지 말고 계단으로 갑시다.', '엘리베이터를 탑시다.'], correctChoiceId: 'c',
    explanation: '아니요 means not waiting. The other choice is to take the stairs.',
  }),
  make({
    id: 'ch45-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['무거우니까 혼자 들어지 말고 부르세요.', '늦었으니까 걷지 말고 택시를 탑시다.', '어제 자지 말고 공부했어요.', '만드지 말고 사세요.'], correctChoiceId: 'b',
    explanation: '걷지 말고 is right. The others should be 들지 말고, 자지 않고, and 만들지 말고.',
  }),
  make({
    id: 'ch45-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 스마트팜에서는 센서가 온도와 습도를 확인합니다. 너무 더우면 창문이 자동으로 열립니다. 농부는 휴대폰으로 딸기의 상태를 볼 수 있습니다. 그래서 하루 종일 비닐하우스에 있지 않아도 됩니다.' },
    choices: ['창문을 손으로 열어야 합니다.', '배추를 키우는 곳입니다.', '농부가 하루 종일 있어야 합니다.', '휴대폰으로 딸기를 볼 수 있습니다.'], correctChoiceId: 'd',
    explanation: '농부는 휴대폰으로 딸기의 상태를 볼 수 있습니다: the farmer checks by phone.',
  }),
  make({
    id: 'ch45-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 스마트팜은 뭐가 좋아요?\n나: (          )' },
    choices: ['적은 사람으로 농사를 지을 수 있어요.', '농작물이 필요 없어요.', '컴퓨터를 안 써도 돼요.', '더 많은 사람이 필요해요.'], correctChoiceId: 'a',
    explanation: 'Sensors and computers do part of the work, so fewer people are needed.',
  }),
  make({
    id: 'ch45-q027', conceptId: 'culture.smart-farm', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 물은 누가 줘요?\n나: 스마트팜이라서 (          )' },
    choices: ['아무도 안 줘요.', '물이 필요 없어요.', '기계가 자동으로 줘요.', '하루 종일 손으로 줘요.'], correctChoiceId: 'c',
    explanation: 'In a smart farm, sensors and machines look after watering automatically: 자동으로.',
  }),
  make({
    id: 'ch45-q028', conceptId: 'culture.smart-farm', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 상추를 키우는 스마트팜에서 일합니다. 온도와 습도는 컴퓨터가 맞춰 줍니다. 저는 태블릿으로 상태를 확인하고 다 자란 상추를 손으로 땁니다. 다른 농장보다 물을 적게 씁니다.' },
    choices: ['온도는 사람이 맞춥니다.', '이 농장은 딸기를 키웁니다.', '물을 다른 농장보다 많이 씁니다.', '상추는 사람이 땁니다.'], correctChoiceId: 'd',
    explanation: '다 자란 상추를 손으로 땁니다: the worker picks the grown lettuce by hand.',
  }),
]
