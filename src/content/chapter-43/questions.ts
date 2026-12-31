import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch43')
const words1 = 'vocabulary.rebar-concrete'
const grammar1 = 'grammar.eul-tende'
const words2 = 'vocabulary.formwork'
const grammar2 = 'grammar.eulgeolyo'
const culture = 'culture.heavy-machinery'

/** Original draft practice; pending teacher review. */
export const chapter43Questions: Question[] = [
  make({
    id: 'ch43-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“모래”의 뜻을 고르십시오.',
    choices: ['gravel', 'water', 'cement', 'sand'], correctChoiceId: 'd',
    explanation: '모래 is sand. 자갈 is gravel, which is made of small stones.',
  }),
  make({
    id: 'ch43-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“완료하다”의 뜻을 고르십시오.',
    choices: ['to request', 'to complete', 'to move', 'to tie'], correctChoiceId: 'b',
    explanation: '완료하다 is to finish something completely.',
  }),
  make({
    id: 'ch43-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“다녀오다”의 뜻을 고르십시오.',
    choices: ['to go and come back', 'to take', 'to be necessary', 'to be messy'], correctChoiceId: 'a',
    explanation: '다녀오다 is to go somewhere and come back.',
  }),
  make({
    id: 'ch43-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밤에 산에 가면 어두우니까 (          )을 가져가세요.' },
    choices: ['시멘트', '자갈', '손전등', '철근'], correctChoiceId: 'c',
    explanation: 'In the dark, you need a flashlight: 손전등.',
  }),
  make({
    id: 'ch43-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '끈이 자꾸 풀려요. 이번에는 (          ) 묶어 주세요.' },
    choices: ['가볍게', '꽉', '천천히', '조금'], correctChoiceId: 'b',
    explanation: 'If the string keeps coming loose, tie it tightly: 꽉.',
  }),
  make({
    id: 'ch43-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지금 시간 있어요? (          ) 게 있어요.\n나: 네, 말해 보세요. 뭘 도와줄까요?' },
    choices: ['완료할', '움직일', '복잡한', '부탁할'], correctChoiceId: 'd',
    explanation: 'The reply offers help, so the first person has a favor to ask: 부탁하다.',
  }),
  make({
    id: 'ch43-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '시멘트 한 포대는 40kg입니다. 혼자 들면 허리를 다칠 수 있습니다. 두 사람이 같이 들거나 손수레를 사용하세요. 시멘트는 물에 젖으면 굳으니까 비를 맞지 않는 곳에 두세요.' },
    choices: ['시멘트는 젖으면 안 됩니다.', '시멘트는 아주 가볍습니다.', '시멘트는 혼자 들어야 합니다.', '시멘트를 밖에 두면 됩니다.'], correctChoiceId: 'a',
    explanation: '물에 젖으면 굳으니까: cement hardens when it gets wet, so keep it dry.',
  }),
  make({
    id: 'ch43-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '배가 (          ) 이거 좀 드세요.' },
    choices: ['고픈 텐데', '고프을 텐데', '고플 텐데', '고파 텐데'], correctChoiceId: 'c',
    explanation: '고프다 ends in a vowel, so add ㄹ 텐데: 고플 텐데.',
  }),
  make({
    id: 'ch43-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '매운 음식을 먹으면 입이 (          ) 우유를 마시세요.' },
    choices: ['맵을 텐데', '매울 텐데', '매을 텐데', '맵는 텐데'], correctChoiceId: 'b',
    explanation: 'ㅂ changes to 우 before 으: 매울 텐데.',
  }),
  make({
    id: 'ch43-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지금쯤 수업이 (          ) 전화해 볼까요?' },
    choices: ['끝났을 텐데', '끝났는 텐데', '끝나었을 텐데', '끝나을 텐데'], correctChoiceId: 'a',
    explanation: '지금쯤 suggests that it is already over, so use the past: 끝났을 텐데.',
  }),
  make({
    id: 'ch43-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 지금 백화점에 가려고 해요.\n나: 열 시가 넘었어요. (          )' },
    choices: ['백화점이 클 텐데 같이 가요.', '문을 열었을 텐데 빨리 가세요.', '백화점이 가까울 텐데 걸어가세요.', '벌써 문을 닫았을 텐데 내일 가세요.'], correctChoiceId: 'd',
    explanation: 'It is late at night, so the store has probably closed. Going tomorrow is good advice.',
  }),
  make({
    id: 'ch43-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['피곤할 텐데 좀 쉬세요.', '길이 멀을 텐데 택시를 타세요.', '밖이 춥을 텐데 옷을 입으세요.', '사람이 많은 텐데 일찍 갑시다.'], correctChoiceId: 'a',
    explanation: '피곤할 텐데 is right. The others should be 멀 텐데, 추울 텐데, and 많을 텐데.',
  }),
  make({
    id: 'ch43-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“기둥”의 뜻을 고르십시오.',
    choices: ['construction site', 'formwork', 'column', 'wedge pin'], correctChoiceId: 'c',
    explanation: '기둥 is a column that holds up a building.',
  }),
  make({
    id: 'ch43-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“사라지다”의 뜻을 고르십시오.',
    choices: ['to build', 'to disappear', 'to fasten', 'to carry'], correctChoiceId: 'b',
    explanation: '사라지다 is to disappear: something was there, and now it isn’t.',
  }),
  make({
    id: 'ch43-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“공사장”의 뜻을 고르십시오.',
    choices: ['construction site', 'flashlight', 'warehouse', 'office'], correctChoiceId: 'a',
    explanation: '공사장 is a place where something is being built.',
  }),
  make({
    id: 'ch43-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우리 집 앞에 십오 층 건물을 (          ) 있어요.' },
    choices: ['사라지고', '마시고', '묶고', '짓고'], correctChoiceId: 'd',
    explanation: 'You use 짓다 for building a house or a building: 건물을 짓다.',
  }),
  make({
    id: 'ch43-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 오래된 건물은 어떻게 돼요?\n나: 너무 위험해서 다음 달에 (          ).' },
    choices: ['지을 거예요', '체결할 거예요', '철거할 거예요', '타설할 거예요'], correctChoiceId: 'c',
    explanation: 'A dangerous old building is taken down and removed: 철거하다.',
  }),
  make({
    id: 'ch43-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 의자 다리가 흔들려요.\n나: 나사를 다시 (          ).' },
    choices: ['사라지세요', '체결하세요', '철거하세요', '다녀오세요'], correctChoiceId: 'b',
    explanation: 'A loose screw needs to be fastened again: 체결하다.',
  }),
  make({
    id: 'ch43-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '거푸집은 콘크리트의 모양을 만드는 틀입니다. 거푸집 안에 콘크리트를 붓고 굳을 때까지 기다립니다. 콘크리트가 굳은 후에 거푸집을 철거합니다. 거푸집은 다시 사용할 수 있습니다.' },
    choices: ['거푸집은 한 번만 쓸 수 있습니다.', '콘크리트를 붓기 전에 철거합니다.', '거푸집은 콘크리트로 만듭니다.', '콘크리트가 굳은 후에 거푸집을 철거합니다.'], correctChoiceId: 'd',
    explanation: '콘크리트가 굳은 후에 거푸집을 철거합니다 is said directly in the text.',
  }),
  make({
    id: 'ch43-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 식당은 예약을 안 하면 자리가 (          ).' },
    choices: ['없걸요', '없는걸요', '없을걸요', '없어걸요'], correctChoiceId: 'c',
    explanation: 'The stem ends in a consonant, so a guess is 없을걸요.',
  }),
  make({
    id: 'ch43-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진 씨는 그 노래를 (          ). 아주 유명하거든요.' },
    choices: ['알걸요', '알을걸요', '아을걸요', '알아걸요'], correctChoiceId: 'a',
    explanation: '알다 already ends in ㄹ, so add 걸요: 알걸요.',
  }),
  make({
    id: 'ch43-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 민호 씨가 아직 사무실에 있어요?\n나: 아니요, 아까 (          ).' },
    choices: ['퇴근할걸요', '퇴근했을걸요', '퇴근하을걸요', '퇴근해걸요'], correctChoiceId: 'b',
    explanation: '아까 is in the past, so use 퇴근했을걸요.',
  }),
  make({
    id: 'ch43-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 옷을 세탁기에 넣어도 돼요?\n나: (          )' },
    choices: ['네, 세탁기가 새것일걸요.', '아니요, 옷이 예쁠걸요.', '네, 어제 옷을 샀을걸요.', '아니요, 그러면 작아질걸요.'], correctChoiceId: 'd',
    explanation: '아니요 needs a reason. The guess is that the clothes will shrink.',
  }),
  make({
    id: 'ch43-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['오늘은 은행이 쉬을걸요.', '내일은 비가 올걸요.', '이 문제는 어렵을걸요.', '집에서 역까지 멀을걸요.'], correctChoiceId: 'b',
    explanation: '올걸요 is right. The others should be 쉴걸요, 어려울걸요, and 멀걸요.',
  }),
  make({
    id: 'ch43-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 땅을 깊이 파야 해요. 어떤 장비가 필요해요?\n나: (          )' },
    choices: ['굴착기가 필요해요.', '지게차가 필요해요.', '롤러가 필요해요.', '덤프트럭이 필요해요.'], correctChoiceId: 'a',
    explanation: '굴착기 is an excavator. It digs the ground.',
  }),
  make({
    id: 'ch43-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '크레인이 물건을 옮길 때는 아래에 서 있으면 안 됩니다. 물건이 떨어질 수 있기 때문입니다. 크레인 근처에서 일할 때는 항상 안전모를 쓰고 신호를 잘 보세요.' },
    choices: ['크레인 아래에서 쉬어도 됩니다.', '크레인은 땅을 팝니다.', '크레인 근처에서는 안전모를 써야 합니다.', '신호를 보지 않아도 됩니다.'], correctChoiceId: 'c',
    explanation: '크레인 근처에서 일할 때는 항상 안전모를 쓰고: always wear a safety helmet near a crane.',
  }),
  make({
    id: 'ch43-q027', conceptId: 'culture.heavy-machinery', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 흙을 멀리 옮겨야 해요. 뭐가 필요해요?\n나: (          )' },
    choices: ['롤러가 필요해요.', '굴착기가 필요해요.', '덤프트럭이 필요해요.', '그레이더가 필요해요.'], correctChoiceId: 'c',
    explanation: 'A dump truck (덤프트럭) carries soil. 굴착기 digs, and 롤러 and 그레이더 make the ground flat.',
  }),
  make({
    id: 'ch43-q028', conceptId: 'culture.heavy-machinery', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지게차가 짐을 실으면 운전하는 사람이 앞을 잘 볼 수 없습니다. 그래서 지게차 근처에서는 조심해야 합니다. 신호를 잘 보고, 면허가 없으면 절대 운전하지 마세요.' },
    choices: ['지게차 앞에서는 안전합니다.', '신호는 보지 않아도 됩니다.', '누구나 지게차를 운전해도 됩니다.', '면허가 있는 사람만 지게차를 운전합니다.'], correctChoiceId: 'd',
    explanation: '면허가 없으면 절대 운전하지 마세요: only people with a license may drive it.',
  }),
]
