import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch37')
const words1 = 'vocabulary.operating-machines'
const grammar1 = 'grammar.a-eo-do-concession'
const words2 = 'vocabulary.tools-uses'
const grammar2 = 'grammar.jago-hada'
const culture = 'culture.home-appliances'

/** Original draft practice; pending teacher review. */
export const chapter37Questions: Question[] = [
  make({
    id: 'ch37-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“멈추다”의 뜻을 고르십시오.',
    choices: ['to operate', 'to press', 'to stop', 'to turn'], correctChoiceId: 'c',
    explanation: '멈추다 is to stop. 작동하다 is to run or operate.',
  }),
  make({
    id: 'ch37-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“점검하다”의 뜻을 고르십시오.',
    choices: ['to push', 'to remove', 'to be delayed', 'to inspect'], correctChoiceId: 'd',
    explanation: '점검하다 is to check whether something works properly.',
  }),
  make({
    id: 'ch37-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“아무리”의 뜻을 고르십시오.',
    choices: ['no matter how', 'first of all', 'properly', 'soon'], correctChoiceId: 'a',
    explanation: '아무리 goes with -아도/어도: 아무리 바빠도, no matter how busy.',
  }),
  make({
    id: 'ch37-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방이 어두워요. 불을 켜려면 이 버튼을 (          ).' },
    choices: ['당기세요', '누르세요', '빼세요', '멈추세요'], correctChoiceId: 'b',
    explanation: 'You press a button: 버튼을 누르다.',
  }),
  make({
    id: 'ch37-q005', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '선풍기에 먼지가 (          ) 소리가 이상해요.' },
    choices: ['돌려서', '밀어서', '끼어서', '눌러서'], correctChoiceId: 'c',
    explanation: 'Dust that gets stuck in a fan makes a strange noise: 먼지가 끼다.',
  }),
  make({
    id: 'ch37-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 세탁기가 안 돌아가요.\n나: 전원을 (          )? 여기 빨간 불이 꺼져 있네요.' },
    choices: ['껐어요', '올렸어요', '밀었어요', '켰어요'], correctChoiceId: 'd',
    explanation: 'The light is off, so the question is whether the power was turned on: 전원을 켰어요?',
  }),
  make({
    id: 'ch37-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 기계는 이렇게 사용하세요. 먼저 전원을 켭니다. 녹색 버튼을 누르면 기계가 작동합니다. 문제가 생기면 바로 빨간색 버튼을 누르세요. 사용한 후에는 꼭 전원을 꺼야 합니다.' },
    choices: ['빨간색 버튼을 누르면 기계가 멈춥니다.', '녹색 버튼을 누르면 전원이 꺼집니다.', '사용한 후에 전원을 켭니다.', '문제가 생기면 녹색 버튼을 누릅니다.'], correctChoiceId: 'a',
    explanation: 'You press the red button when there is a problem, so it stops the machine.',
  }),
  make({
    id: 'ch37-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 많이 (          ) 살이 안 쪄요.' },
    choices: ['먹도', '먹어도', '먹아도', '먹은도'], correctChoiceId: 'b',
    explanation: '먹다 takes 어: 먹어도, even if I eat a lot.',
  }),
  make({
    id: 'ch37-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아무리 (          ) 창문을 열지 마세요. 밖에 먼지가 많아요.' },
    choices: ['덥어도', '덥도', '더워도', '더우도'], correctChoiceId: 'c',
    explanation: 'In 덥다, ㅂ changes to 우: 더우 + 어도 → 더워도.',
  }),
  make({
    id: 'ch37-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 노래는 여러 번 (          ) 재미있어요.' },
    choices: ['듣어도', '듣도', '들도', '들어도'], correctChoiceId: 'd',
    explanation: 'In 듣다, ㄷ changes to ㄹ before 어도: 들어도.',
  }),
  make({
    id: 'ch37-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일 눈이 오면 등산을 안 가요?\n나: 아니요, (          )' },
    choices: ['눈이 와도 갈 거예요.', '눈이 와서 못 가요.', '눈이 안 오면 안 가요.', '눈이 오니까 집에 있어요.'], correctChoiceId: 'a',
    explanation: '아니요 means the hike is still on: 눈이 와도 갈 거예요, even if it snows.',
  }),
  make({
    id: 'ch37-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['바쁘어도 운동해요.', '비싸도 살 거예요.', '공부하도 어려워요.', '아프도 회사에 가요.'], correctChoiceId: 'b',
    explanation: '비싸도 is right. The others should be 바빠도, 공부해도, and 아파도.',
  }),
  make({
    id: 'ch37-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“자르다”의 뜻을 고르십시오.',
    choices: ['to compress', 'to bend', 'to cut', 'to dust off'], correctChoiceId: 'c',
    explanation: '자르다 is to cut something into pieces.',
  }),
  make({
    id: 'ch37-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“도면”의 뜻을 고르십시오.',
    choices: ['chip', 'quantity', 'ventilator', 'blueprint'], correctChoiceId: 'd',
    explanation: '도면 is a drawing that shows the size and shape of what you will make.',
  }),
  make({
    id: 'ch37-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“정확하다”의 뜻을 고르십시오.',
    choices: ['to be accurate', 'to be better', 'to be delayed', 'to be heavy'], correctChoiceId: 'a',
    explanation: '정확하다 is to be exactly right, with no mistakes.',
  }),
  make({
    id: 'ch37-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '벽에 그림을 걸려고 (          )을 뚫었어요.' },
    choices: ['칩', '구멍', '도면', '양'], correctChoiceId: 'b',
    explanation: 'You drill a hole in the wall to hang a picture: 구멍을 뚫다.',
  }),
  make({
    id: 'ch37-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 옷에 먼지가 많이 묻었어요.\n나: 밖에 나가서 (          ) 들어오세요.' },
    choices: ['자르고', '구부리고', '떨고', '압축하고'], correctChoiceId: 'c',
    explanation: 'You shake or brush dust off your clothes: 먼지를 떨다.',
  }),
  make({
    id: 'ch37-q018', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '철판을 구부릴 때는 (          )를 사용해요.' },
    choices: ['에어컴프레서', '환풍기', '전동커터기', '프레스 기계'], correctChoiceId: 'd',
    explanation: 'A press machine bends and stamps metal plates: 프레스 기계.',
  }),
  make({
    id: 'ch37-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘 새 드릴링머신이 왔습니다. 전에 쓰던 것보다 작지만 더 정확합니다. 소리도 크지 않아서 좋습니다. 내일 오전에 사용 방법을 배우고 오후부터 사용할 겁니다.' },
    choices: ['새 기계는 더 정확합니다.', '새 기계는 전보다 큽니다.', '새 기계는 소음이 심합니다.', '오늘부터 새 기계를 사용합니다.'], correctChoiceId: 'a',
    explanation: '더 정확합니다 says that it is more accurate. It is smaller, quieter, and will be used from tomorrow.',
  }),
  make({
    id: 'ch37-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 저한테 같이 영화를 (          ) 했어요.' },
    choices: ['본다고', '보자고', '봤다고', '보라고'], correctChoiceId: 'b',
    explanation: 'The friend suggests doing it together (같이), so use -자고: 보자고 했어요.',
  }),
  make({
    id: 'ch37-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '민호: “김밥을 만들까요?”\n→ 민호 씨가 김밥을 (          ) 했어요.' },
    choices: ['만드자고', '만듭자고', '만들자고', '만들어자고'], correctChoiceId: 'c',
    explanation: 'Add 자고 straight to the stem. ㄹ stays: 만들자고 했어요.',
  }),
  make({
    id: 'ch37-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진: “오늘은 늦었으니까 택시를 탑시다.”\n→ 수진 씨가 택시를 (          ) 했어요.' },
    choices: ['탑시다고', '타다고', '탈자고', '타자고'], correctChoiceId: 'd',
    explanation: '탑시다 is a suggestion, so report it with the stem and 자고: 타자고 했어요.',
  }),
  make({
    id: 'ch37-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 반장님이 뭐라고 하셨어요?\n나: 비가 많이 오니까 (          )' },
    choices: ['오늘은 일찍 끝내자고 하셨어요.', '반장님은 우산이 없어요.', '저는 비를 좋아해요.', '어제는 날씨가 좋았어요.'], correctChoiceId: 'a',
    explanation: 'The question asks what the group leader said. -자고 하셨어요 passes on the suggestion.',
  }),
  make({
    id: 'ch37-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['친구가 조용하자고 해요.', '동생이 음악을 듣자고 해요.', '누나가 같이 산책해자고 해요.', '형이 벌써 갔자고 해요.'], correctChoiceId: 'b',
    explanation: '듣자고 해요 is right: the stem 듣 stays the same. 자고 follows a verb stem, never 해 or a past form.',
  }),
  make({
    id: 'ch37-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 전자 제품 가게에서 청소기를 샀습니다. 다른 것보다 조금 비싸도 가볍고 소리가 작아서 골랐습니다. 가게 직원이 고장이 나면 일 년 동안 무료로 고쳐 준다고 했습니다.' },
    choices: ['청소기가 무겁습니다.', '청소기가 제일 쌌습니다.', '일 년 동안 무료로 고칠 수 있습니다.', '청소기가 벌써 고장 났습니다.'], correctChoiceId: 'c',
    explanation: '일 년 동안 무료로 고쳐 준다고 했습니다: repairs are free for one year.',
  }),
  make({
    id: 'ch37-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 냉장고가 고장 났어요. 어떻게 해야 돼요?\n나: (          )' },
    choices: ['냉장고에 음식을 넣으세요.', '새 옷을 사세요.', '냉장고를 많이 여세요.', '서비스 센터에 전화해 보세요.'], correctChoiceId: 'd',
    explanation: 'When an appliance breaks, you call the service center.',
  }),
  make({
    id: 'ch37-q027', conceptId: 'culture.home-appliances', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 밖에서도 집에 있는 에어컨을 켤 수 있어요?\n나: 네, (          )' },
    choices: ['창문을 열면 돼요.', '집에 가서 켜면 돼요.', '휴대폰으로 켜면 돼요.', '에어컨을 끄면 돼요.'], correctChoiceId: 'c',
    explanation: 'Many new appliances are smart, so you can turn them on with your phone from outside.',
  }),
  make({
    id: 'ch37-q028', conceptId: 'culture.home-appliances', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '기숙사 방에는 냉장고와 에어컨이 있습니다. 그래서 따로 사지 않아도 됩니다. 전자레인지는 없어서 제가 하나 샀습니다. 영수증과 설명서는 서랍에 잘 보관했습니다.' },
    choices: ['냉장고를 샀습니다.', '영수증을 버렸습니다.', '방에 에어컨이 없습니다.', '전자레인지를 샀습니다.'], correctChoiceId: 'd',
    explanation: '전자레인지는 없어서 제가 하나 샀습니다: only the microwave was missing.',
  }),
]
