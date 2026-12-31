import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch41')
const words1 = 'vocabulary.yarn-storage'
const grammar1 = 'grammar.geona'
const words2 = 'vocabulary.dyeing-process'
const grammar2 = 'grammar.aya-eoya'
const culture = 'culture.textile-fashion'

/** Original draft practice; pending teacher review. */
export const chapter41Questions: Question[] = [
  make({
    id: 'ch41-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“습도”의 뜻을 고르십시오.',
    choices: ['temperature', 'sunlight', 'humidity', 'yarn'], correctChoiceId: 'c',
    explanation: '습도 is humidity: how much water is in the air.',
  }),
  make({
    id: 'ch41-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“건조하다”의 뜻을 고르십시오.',
    choices: ['to be humid', 'to be dry', 'to be white', 'to be sensitive'], correctChoiceId: 'b',
    explanation: '건조하다 is to be dry. The opposite is 습하다.',
  }),
  make({
    id: 'ch41-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“장마철”의 뜻을 고르십시오.',
    choices: ['control log', 'winter', 'harvest season', 'rainy season'], correctChoiceId: 'd',
    explanation: '장마철 is the rainy season, when it rains for many days in summer.',
  }),
  make({
    id: 'ch41-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '흰색 셔츠를 오래 입어서 노란색으로 (          ).' },
    choices: ['변색됐어요', '유지했어요', '측정했어요', '조절했어요'], correctChoiceId: 'a',
    explanation: 'The white shirt turned yellow, so its color changed: 변색되다.',
  }),
  make({
    id: 'ch41-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 피부는 아주 (          ) 아무 비누나 쓸 수 없어요.' },
    choices: ['일정해서', '건강해서', '민감해서', '적정해서'], correctChoiceId: 'c',
    explanation: 'If you can’t use just any soap, your skin is sensitive: 민감하다.',
  }),
  make({
    id: 'ch41-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 약은 어디에 두면 돼요?\n나: 햇빛에 약하니까 (          ) 곳에 두세요.' },
    choices: ['직사광선이 들어오는', '직사광선을 피할 수 있는', '아주 습한', '벌레가 많은'], correctChoiceId: 'b',
    explanation: 'The medicine is weak against sunlight, so keep it away from direct sunlight.',
  }),
  make({
    id: 'ch41-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '요즘 비가 자주 와서 집 안이 아주 습합니다. 그래서 저는 하루에 두 번 창문을 열고, 저녁에는 제습기를 켭니다. 온습도계를 보면서 습도를 50%로 유지하고 있습니다.' },
    choices: ['요즘 날씨가 건조합니다.', '창문을 열지 않습니다.', '제습기를 아침에 켭니다.', '습도를 일정하게 유지합니다.'], correctChoiceId: 'd',
    explanation: '습도를 50%로 유지하고 있습니다: the humidity is kept the same.',
  }),
  make({
    id: 'ch41-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저녁에는 친구를 (          ) 집에서 쉬어요.' },
    choices: ['만나거나', '만난거나', '만나이나', '만나나'], correctChoiceId: 'a',
    explanation: '만나다 is a verb, so add 거나: 만나거나.',
  }),
  make({
    id: 'ch41-q009', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '점심에 김밥(          ) 라면을 먹을까요?' },
    choices: ['거나', '나', '이거나', '이나'], correctChoiceId: 'd',
    explanation: '김밥 is a noun ending in a consonant, so add 이나.',
  }),
  make({
    id: 'ch41-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '버스에서는 음악을 (          ) 자요.' },
    choices: ['들거나', '들으거나', '듣거나', '듣이나'], correctChoiceId: 'c',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays before 거나: 듣거나.',
  }),
  make({
    id: 'ch41-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 스트레스가 쌓이면 어떻게 해요?\n나: (          )' },
    choices: ['운동하거나 노래방에 가요.', '스트레스가 많거나 없어요.', '어제 노래방에 갔어요.', '운동이나 싫어해요.'], correctChoiceId: 'a',
    explanation: 'The question asks what the person usually does. Two choices joined with 거나 answer it.',
  }),
  make({
    id: 'ch41-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['주말에 산책이거나 해요.', '머리가 아프거나 열이 나면 말하세요.', '커피거나 차를 마셔요.', '어제 청소했거나 쉬어요.'], correctChoiceId: 'b',
    explanation: '아프거나 열이 나면 is right. With nouns, use 산책이나 and 커피나. The last sentence mixes past and present.',
  }),
  make({
    id: 'ch41-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“면”의 뜻을 고르십시오.',
    choices: ['wool', 'silk', 'cotton', 'nylon'], correctChoiceId: 'c',
    explanation: '면 is cotton. It is a natural fiber.',
  }),
  make({
    id: 'ch41-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“엉키다”의 뜻을 고르십시오.',
    choices: ['to dry', 'to stir', 'to bleach', 'to tangle'], correctChoiceId: 'd',
    explanation: '엉키다 is to get tangled, like long hair or string.',
  }),
  make({
    id: 'ch41-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“제거하다”의 뜻을 고르십시오.',
    choices: ['to remove', 'to dye', 'to spread', 'to hurry'], correctChoiceId: 'a',
    explanation: '제거하다 is to take something away completely.',
  }),
  make({
    id: 'ch41-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '커피에 설탕을 넣고 숟가락으로 잘 (          ) 주세요.' },
    choices: ['말려', '저어', '펴', '표백해'], correctChoiceId: 'b',
    explanation: 'You stir coffee with a spoon: 젓다 → 저어.',
  }),
  make({
    id: 'ch41-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 비를 맞아서 옷이 다 젖었어요.\n나: 그럼 빨리 옷을 (          ).' },
    choices: ['염색하세요', '저으세요', '말리세요', '섞으세요'], correctChoiceId: 'c',
    explanation: 'Wet clothes need to be dried: 말리다.',
  }),
  make({
    id: 'ch41-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 영화가 몇 시에 시작해요?\n나: 십 분 후에 시작해요. 우리 좀 (          ).' },
    choices: ['엉킵시다', '서두릅시다', '세척합시다', '제거합시다'], correctChoiceId: 'b',
    explanation: 'There are only ten minutes left, so they should hurry: 서두르다.',
  }),
  make({
    id: 'ch41-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 셔츠는 면 100%입니다. 뜨거운 물로 세탁하면 작아질 수 있으니까 찬물로 세탁하세요. 색이 진한 옷은 흰옷과 같이 세탁하지 마세요. 세탁한 후에는 바람이 잘 통하는 곳에서 말리세요.' },
    choices: ['찬물로 세탁해야 합니다.', '합성 섬유로 만들었습니다.', '흰옷과 같이 세탁해도 됩니다.', '햇빛에서 말려야 합니다.'], correctChoiceId: 'a',
    explanation: '찬물로 세탁하세요: wash it in cold water, because hot water can shrink it.',
  }),
  make({
    id: 'ch41-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '안경을 (          ) 글씨가 잘 보여요.' },
    choices: ['쓰야', '쓰어야', '쓰면야', '써야'], correctChoiceId: 'd',
    explanation: 'In 쓰다, ㅡ drops before 어: 써야.',
  }),
  make({
    id: 'ch41-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '물건값이 (          ) 손님이 많이 와요.' },
    choices: ['싸아야', '싼야', '싸야', '싸어야'], correctChoiceId: 'c',
    explanation: '싸다 ends in ㅏ, so 아야 joins it: 싸야.',
  }),
  make({
    id: 'ch41-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '매일 (          ) 듣기를 잘할 수 있어요.' },
    choices: ['듣어야', '들어야', '들아야', '듣아야'], correctChoiceId: 'b',
    explanation: 'ㄷ changes to ㄹ before a vowel, and the vowel is ㅡ: 들어야.',
  }),
  make({
    id: 'ch41-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지금 가면 표를 살 수 있을까요?\n나: 아니요, (          )' },
    choices: ['인터넷으로 예약해야 살 수 있어요.', '예약하지 않아야 살 수 있어요.', '표가 아주 비싸야 사요.', '지금 가야 살 수 있어요.'], correctChoiceId: 'a',
    explanation: '아니요 means that just going there won’t work. The condition is booking online.',
  }),
  make({
    id: 'ch41-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['일이 끝나야 전화하세요.', '열심히 연습하야 이길 수 있어요.', '친구를 돕아야 일이 빨리 끝나요.', '비가 그쳐야 출발할 수 있어요.'], correctChoiceId: 'd',
    explanation: '그쳐야 출발할 수 있어요 is right. 하다 becomes 해야 and 돕다 becomes 도와야. Before an order like 전화하세요, use 끝나면.',
  }),
  make({
    id: 'ch41-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: “옷이 날개다”가 무슨 뜻이에요?\n나: (          )' },
    choices: ['옷에 새 그림이 있다는 뜻이에요.', '좋은 옷을 입으면 더 멋있어 보인다는 뜻이에요.', '옷이 너무 가볍다는 뜻이에요.', '옷이 비싸다는 뜻이에요.'], correctChoiceId: 'b',
    explanation: 'The proverb means that good clothes make a person look better.',
  }),
  make({
    id: 'ch41-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 대구에 있는 섬유 공장에서 일합니다. 우리 공장에서는 운동복을 만드는 원단을 생산합니다. 이 원단은 가볍고 빨리 마릅니다. 그래서 다른 나라에서도 주문이 많이 옵니다.' },
    choices: ['공장은 서울에 있습니다.', '공장에서 신발을 만듭니다.', '원단이 가볍고 빨리 마릅니다.', '원단을 한국에서만 팝니다.'], correctChoiceId: 'c',
    explanation: '이 원단은 가볍고 빨리 마릅니다: the fabric is light and dries quickly.',
  }),
  make({
    id: 'ch41-q027', conceptId: 'culture.textile-fashion', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 운동복은 뭐가 좋아요?\n나: (          )' },
    choices: ['빨면 작아져요.', '운동할 때는 못 입어요.', '땀이 나도 빨리 말라요.', '입으면 아주 무거워요.'], correctChoiceId: 'c',
    explanation: 'Functional fabric for sports clothes dries quickly: 빨리 말라요.',
  }),
  make({
    id: 'ch41-q028', conceptId: 'culture.textile-fashion', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '내일은 친구 결혼식입니다. 저는 보통 편한 옷을 입지만 내일은 정장을 입으려고 합니다. 때와 장소에 맞는 옷을 입는 것이 좋다고 생각합니다.' },
    choices: ['내일 편한 옷을 입을 겁니다.', '저는 매일 정장을 입습니다.', '내일 제가 결혼합니다.', '내일 정장을 입을 겁니다.'], correctChoiceId: 'd',
    explanation: '내일은 정장을 입으려고 합니다: the writer plans to wear a suit to the wedding.',
  }),
]
