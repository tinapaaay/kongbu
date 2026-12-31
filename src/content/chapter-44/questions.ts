import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch44')
const words1 = 'vocabulary.dredging'
const grammar1 = 'grammar.ayaget'
const words2 = 'vocabulary.water-sewage-works'
const grammar2 = 'grammar.dorok'
const culture = 'culture.large-scale-projects'

/** Original draft practice; pending teacher review. */
export const chapter44Questions: Question[] = [
  make({
    id: 'ch44-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“흐르다”의 뜻을 고르십시오.',
    choices: ['to flow', 'to divide', 'to harden', 'to postpone'], correctChoiceId: 'a',
    explanation: '흐르다 is to flow, like water in a river.',
  }),
  make({
    id: 'ch44-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“딱딱하다”의 뜻을 고르십시오.',
    choices: ['to be soft', 'to be wet', 'to be hard', 'to be deep'], correctChoiceId: 'c',
    explanation: '딱딱하다 is to be hard. The opposite is 부드럽다.',
  }),
  make({
    id: 'ch44-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“나누다”의 뜻을 고르십시오.',
    choices: ['to pile up', 'to divide', 'to drain', 'to spray'], correctChoiceId: 'b',
    explanation: '나누다 is to divide something into parts.',
  }),
  make({
    id: 'ch44-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '비가 많이 와서 등산을 다음 주로 (          ).' },
    choices: ['흘렀어요', '쌓였어요', '굳었어요', '미뤘어요'], correctChoiceId: 'd',
    explanation: 'The hike was moved to next week, so it was postponed: 미루다.',
  }),
  make({
    id: 'ch44-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '일주일 동안 청소를 안 해서 책상에 먼지가 많이 (          ).' },
    choices: ['쌓였어요', '나눴어요', '흘렀어요', '뺐어요'], correctChoiceId: 'a',
    explanation: 'Dust piles up when you don’t clean: 쌓이다.',
  }),
  make({
    id: 'ch44-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 할머니께서 이가 아프셔서 고기를 못 드세요.\n나: 그럼 (          ) 음식을 준비할게요.' },
    choices: ['딱딱한', '고압', '부드러운', '굳은'], correctChoiceId: 'c',
    explanation: 'Someone whose teeth hurt needs soft food: 부드러운 음식.',
  }),
  make({
    id: 'ch44-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '내일 수영장 청소를 합니다. 아침에 물을 모두 뺀 후에 바닥을 닦겠습니다. 오후에는 고압 호스로 벽을 씻고 물을 다시 채우겠습니다. 내일은 수영장을 이용할 수 없습니다.' },
    choices: ['오늘 수영장을 청소합니다.', '물을 뺀 후에 바닥을 닦습니다.', '아침에 물을 채웁니다.', '내일 오후에 수영할 수 있습니다.'], correctChoiceId: 'b',
    explanation: '물을 모두 뺀 후에 바닥을 닦겠습니다: drain the water first, then clean the floor.',
  }),
  make({
    id: 'ch44-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '집에 쌀이 없네요. 쌀을 (          ).' },
    choices: ['사여야겠어요', '사겠어야요', '살아야겠어요', '사야겠어요'], correctChoiceId: 'd',
    explanation: '사 and 아 join into one: 사야겠어요.',
  }),
  make({
    id: 'ch44-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '글씨가 잘 안 보여요. 안경을 (          ).' },
    choices: ['써야겠어요', '쓰어야겠어요', '쓰야겠어요', '싸야겠어요'], correctChoiceId: 'a',
    explanation: 'In 쓰다, ㅡ drops before 어: 써야겠어요.',
  }),
  make({
    id: 'ch44-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 이사 때문에 힘들어하네요. 제가 (          ).' },
    choices: ['돕아야겠어요', '도우야겠어요', '도와야겠어요', '도워야겠어요'], correctChoiceId: 'c',
    explanation: '돕다 changes to 도와: 도와야겠어요.',
  }),
  make({
    id: 'ch44-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일 아침에 아주 춥다고 해요.\n나: 그래요? (          )' },
    choices: ['그래서 어제 추웠어요.', '두꺼운 옷을 입어야겠네요.', '추워야겠네요.', '옷이 아주 비싸네요.'], correctChoiceId: 'b',
    explanation: 'After hearing about the cold, the speaker decides to wear warm clothes.',
  }),
  make({
    id: 'ch44-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['내일은 일찍 일어나야겠어요.', '목이 말라서 물을 마시야겠어요.', '친구한테 전화하어야겠어요.', '노래를 듣어야겠어요.'], correctChoiceId: 'a',
    explanation: '일어나야겠어요 is right. The others should be 마셔야겠어요, 전화해야겠어요, and 들어야겠어요.',
  }),
  make({
    id: 'ch44-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“너비”의 뜻을 고르십시오.',
    choices: ['height', 'weight', 'depth', 'width'], correctChoiceId: 'd',
    explanation: '너비 is width: how wide something is from side to side.',
  }),
  make({
    id: 'ch44-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“누수가 발생하다”의 뜻을 고르십시오.',
    choices: ['to have cracks', 'to be in place', 'to have leaks', 'to have progressed'], correctChoiceId: 'c',
    explanation: '누수 is a water leak, for example from a pipe.',
  }),
  make({
    id: 'ch44-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“다지다”의 뜻을 고르십시오.',
    choices: ['to dig', 'to compact', 'to connect', 'to pile'], correctChoiceId: 'b',
    explanation: '다지다 is to press something down until it is firm.',
  }),
  make({
    id: 'ch44-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '가위를 쓴 후에는 (          )에 놓으세요. 그래야 다음 사람이 찾을 수 있어요.' },
    choices: ['제자리', '주위', '너비', '균열'], correctChoiceId: 'a',
    explanation: 'You put things back where they belong: 제자리.',
  }),
  make({
    id: 'ch44-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 벽에 (          )이 생겼어요.\n나: 위험할 수 있으니까 바로 신고합시다.' },
    choices: ['호스', '관', '너비', '균열'], correctChoiceId: 'd',
    explanation: 'A crack in a wall can be dangerous: 균열이 생기다.',
  }),
  make({
    id: 'ch44-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 물병에 물이 없네요.\n나: 정수기에서 물을 (          ) 올게요.' },
    choices: ['다져', '파', '채워', '깎아'], correctChoiceId: 'c',
    explanation: 'An empty bottle is filled up with water: 채우다.',
  }),
  make({
    id: 'ch44-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 동네 수도관이 오래되어서 새 관으로 교체합니다. 공사는 수요일 오전 아홉 시부터 오후 세 시까지 합니다. 그 시간에는 물이 나오지 않으니까 미리 물을 받아 놓으세요.' },
    choices: ['수도관이 새것입니다.', '수요일 오전에 물이 안 나옵니다.', '공사는 하루 종일 합니다.', '물을 받아 놓지 않아도 됩니다.'], correctChoiceId: 'b',
    explanation: 'There is no water while they work, from 9 a.m. to 3 p.m. on Wednesday.',
  }),
  make({
    id: 'ch44-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아이가 잘 (          ) 불을 껐어요.' },
    choices: ['자도록', '자는도록', '잘도록', '잔도록'], correctChoiceId: 'a',
    explanation: 'Add 도록 straight to the stem: 자도록.',
  }),
  make({
    id: 'ch44-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '기차 시간에 (          ) 일찍 출발합시다.' },
    choices: ['늦도록 않게', '안 늦은도록', '늦지 말도록', '늦지 않도록'], correctChoiceId: 'd',
    explanation: 'To say “so that something doesn’t happen”, use -지 않도록: 늦지 않도록.',
  }),
  make({
    id: 'ch44-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '누구나 쉽게 (          ) 그림으로 설명했어요.' },
    choices: ['이해하는 수 있도록', '이해할 수 있는도록', '이해할 수 있도록', '이해할 수도록'], correctChoiceId: 'c',
    explanation: '“So that someone can” is -(으)ㄹ 수 있도록: 이해할 수 있도록.',
  }),
  make({
    id: 'ch44-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 바닥에 노란 선을 그렸어요?\n나: (          )' },
    choices: ['선이 노란색이도록 그렸어요.', '사람들이 넘어지지 않도록 그렸어요.', '바닥을 청소하려고 샀어요.', '노란색을 좋아하도록이에요.'], correctChoiceId: 'b',
    explanation: 'The question asks for the purpose: so that people don’t trip.',
  }),
  make({
    id: 'ch44-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['모두 앉을 수 있도록 의자를 더 가져왔어요.', '길을 잃지 도록 지도를 봤어요.', '음식이 상한도록 냉장고에 넣었어요.', '친구가 잘 들을도록 크게 말했어요.'], correctChoiceId: 'a',
    explanation: '앉을 수 있도록 is right. The others should be 잃지 않도록, 상하지 않도록, and 듣도록 or 들을 수 있도록.',
  }),
  make({
    id: 'ch44-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 부산에서 거제까지 어떻게 가요?\n나: (          )' },
    choices: ['비행기로만 갈 수 있어요.', '지하철이 있어요.', '인천대교를 건너면 돼요.', '거가대교를 이용하면 빨리 갈 수 있어요.'], correctChoiceId: 'd',
    explanation: '거가대교 connects Busan and Geoje. 인천대교 is near Incheon airport.',
  }),
  make({
    id: 'ch44-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 다리는 섬과 도시를 연결합니다. 전에는 배를 타고 한 시간쯤 가야 했습니다. 지금은 차로 십오 분이면 갈 수 있습니다. 그래서 섬에 여행 오는 사람이 많아졌습니다.' },
    choices: ['지금도 배로만 갈 수 있습니다.', '차로 한 시간이 걸립니다.', '섬에 가기가 편해졌습니다.', '섬에 오는 사람이 줄었습니다.'], correctChoiceId: 'c',
    explanation: 'The trip changed from an hour by boat to 15 minutes by car, so it is easier to reach the island.',
  }),
  make({
    id: 'ch44-q027', conceptId: 'culture.large-scale-projects', format: 'vocabulary', difficulty: 1,
    prompt: '다음 중 토목 공사로 만드는 것이 아닌 것을 고르십시오.',
    choices: ['옷장', '다리', '도로', '댐'], correctChoiceId: 'a',
    explanation: 'Civil engineering (토목) builds roads, bridges and dams. A closet (옷장) is furniture.',
  }),
  make({
    id: 'ch44-q028', conceptId: 'culture.large-scale-projects', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '인천국제공항은 섬과 섬 사이의 바다를 메워서 만들었습니다. 2009년에는 공항과 송도를 연결하는 인천대교도 생겼습니다. 저는 한국에 온 날 버스를 타고 그 다리를 건넜습니다.' },
    choices: ['공항은 산 위에 만들었습니다.', '인천대교는 공항과 송도를 연결합니다.', '저는 다리를 걸어서 건넜습니다.', '인천대교는 공항보다 먼저 생겼습니다.'], correctChoiceId: 'b',
    explanation: '공항과 송도를 연결하는 인천대교: the bridge links the airport with Songdo.',
  }),
]
