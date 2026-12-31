import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch49')
const words1 = 'vocabulary.tunnel-facilities'
const grammar1 = 'grammar.deon-modifier'
const words2 = 'vocabulary.mining-transport'
const grammar2 = 'grammar.neurago'
const culture = 'culture.connecting-wires'

/** Original draft practice; pending teacher review. */
export const chapter49Questions: Question[] = [
  make({
    id: 'ch49-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“광부”의 뜻을 고르십시오.',
    choices: ['winch', 'coal', 'tunnel', 'miner'], correctChoiceId: 'd',
    explanation: '광부 is a miner: a person who works in a mine.',
  }),
  make({
    id: 'ch49-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“석탄”의 뜻을 고르십시오.',
    choices: ['limestone', 'coal', 'mine cart', 'shaft'], correctChoiceId: 'b',
    explanation: '석탄 is coal. It is burned for heat and power.',
  }),
  make({
    id: 'ch49-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“갱구”의 뜻을 고르십시오.',
    choices: ['tunnel entrance', 'coal washery', 'tippling room', 'horizontal shaft'], correctChoiceId: 'a',
    explanation: '갱구 is the entrance of a tunnel. 구 here means an opening.',
  }),
  make({
    id: 'ch49-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이사하는 날에는 (          )이 부족해서 친구들을 불렀어요.' },
    choices: ['석탄', '갱도', '일손', '인차'], correctChoiceId: 'c',
    explanation: '일손 means people to do the work, so you call friends when you don’t have enough.',
  }),
  make({
    id: 'ch49-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '광부들은 (          )를 타고 일하는 곳까지 들어가요.' },
    choices: ['석회석', '갱구', '선탄장', '인차'], correctChoiceId: 'd',
    explanation: '인차 is the small train that carries people. 광차 carries coal.',
  }),
  make({
    id: 'ch49-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 석탄을 밖으로 어떻게 옮겨요?\n나: (          )에 실어서 옮겨요.' },
    choices: ['광부', '광차', '막장', '갱도'], correctChoiceId: 'b',
    explanation: '광차 is a mine cart. It carries coal and rock.',
  }),
  make({
    id: 'ch49-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 할아버지는 삼십 년 동안 강원도에 있는 탄광에서 일하셨습니다. 매일 아침 갱도로 들어가서 석탄을 캐셨습니다. 지금 그 탄광은 문을 닫고 박물관이 되었습니다. 저는 지난주에 할아버지와 같이 거기에 갔습니다.' },
    choices: ['탄광은 지금 박물관입니다.', '할아버지는 지금도 탄광에서 일하십니다.', '혼자 박물관에 갔습니다.', '할아버지는 석회석을 캐셨습니다.'], correctChoiceId: 'a',
    explanation: '문을 닫고 박물관이 되었습니다: the mine closed and became a museum.',
  }),
  make({
    id: 'ch49-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이건 제가 작년까지 (          ) 휴대폰이에요.' },
    choices: ['쓰는', '쓸', '쓰던', '써던'], correctChoiceId: 'c',
    explanation: '작년까지 means it is no longer in use, so “used to use” fits: 쓰던 휴대폰.',
  }),
  make({
    id: 'ch49-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방금 여기 (          ) 우산이 없어졌어요.' },
    choices: ['있는던', '있던', '있은', '있을'], correctChoiceId: 'b',
    explanation: 'The umbrella was here a moment ago and now it isn’t: 있던 우산.',
  }),
  make({
    id: 'ch49-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '동생이 (          ) 음악을 껐어요.' },
    choices: ['듣던', '들던', '들으던', '듣어던'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣던 음악.',
  }),
  make({
    id: 'ch49-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 빵 버려도 돼요?\n나: 아니요, (          )' },
    choices: ['제가 벌써 다 먹은 빵이에요.', '빵을 살 거예요.', '빵이 맛있던데요.', '제가 먹던 빵이에요. 이따가 먹을 거예요.'], correctChoiceId: 'd',
    explanation: '먹던 빵 is bread that isn’t finished, so the person still wants it.',
  }),
  make({
    id: 'ch49-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 만들는 음식이 남았어요.', '제가 살으던 집이 저기예요.', '아이가 가지고 놀던 공이 여기 있어요.', '아까 읽었는 책을 주세요.'], correctChoiceId: 'c',
    explanation: '가지고 놀던 공 is right. The others should be 만든, 살던, and 읽던 or 읽은.',
  }),
  make({
    id: 'ch49-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“간격”의 뜻을 고르십시오.',
    choices: ['space, interval', 'lump', 'rail', 'rock'], correctChoiceId: 'a',
    explanation: '간격 is the space between two things.',
  }),
  make({
    id: 'ch49-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“덩어리”의 뜻을 고르십시오.',
    choices: ['scraper', 'support', 'lump', 'hole'], correctChoiceId: 'c',
    explanation: '덩어리 is a lump or a big piece of something.',
  }),
  make({
    id: 'ch49-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“발파하다/폭파하다”의 뜻을 고르십시오.',
    choices: ['to lay', 'to blast', 'to scoop up', 'to pick out'], correctChoiceId: 'b',
    explanation: '발파하다 is to blast rock with explosives.',
  }),
  make({
    id: 'ch49-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '돌이 너무 커서 옮길 수 없어요. 망치로 (          ).' },
    choices: ['세웁시다', '깝시다', '설치합시다', '부숩시다'], correctChoiceId: 'd',
    explanation: 'A big rock has to be broken into pieces: 부수다 → 부숩시다.',
  }),
  make({
    id: 'ch49-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '쌀에서 작은 돌을 (          ) 밥을 하세요.' },
    choices: ['골라내고', '깔고', '세우고', '뚫고'], correctChoiceId: 'a',
    explanation: 'You pick the stones out of the rice first: 골라내다.',
  }),
  make({
    id: 'ch49-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 의자를 어떻게 놓을까요?\n나: 앞사람하고 부딪히지 않게 (          )을 넓게 해 주세요.' },
    choices: ['덩어리', '레일', '간격', '구멍'], correctChoiceId: 'c',
    explanation: 'To keep people from bumping into each other, leave wide spaces: 간격.',
  }),
  make({
    id: 'ch49-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '발파 작업을 할 때는 모두 밖으로 나가야 합니다. 발파가 끝난 후에도 바로 들어가면 안 됩니다. 먼지가 없어질 때까지 삼십 분 이상 기다리세요. 반장님이 확인한 후에 들어갈 수 있습니다.' },
    choices: ['발파할 때 안에 있어도 됩니다.', '발파가 끝나면 바로 들어갑니다.', '십 분만 기다리면 됩니다.', '반장님이 먼저 확인합니다.'], correctChoiceId: 'd',
    explanation: '반장님이 확인한 후에 들어갈 수 있습니다: the group leader checks first.',
  }),
  make({
    id: 'ch49-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '게임을 (          ) 숙제를 못 했어요.' },
    choices: ['했느라고', '하느라고', '할느라고', '한느라고'], correctChoiceId: 'b',
    explanation: 'Add 느라고 straight to the stem, and never use the past before it: 하느라고.',
  }),
  make({
    id: 'ch49-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '김치를 (          ) 하루 종일 바빴어요.' },
    choices: ['만들느라고', '만들으라고', '만든느라고', '만드느라고'], correctChoiceId: 'd',
    explanation: '만들다 ends in ㄹ. ㄹ drops before 느라고: 만드느라고.',
  }),
  make({
    id: 'ch49-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '미안해요. 음악을 (          ) 전화 소리를 못 들었어요.' },
    choices: ['듣느라고', '들느라고', '들으느라고', '듣으라고'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣느라고.',
  }),
  make({
    id: 'ch49-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 이렇게 늦었어요? 한 시간이나 기다렸어요.\n나: (          )' },
    choices: ['네, 늦느라고 왔어요.', '기다리느라고 수고하세요.', '미안해요. 지갑을 찾느라고 늦었어요.', '한 시간 후에 올게요.'], correctChoiceId: 'c',
    explanation: 'The question asks for a reason. 찾느라고 explains what took the time.',
  }),
  make({
    id: 'ch49-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['비가 오느라고 못 갔어요.', '늦게까지 일하느라고 피곤해요.', '청소하느라고 같이 합시다.', '어제 공부했느라고 못 잤어요.'], correctChoiceId: 'b',
    explanation: '일하느라고 is right. For rain, use 비가 와서. Don’t end with a suggestion, and don’t use the past before 느라고.',
  }),
  make({
    id: 'ch49-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전등을 고치려고 하는데 뭐부터 해야 돼요?\n나: (          )' },
    choices: ['젖은 수건으로 닦으세요.', '바로 전선을 만지세요.', '불을 켜 놓고 하세요.', '먼저 전원을 끄고 전문가를 부르세요.'], correctChoiceId: 'd',
    explanation: 'Electricity is dangerous, so turn off the power and call an expert.',
  }),
  make({
    id: 'ch49-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '작업장에서 끊어진 전선을 보면 절대 만지지 마세요. 전기가 흐를 수 있습니다. 먼저 다른 사람들이 가까이 오지 못하게 하세요. 그리고 담당자에게 바로 연락하세요.' },
    choices: ['담당자에게 연락해야 합니다.', '전선을 손으로 치웁니다.', '다른 사람들을 부릅니다.', '끊어진 전선은 안전합니다.'], correctChoiceId: 'a',
    explanation: '담당자에게 바로 연락하세요: call the person in charge right away.',
  }),
  make({
    id: 'ch49-q027', conceptId: 'culture.connecting-wires', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 젖은 손으로 스위치를 만져도 돼요?\n나: 안 돼요. (          )' },
    choices: ['손이 깨끗해져요.', '불이 밝아져요.', '감전될 수 있어요.', '스위치가 예뻐요.'], correctChoiceId: 'c',
    explanation: '감전 is an electric shock. Water carries electricity, so keep your hands dry.',
  }),
  make({
    id: 'ch49-q028', conceptId: 'culture.connecting-wires', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 공장 전등이 갑자기 꺼졌습니다. 우리는 전선을 만지지 않고 전기 기사님을 불렀습니다. 기사님은 먼저 전원을 끄고 오래된 전선을 바꿨습니다.' },
    choices: ['우리가 전선을 고쳤습니다.', '전원을 켜고 전선을 바꿨습니다.', '전등은 처음부터 꺼져 있었습니다.', '기사님이 전선을 바꿨습니다.'], correctChoiceId: 'd',
    explanation: 'The electrician (전기 기사) cut the power first and then changed the old wire.',
  }),
]
