import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch39')
const words1 = 'vocabulary.metalwork-tools'
const grammar1 = 'grammar.eurago-hada'
const words2 = 'vocabulary.cutting-welding'
const grammar2 = 'grammar.gi-jeone'
const culture = 'culture.grinder-safety'

/** Original draft practice; pending teacher review. */
export const chapter39Questions: Question[] = [
  make({
    id: 'ch39-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“망치”의 뜻을 고르십시오.',
    choices: ['hammer', 'file', 'chisel', 'vise'], correctChoiceId: 'a',
    explanation: '망치 is a hammer. You use it to drive in nails.',
  }),
  make({
    id: 'ch39-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“금을 긋다”의 뜻을 고르십시오.',
    choices: ['to cut a pipe', 'to smooth a hole', 'to draw a line', 'to chisel stone'], correctChoiceId: 'c',
    explanation: '금 is a line, and 긋다 is to draw it.',
  }),
  make({
    id: 'ch39-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“쇠톱”의 뜻을 고르십시오.',
    choices: ['electric drill', 'hacksaw', 'reamer', 'hammer'], correctChoiceId: 'b',
    explanation: '쇠톱 is a saw for cutting metal. 쇠 is metal or iron.',
  }),
  make({
    id: 'ch39-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '시계를 걸고 싶어요. 벽에 (          )을 박아 주세요.' },
    choices: ['돌', '금', '줄', '못'], correctChoiceId: 'd',
    explanation: 'You hammer a nail into the wall to hang a clock: 못을 박다.',
  }),
  make({
    id: 'ch39-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '나무가 자꾸 움직여서 자를 수 없어요. 먼저 바이스로 (          ).' },
    choices: ['고정하세요', '쪼세요', '다듬으세요', '깎으세요'], correctChoiceId: 'a',
    explanation: 'A vise holds something still: 고정하다.',
  }),
  make({
    id: 'ch39-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 구멍이 매끄럽지 않아요.\n나: 그럼 리머로 구멍을 (          ).' },
    choices: ['박으세요', '자르세요', '다듬으세요', '고정하세요'], correctChoiceId: 'c',
    explanation: 'A reamer makes a hole smooth: 구멍을 다듬다.',
  }),
  make({
    id: 'ch39-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘은 나무로 작은 책상을 만들었습니다. 먼저 자를 곳에 금을 긋고 나무를 잘랐습니다. 그리고 못을 박아서 조립했습니다. 마지막으로 파란색 페인트를 칠했습니다.' },
    choices: ['책상을 가게에서 샀습니다.', '나무를 자르기 전에 금을 그었습니다.', '못은 사용하지 않았습니다.', '페인트를 먼저 칠했습니다.'], correctChoiceId: 'b',
    explanation: '먼저 자를 곳에 금을 긋고 나무를 잘랐습니다: the line comes before the cutting.',
  }),
  make({
    id: 'ch39-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '반장님이 저한테 여기에 (          ) 했어요.' },
    choices: ['앉라고', '앉는라고', '앉아라고', '앉으라고'], correctChoiceId: 'd',
    explanation: '앉다 ends in a consonant, so add 으라고: 앉으라고 했어요.',
  }),
  make({
    id: 'ch39-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '선생님이 이 노래를 매일 (          ) 했어요.' },
    choices: ['들으라고', '듣으라고', '듣라고', '들라고'], correctChoiceId: 'a',
    explanation: 'In 듣다, ㄷ changes to ㄹ before 으: 들으라고 했어요.',
  }),
  make({
    id: 'ch39-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '반장님: “늦지 마세요.”\n→ 반장님이 (          ) 하셨어요.' },
    choices: ['늦으라고', '늦지 않는다고', '늦지 말라고', '늦지 말자고'], correctChoiceId: 'c',
    explanation: 'An order not to do something is reported with -지 말라고: 늦지 말라고 하셨어요.',
  }),
  make({
    id: 'ch39-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 의사 선생님이 뭐라고 하셨어요?\n나: (          )' },
    choices: ['의사 선생님은 친절해요.', '약을 먹고 푹 쉬라고 하셨어요.', '저는 병원에 갔어요.', '같이 약을 먹자고 했어요.'], correctChoiceId: 'b',
    explanation: 'A doctor gives instructions, so the reply uses -(으)라고 하셨어요.',
  }),
  make({
    id: 'ch39-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['엄마가 문을 열으라고 했어요.', '형이 빨리 오으라고 했어요.', '누나가 책을 읽라고 했어요.', '친구가 잠깐 기다리라고 했어요.'], correctChoiceId: 'd',
    explanation: '기다리라고 했어요 is right. The others should be 열라고, 오라고, and 읽으라고.',
  }),
  make({
    id: 'ch39-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“얇다”의 뜻을 고르십시오.',
    choices: ['to be thin', 'to be thick', 'to be slow', 'to be strong'], correctChoiceId: 'a',
    explanation: '얇다 is to be thin, like paper. The opposite is 두껍다.',
  }),
  make({
    id: 'ch39-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“소화기”의 뜻을 고르십시오.',
    choices: ['welding rod', 'regulator', 'fire extinguisher', 'torch'], correctChoiceId: 'c',
    explanation: '소화기 is used to put out a fire.',
  }),
  make({
    id: 'ch39-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“용접하다”의 뜻을 고르십시오.',
    choices: ['to cut', 'to weld', 'to prepare', 'to leak'], correctChoiceId: 'b',
    explanation: '용접하다 is to join metal by melting it.',
  }),
  make({
    id: 'ch39-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '추우니까 (          ) 옷을 입으세요.' },
    choices: ['얇은', '가는', '느린', '두꺼운'], correctChoiceId: 'd',
    explanation: 'In cold weather you wear thick clothes: 두꺼운 옷.',
  }),
  make({
    id: 'ch39-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이상한 냄새가 나요.\n나: 가스가 (          ) 것 같아요. 빨리 창문을 여세요.' },
    choices: ['새는', '튀는', '굵은', '빠른'], correctChoiceId: 'a',
    explanation: 'A strange smell can mean that gas is leaking: 가스가 새다.',
  }),
  make({
    id: 'ch39-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고기가 다 타겠어요!\n나: 불꽃이 너무 세네요. 불을 좀 (          ).' },
    choices: ['새세요', '용접하세요', '조절하세요', '튀세요'], correctChoiceId: 'c',
    explanation: 'The flame is too strong, so it has to be adjusted: 조절하다.',
  }),
  make({
    id: 'ch39-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '용접 작업장에는 종이나 기름을 두면 안 됩니다. 불꽃이 튀면 불이 날 수 있습니다. 소화기는 문 오른쪽에 있습니다. 모든 직원은 소화기 사용 방법을 알아야 합니다.' },
    choices: ['작업장에 종이를 많이 둡니다.', '소화기가 문 옆에 있습니다.', '소화기는 반장님만 사용합니다.', '기름은 작업장에 두어도 됩니다.'], correctChoiceId: 'b',
    explanation: '소화기는 문 오른쪽에 있습니다: the fire extinguisher is beside the door.',
  }),
  make({
    id: 'ch39-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 전에 손을 씻으세요.' },
    choices: ['먹은', '먹는', '먹을', '먹기'], correctChoiceId: 'd',
    explanation: 'Before 전에, use the stem and 기: 먹기 전에.',
  }),
  make({
    id: 'ch39-q021', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 전에 지도를 봤어요.' },
    choices: ['출발하기', '출발해기', '출발한', '출발했기'], correctChoiceId: 'a',
    explanation: 'Add 기 to 하, and don’t use the past before 전에: 출발하기 전에.',
  }),
  make({
    id: 'ch39-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 언제 전화했어요?\n나: 두 시간 (          ) 전화했어요.' },
    choices: ['기 전에', '후에', '전에', '하기 전에'], correctChoiceId: 'c',
    explanation: 'After an amount of time, 전에 means “ago”: 두 시간 전에.',
  }),
  make({
    id: 'ch39-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 기계를 청소해도 돼요?\n나: 네, 그런데 (          )' },
    choices: ['청소한 후에 전원을 끄세요.', '청소하기 전에 전원을 끄세요.', '전원을 켜고 청소하세요.', '청소하기 전에 버튼을 누르고 켜세요.'], correctChoiceId: 'b',
    explanation: 'For safety, turn the power off before you clean the machine.',
  }),
  make({
    id: 'ch39-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['자는 전에 책을 읽어요.', '어제 나갔기 전에 비가 왔어요.', '수업 기 전에 커피를 마셔요.', '영화를 보기 전에 표를 사요.'], correctChoiceId: 'd',
    explanation: '보기 전에 is right. The others should be 자기 전에, 나가기 전에, and 수업 전에.',
  }),
  make({
    id: 'ch39-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 그라인더를 쓰기 전에 뭘 해야 돼요?\n나: (          )' },
    choices: ['보안경을 쓰고 안전 커버를 확인하세요.', '장갑과 보안경을 벗으세요.', '종이를 옆에 놓으세요.', '안전 커버를 빼세요.'], correctChoiceId: 'a',
    explanation: 'Wear safety goggles and check that the safety cover is on before you use a grinder.',
  }),
  make({
    id: 'ch39-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '그라인더의 날을 바꿀 때는 먼저 전원을 꺼야 합니다. 새 날을 끼운 후에는 단단하게 조여졌는지 확인하세요. 파손된 날은 위험하니까 절대 사용하지 마세요.' },
    choices: ['전원을 켜고 날을 바꿉니다.', '날은 느슨하게 끼웁니다.', '파손된 날을 쓰면 안 됩니다.', '새 날은 확인하지 않아도 됩니다.'], correctChoiceId: 'c',
    explanation: '파손된 날은 위험하니까 절대 사용하지 마세요: never use a damaged disc.',
  }),
  make({
    id: 'ch39-q027', conceptId: 'culture.grinder-safety', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 그라인더에서 불꽃이 많이 나와요.\n나: 불이 날 수 있으니까 (          )' },
    choices: ['종이를 옆에 쌓아 두세요.', '보안경을 벗으세요.', '소화기를 가까이에 두세요.', '안전 커버를 빼세요.'], correctChoiceId: 'c',
    explanation: 'Sparks can start a fire. Clear the area and keep a fire extinguisher (소화기) close by.',
  }),
  make({
    id: 'ch39-q028', conceptId: 'culture.grinder-safety', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '그라인더는 교육을 받은 사람만 써야 합니다. 스위치를 끄고 플러그를 꽂으세요. 날이 걸리면 힘을 주면 안 됩니다. 바로 멈추세요.' },
    choices: ['누구나 그라인더를 쓸 수 있습니다.', '스위치를 켜고 플러그를 꽂습니다.', '날이 걸리면 더 세게 눌러야 합니다.', '날이 걸리면 멈춰야 합니다.'], correctChoiceId: 'd',
    explanation: '힘을 주면 안 됩니다. 바로 멈추세요: don’t force it, stop at once. A stuck disc can kick back.',
  }),
]
