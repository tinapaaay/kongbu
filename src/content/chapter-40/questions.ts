import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch40')
const words1 = 'vocabulary.mixing-measuring'
const grammar1 = 'grammar.neun-daesine'
const words2 = 'vocabulary.product-defects'
const grammar2 = 'grammar.na-boda'
const culture = 'culture.ecofriendly-energy'

/** Original draft practice; pending teacher review. */
export const chapter40Questions: Question[] = [
  make({
    id: 'ch40-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“줄자”의 뜻을 고르십시오.',
    choices: ['ruler', 'tape measure', 'mixer', 'electronic scale'], correctChoiceId: 'b',
    explanation: '줄자 is a long tape for measuring. 자 is a short ruler.',
  }),
  make({
    id: 'ch40-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“혼합하다”의 뜻을 고르십시오.',
    choices: ['to mix', 'to measure', 'to insert', 'to inspect'], correctChoiceId: 'a',
    explanation: '혼합하다 is to mix things together, like 섞다.',
  }),
  make({
    id: 'ch40-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“비율”의 뜻을 고르십시오.',
    choices: ['width', 'weight', 'additive', 'ratio'], correctChoiceId: 'd',
    explanation: '비율 is a ratio, such as two to one.',
  }),
  make({
    id: 'ch40-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '고기가 몇 킬로그램이에요? (          )로 재 보세요.' },
    choices: ['줄자', '혼합기', '전자 저울', '원재료'], correctChoiceId: 'c',
    explanation: 'Kilograms are weight, so you use a scale: 전자 저울.',
  }),
  make({
    id: 'ch40-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 종이는 가로가 20cm, (          )가 30cm예요.' },
    choices: ['무게', '세로', '비율', '온도'], correctChoiceId: 'b',
    explanation: '가로 is the width, and 세로 is the length from top to bottom.',
  }),
  make({
    id: 'ch40-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 새 침대가 방에 들어갈까요?\n나: 먼저 침대하고 방의 (          ).' },
    choices: ['길이를 재 봅시다', '무게를 재 봅시다', '온도를 재 봅시다', '비율을 바꿉시다'], correctChoiceId: 'a',
    explanation: 'To know whether a bed fits, you measure the length: 길이를 재다.',
  }),
  make({
    id: 'ch40-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '빵을 만들 때는 비율이 중요합니다. 먼저 저울로 밀가루 500그램을 잽니다. 그다음에 물 300그램과 소금을 넣고 십 분 동안 섞습니다. 물을 많이 넣으면 빵이 맛이 없습니다.' },
    choices: ['밀가루를 300그램 넣습니다.', '한 시간 동안 섞습니다.', '물을 많이 넣으면 더 맛있습니다.', '저울로 밀가루의 무게를 잽니다.'], correctChoiceId: 'd',
    explanation: '저울로 밀가루 500그램을 잽니다: you weigh the flour with a scale.',
  }),
  make({
    id: 'ch40-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 버스를 (          ) 대신에 자전거를 탔어요.' },
    choices: ['탄', '탈', '타는', '타기'], correctChoiceId: 'c',
    explanation: 'Use the stem and 는 before 대신에: 타는 대신에.',
  }),
  make({
    id: 'ch40-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '케이크를 직접 (          ) 대신에 가게에서 샀어요.' },
    choices: ['만들는', '만드는', '만들기', '만들'], correctChoiceId: 'b',
    explanation: '만들다 ends in ㄹ. ㄹ drops before 는: 만드는 대신에.',
  }),
  make({
    id: 'ch40-q010', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 커피 (          ) 차를 마실게요.' },
    choices: ['대신에', '는 대신에', '인 대신에', '하는 대신에'], correctChoiceId: 'a',
    explanation: '커피 is a noun, so just add 대신에.',
  }),
  make({
    id: 'ch40-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 주말에 영화관에 갈 거예요?\n나: 아니요, 이번에는 (          )' },
    choices: ['영화관에 가는 대신에 표를 샀어요.', '집에서 쉬는 대신에 집에 있을 거예요.', '영화관에서 영화를 볼 거예요.', '영화관에 가는 대신에 집에서 볼 거예요.'], correctChoiceId: 'd',
    explanation: '아니요 means not going to the movie theater. Watching at home is the other choice.',
  }),
  make({
    id: 'ch40-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['쌀 는 대신에 빵을 샀어요.', '전화한 대신에 문자를 보낼 거예요.', '운전하는 대신에 지하철을 타요.', '먹기 대신에 마셔요.'], correctChoiceId: 'c',
    explanation: '운전하는 대신에 is right. The others should be 쌀 대신에, 전화하는 대신에, and 먹는 대신에.',
  }),
  make({
    id: 'ch40-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“원인”의 뜻을 고르십시오.',
    choices: ['surface', 'cause', 'pressure', 'product'], correctChoiceId: 'b',
    explanation: '원인 is the cause: why something happened.',
  }),
  make({
    id: 'ch40-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“휘다”의 뜻을 고르십시오.',
    choices: ['to bend, to be bent', 'to break', 'to inspect', 'to take a look'], correctChoiceId: 'a',
    explanation: '휘다 is to bend. The shape is no longer straight.',
  }),
  make({
    id: 'ch40-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“불량품”의 뜻을 고르십시오.',
    choices: ['raw material', 'additive', 'surface', 'defective product'], correctChoiceId: 'd',
    explanation: '불량품 is a product with something wrong with it.',
  }),
  make({
    id: 'ch40-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방이 너무 더워요. 에어컨 온도를 좀 (          ).' },
    choices: ['높여 주세요', '살펴 주세요', '낮춰 주세요', '깨 주세요'], correctChoiceId: 'c',
    explanation: 'If the room is too hot, you lower the temperature: 온도를 낮추다.',
  }),
  make({
    id: 'ch40-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 산 컵에 검은 점이 있어요.\n나: 죄송합니다. (          )이네요. 새것으로 바꿔 드리겠습니다.' },
    choices: ['원재료', '불량품', '압력', '조치'], correctChoiceId: 'b',
    explanation: 'A new cup with a black spot is a defective product, so the shop replaces it.',
  }),
  make({
    id: 'ch40-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 기계에서 연기가 나요!\n나: 위험해요. 빨리 (          ).' },
    choices: ['작동을 중지하세요', '온도를 높이세요', '제품을 만드세요', '비율을 재세요'], correctChoiceId: 'a',
    explanation: 'Smoke is a danger sign, so stop the machine: 작동을 중지하다.',
  }),
  make({
    id: 'ch40-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘 만든 제품 이백 개를 검사했습니다. 백구십 개는 괜찮았지만 열 개는 표면에 검은 줄이 있었습니다. 원인을 찾아보니까 기계 안이 더러웠습니다. 그래서 기계를 청소했습니다.' },
    choices: ['제품이 모두 불량이었습니다.', '제품이 깨져 있었습니다.', '아직 원인을 모릅니다.', '기계가 더러워서 불량품이 나왔습니다.'], correctChoiceId: 'd',
    explanation: '기계 안이 더러웠습니다 is the cause of the ten defective products.',
  }),
  make({
    id: 'ch40-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아기가 조용하네요. (          ) 봐요.' },
    choices: ['자는가', '잔가', '자나', '자은가'], correctChoiceId: 'c',
    explanation: '자다 is a verb, so add 나: 자나 봐요.',
  }),
  make({
    id: 'ch40-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진 씨가 물을 많이 마셔요. 음식이 (          ) 봐요.' },
    choices: ['맵은가', '매운가', '맵는가', '매우나'], correctChoiceId: 'b',
    explanation: '맵다 is an adjective. ㅂ changes to 우 and ㄴ가 is added: 매운가 봐요.',
  }),
  make({
    id: 'ch40-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '길이 다 젖었네요. 어젯밤에 비가 (          ) 봐요.' },
    choices: ['왔나', '온가', '왔은가', '올가'], correctChoiceId: 'a',
    explanation: '어젯밤에 is past, so use 왔나 봐요.',
  }),
  make({
    id: 'ch40-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 민호 씨가 계속 웃고 있네요.\n나: 네, (          )' },
    choices: ['저는 기분이 좋은가 봐요.', '민호 씨는 슬픈가 봐요.', '민호 씨가 울었나 봐요.', '좋은 일이 있나 봐요.'], correctChoiceId: 'd',
    explanation: 'Minho’s smile is the sign. The guess is that something good happened.',
  }),
  make({
    id: 'ch40-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저 식당은 비싸나 봐요.', '동생이 피곤하나 봐요.', '이 가방이 무거운가 봐요.', '밖이 추우나 봐요.'], correctChoiceId: 'c',
    explanation: '무거운가 봐요 is right. These are all adjectives, so the others should be 비싼가, 피곤한가, and 추운가.',
  }),
  make({
    id: 'ch40-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 공장 지붕에는 태양광 시설이 있습니다. 낮에 햇빛으로 전기를 만들어서 공장에서 사용합니다. 비가 오는 날에는 전기를 많이 만들 수 없습니다. 하지만 전기 요금이 많이 줄었습니다.' },
    choices: ['비가 오면 전기를 더 많이 만듭니다.', '햇빛으로 전기를 만듭니다.', '전기 요금이 올랐습니다.', '밤에 전기를 만듭니다.'], correctChoiceId: 'b',
    explanation: '햇빛으로 전기를 만들어서: the factory makes electricity from sunlight.',
  }),
  make({
    id: 'ch40-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회사에서 에너지를 아끼고 싶어요. 어떻게 하면 돼요?\n나: (          )' },
    choices: ['안 쓰는 기계와 불을 끄세요.', '에어컨을 켜고 창문을 여세요.', '밤에도 불을 켜 놓으세요.', '온도를 많이 낮추세요.'], correctChoiceId: 'a',
    explanation: 'Turning off machines and lights that are not in use saves energy.',
  }),
  make({
    id: 'ch40-q027', conceptId: 'culture.ecofriendly-energy', format: 'vocabulary', difficulty: 1,
    prompt: '바람으로 만드는 에너지는 무엇입니까?',
    choices: ['풍력', '태양광', '수력', '지열'], correctChoiceId: 'a',
    explanation: '풍력 is wind energy. 태양광 comes from sunlight, 수력 from water and 지열 from heat inside the Earth.',
  }),
  make({
    id: 'ch40-q028', conceptId: 'culture.ecofriendly-energy', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 회사는 이제 종이컵을 쓰지 않습니다. 직원들은 자기 컵을 가지고 옵니다. 마지막에 퇴근하는 사람은 불을 모두 끕니다. 그래서 쓰레기와 전기 요금이 줄었습니다.' },
    choices: ['회사에서 종이컵을 씁니다.', '전기 요금이 줄었습니다.', '퇴근할 때 불을 켜 놓습니다.', '쓰레기가 더 많아졌습니다.'], correctChoiceId: 'b',
    explanation: '쓰레기와 전기 요금이 줄었습니다: both the trash and the electricity bill went down.',
  }),
]
