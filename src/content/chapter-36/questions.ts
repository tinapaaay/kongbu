import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch36')
const words1 = 'vocabulary.packaging-loading'
const grammar1 = 'grammar.eun-past-modifier'
const words2 = 'vocabulary.shipment-management'
const grammar2 = 'grammar.get-intention'
const culture = 'culture.korean-trade'

/** Original draft practice; pending teacher review. */
export const chapter36Questions: Question[] = [
  make({
    id: 'ch36-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“묶다”의 뜻을 고르십시오.',
    choices: ['to seal', 'to tie', 'to sort', 'to carry'], correctChoiceId: 'b',
    explanation: '묶다 is to tie something, for example with a rope.',
  }),
  make({
    id: 'ch36-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“깨지다”의 뜻을 고르십시오.',
    choices: ['to rust', 'to fall', 'to break', 'to stack'], correctChoiceId: 'c',
    explanation: '깨지다 is to break, like a glass or a plate.',
  }),
  make({
    id: 'ch36-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“꼼꼼하다”의 뜻을 고르십시오.',
    choices: ['to be dirty', 'to be heavy', 'to be free', 'to be meticulous'], correctChoiceId: 'd',
    explanation: '꼼꼼하다 describes someone who checks every small detail.',
  }),
  make({
    id: 'ch36-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '유리컵은 쉽게 깨져요. 그래서 (          )로 싸야 돼요.' },
    choices: ['완충재', '파렛트', '지게차', '라벨'], correctChoiceId: 'a',
    explanation: 'Cushioning material protects glass: 완충재.',
  }),
  make({
    id: 'ch36-q005', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '상자에 받는 사람 이름하고 주소를 쓴 (          )을 붙이세요.' },
    choices: ['밧줄', '라벨', '테이블', '중량'], correctChoiceId: 'b',
    explanation: 'A label shows the name and address: 라벨을 붙이다.',
  }),
  make({
    id: 'ch36-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 옷들을 어떻게 정리할까요?\n나: 크기별로 (          ). 작은 옷은 왼쪽, 큰 옷은 오른쪽에 두세요.' },
    choices: ['밀봉해 주세요', '버려 주세요', '분류해 주세요', '운송해 주세요'], correctChoiceId: 'c',
    explanation: 'Putting small clothes on one side and large ones on the other is sorting: 분류하다.',
  }),
  make({
    id: 'ch36-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '먼저 접시를 한 장씩 종이로 쌉니다. 그다음에 상자에 넣고 빈 곳에 완충재를 넣습니다. 마지막으로 상자를 밀봉하고 “깨지기 쉬움”이라고 씁니다. 상자는 두 개까지만 쌓아야 합니다.' },
    choices: ['접시를 싸지 않고 넣습니다.', '상자를 네 개까지 쌓아도 됩니다.', '완충재는 필요 없습니다.', '상자를 밀봉한 후에 글씨를 씁니다.'], correctChoiceId: 'd',
    explanation: '상자를 밀봉하고 … 씁니다: you seal the box, then write on it. Only two boxes may be stacked.',
  }),
  make({
    id: 'ch36-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지난주에 (          ) 신발이 벌써 더러워졌어요.' },
    choices: ['산', '살', '사는', '사은'], correctChoiceId: 'a',
    explanation: '지난주에 shows that the buying is finished: 산 신발.',
  }),
  make({
    id: 'ch36-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아침에 라디오에서 (          ) 노래를 또 듣고 싶어요.' },
    choices: ['듣은', '들은', '들을', '듣는'], correctChoiceId: 'b',
    explanation: 'It was heard this morning. ㄷ changes to ㄹ before 은: 들은 노래.',
  }),
  make({
    id: 'ch36-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이건 제가 어제 (          ) 케이크예요. 한번 드셔 보세요.' },
    choices: ['만들은', '만들', '만든', '만드은'], correctChoiceId: 'c',
    explanation: '만들다 ends in ㄹ. ㄹ drops and ㄴ is added: 만든 케이크.',
  }),
  make({
    id: 'ch36-q011', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 저한테 책을 줬어요.\n→ 이건 친구가 저한테 (          ) 책이에요.' },
    choices: ['주는', '줄', '줬는', '준'], correctChoiceId: 'd',
    explanation: '줬어요 is past, so before a noun use 준: 준 책.',
  }),
  make({
    id: 'ch36-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 본 드라마가 재미있었어요.', '내일 만난 사람은 수진 씨예요.', '아까 먹을 빵이 맛있었어요.', '작년에 찍는 사진이에요.'], correctChoiceId: 'a',
    explanation: '어제 본 드라마 is right. The others should be 내일 만날, 아까 먹은, and 작년에 찍은.',
  }),
  make({
    id: 'ch36-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“싣다”의 뜻을 고르십시오.',
    choices: ['to unload', 'to load', 'to inspect', 'to tie'], correctChoiceId: 'b',
    explanation: '싣다 is to load things onto a truck. 내리다 is to unload them.',
  }),
  make({
    id: 'ch36-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“수량”의 뜻을 고르십시오.',
    choices: ['weight', 'size', 'quantity', 'rope'], correctChoiceId: 'c',
    explanation: '수량 is how many there are. 중량 is how heavy something is.',
  }),
  make({
    id: 'ch36-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“검수하다”의 뜻을 고르십시오.',
    choices: ['to receive', 'to deliver', 'to transport', 'to inspect'], correctChoiceId: 'd',
    explanation: '검수하다 is to check goods for the right number and quality.',
  }),
  make({
    id: 'ch36-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '물건이 아주 무거워요. 사람이 들 수 없으니까 (          )로 옮기세요.' },
    choices: ['지게차', '밧줄', '방청지', '라벨'], correctChoiceId: 'a',
    explanation: 'A forklift lifts things too heavy for people: 지게차.',
  }),
  make({
    id: 'ch36-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 트럭이 도착했어요. 새 자재가 왔어요.\n나: 그럼 먼저 자재를 (          ) 창고에 넣읍시다.' },
    choices: ['출하해서', '내려서', '납품해서', '밀봉해서'], correctChoiceId: 'b',
    explanation: 'The materials arrived by truck, so they must be unloaded first: 내려서.',
  }),
  make({
    id: 'ch36-q018', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '높은 곳에 있는 물건이 (          ) 수 있으니까 조심하세요.' },
    choices: ['맞출', '수고할', '떨어질', '검수할'], correctChoiceId: 'c',
    explanation: 'Something high up can fall: 떨어지다.',
  }),
  make({
    id: 'ch36-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘 출하할 상자는 모두 팔십 개입니다. 그런데 지금 칠십오 개만 준비되었습니다. 트럭은 네 시에 옵니다. 그래서 세 시까지 다섯 개를 더 포장해야 합니다.' },
    choices: ['상자가 모두 준비되었습니다.', '트럭은 세 시에 옵니다.', '오늘 상자 칠십오 개를 출하합니다.', '상자를 다섯 개 더 포장해야 합니다.'], correctChoiceId: 'd',
    explanation: '다섯 개를 더 포장해야 합니다: five more boxes must be packed before the truck comes.',
  }),
  make({
    id: 'ch36-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '반장님: 누가 창문을 닫을까요?\n직원: 제가 (          ).' },
    choices: ['닫겠습니다', '닫아겠습니다', '닫는겠습니다', '닫으겠습니다'], correctChoiceId: 'a',
    explanation: 'Add 겠습니다 straight to the stem 닫: 닫겠습니다.',
  }),
  make({
    id: 'ch36-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일 아침에 다시 (          ).' },
    choices: ['전화해겠습니다', '전화하겠습니다', '전화할겠습니다', '전화한겠습니다'], correctChoiceId: 'b',
    explanation: 'Add 겠습니다 to 하, not 해: 전화하겠습니다.',
  }),
  make({
    id: 'ch36-q022', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저는 어제 다섯 시간 동안 걸었어요.\n나: (          )' },
    choices: ['제가 걷겠습니다.', '내일 걷겠어요.', '다리가 아프겠어요.', '걷지 않겠습니다.'], correctChoiceId: 'c',
    explanation: '-겠어요 is a guess here: after five hours of walking, your legs must hurt.',
  }),
  make({
    id: 'ch36-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 다음부터는 늦지 마세요.\n나: (          )' },
    choices: ['네, 늦겠습니다.', '네, 늦었겠어요.', '아니요, 안 늦었어요.', '네, 일찍 오겠습니다.'], correctChoiceId: 'd',
    explanation: 'The reply promises to come early next time: 일찍 오겠습니다.',
  }),
  make({
    id: 'ch36-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['잘 듣겠습니다.', '제가 돕으겠습니다.', '문을 여겠습니다.', '빨리 먹어겠습니다.'], correctChoiceId: 'a',
    explanation: '듣겠습니다 is right. The others should be 돕겠습니다, 열겠습니다, and 먹겠습니다.',
  }),
  make({
    id: 'ch36-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '한국은 석유가 나지 않아서 다른 나라에서 사 옵니다. 그리고 자동차와 배, 스마트폰을 만들어서 다른 나라에 팝니다. 그래서 큰 항구에는 언제나 컨테이너가 많습니다.' },
    choices: ['한국은 석유를 다른 나라에 팝니다.', '한국은 자동차를 만들어서 팝니다.', '한국 항구에는 컨테이너가 없습니다.', '한국은 배를 만들지 않습니다.'], correctChoiceId: 'b',
    explanation: '자동차와 배, 스마트폰을 만들어서 다른 나라에 팝니다: Korea makes and sells cars abroad.',
  }),
  make({
    id: 'ch36-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국은 다른 나라에 뭘 많이 팔아요?\n나: (          )' },
    choices: ['석유를 많이 사 와요.', '바나나를 많이 키워요.', '반도체하고 자동차를 많이 팔아요.', '한국 물건은 비싸요.'], correctChoiceId: 'c',
    explanation: 'The question asks what Korea sells abroad. Semiconductors and cars are main exports.',
  }),
  make({
    id: 'ch36-q027', conceptId: 'culture.korean-trade', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 상자는 왜 이렇게 튼튼하게 포장해요?\n나: (          )' },
    choices: ['배로 오랫동안 가야 하기 때문이에요.', '오늘 버릴 상자이기 때문이에요.', '안에 아무것도 없기 때문이에요.', '포장 일이 재미없기 때문이에요.'], correctChoiceId: 'a',
    explanation: 'Exports can travel for weeks by ship, so strong packing protects them.',
  }),
  make({
    id: 'ch36-q028', conceptId: 'culture.korean-trade', format: 'vocabulary', difficulty: 1,
    prompt: '다른 나라의 물건을 사서 들여오는 것은 무엇입니까?',
    choices: ['수출', '수입', '생산', '포장'], correctChoiceId: 'b',
    explanation: '수입 is importing. 수출, selling to other countries, is exporting.',
  }),
]
