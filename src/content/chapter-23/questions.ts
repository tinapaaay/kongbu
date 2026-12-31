import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch23')
const mail = 'vocabulary.postal-mail'
const neunde = 'grammar.neunde-background'
const tasks = 'vocabulary.post-office-tasks'
const jiyo = 'grammar.jiyo-confirmation'
const culture = 'culture.postal-services'

/** Original draft practice; pending teacher review. */
export const chapter23Questions: Question[] = [
  make({
    id: 'ch23-q001', conceptId: mail, format: 'vocabulary', difficulty: 1,
    prompt: '“우표”의 뜻을 고르십시오.',
    choices: ['stamp', 'mailbox', 'address', 'post code'], correctChoiceId: 'a',
    explanation: '우표 is the stamp you stick on an envelope. A mailbox is 우체통.',
  }),
  make({
    id: 'ch23-q002', conceptId: mail, format: 'vocabulary', difficulty: 1,
    prompt: '“등기 우편”의 뜻을 고르십시오.',
    choices: ['air mail', 'registered mail', 'standard mail', 'surface mail'], correctChoiceId: 'b',
    explanation: '등기 우편 is registered mail. Standard mail is 일반 우편.',
  }),
  make({
    id: 'ch23-q003', conceptId: mail, format: 'vocabulary', difficulty: 1,
    prompt: '“사흘”의 뜻을 고르십시오.',
    choices: ['one day', 'two days', 'three days', 'four days'], correctChoiceId: 'c',
    explanation: '사흘 is three days. It sounds like 사 (four), but four days is 나흘.',
  }),
  make({
    id: 'ch23-q004', conceptId: mail, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '편지를 다 썼어요. 봉투에 우표를 붙이고 회사 앞 (          )에 넣었어요.' },
    choices: ['우편번호', '받는 사람', '항공 우편', '우체통'], correctChoiceId: 'd',
    explanation: 'You put a finished letter into a mailbox, 우체통. The others are not places to put a letter.',
  }),
  make({
    id: 'ch23-q005', conceptId: mail, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 소포를 배로 보낼까요?\n나: 아니요, 비행기로 보내고 싶어요. (          ) 요금이 얼마예요?' },
    choices: ['항공 우편', '선박 우편', '국내 소포', '우편번호'], correctChoiceId: 'a',
    explanation: 'Sending by plane (비행기) is 항공 우편. Sending by ship (배) is 선박 우편.',
  }),
  make({
    id: 'ch23-q006', conceptId: mail, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '민호 씨는 월요일에 친구에게 소포를 보냈습니다. 친구는 이틀 후에 소포를 받았습니다. 소포 안에는 책이 있었습니다.' },
    choices: ['친구는 화요일에 소포를 받았습니다.', '친구는 수요일에 소포를 받았습니다.', '민호 씨는 친구에게 옷을 보냈습니다.', '민호 씨는 친구의 소포를 받았습니다.'], correctChoiceId: 'b',
    explanation: '이틀 후 is two days later, so a package sent on Monday arrived on Wednesday (수요일).',
  }),
  make({
    id: 'ch23-q007', conceptId: neunde, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '상자가 너무 (          ) 좀 도와주세요.' },
    choices: ['무겁는데', '무겁은데', '무거운데', '무거은데'], correctChoiceId: 'c',
    explanation: '무겁다 is an adjective. ㅂ changes to 우, and ㄴ데 follows: 무거운데.',
  }),
  make({
    id: 'ch23-q008', conceptId: neunde, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지금 카레를 (          ) 양파가 없어요.' },
    choices: ['만들는데', '만든데', '만들은데', '만드는데'], correctChoiceId: 'd',
    explanation: '만들다 is an action verb, so it takes 는데. Drop ㄹ first: 만드는데.',
  }),
  make({
    id: 'ch23-q009', conceptId: neunde, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '시장이 여기에서 좀 (          ) 버스를 탈까요?' },
    choices: ['먼데', '멀은데', '멀는데', '머는데'], correctChoiceId: 'a',
    explanation: '멀다 is an adjective ending in ㄹ. Drop ㄹ and add ㄴ데: 먼데.',
  }),
  make({
    id: 'ch23-q010', conceptId: neunde, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일은 (          ) 우체국이 문을 열어요?' },
    choices: ['휴일는데', '휴일인데', '휴일이는데', '휴일이은데'], correctChoiceId: 'b',
    explanation: 'After a noun, use 인데: 휴일인데. It gives the reason you are asking.',
  }),
  make({
    id: 'ch23-q011', conceptId: neunde, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['비가 오은데 우산이 있어요?', '방이 작는데 괜찮아요?', '요리를 배우고 싶은데 어디가 좋아요?', '옷이 비싸는데 다른 옷을 볼까요?'], correctChoiceId: 'c',
    explanation: '싶다 takes 은데: 싶은데. The other forms should be 오는데, 작은데, and 비싼데.',
  }),
  make({
    id: 'ch23-q012', conceptId: neunde, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 무슨 일이에요?\n나: (          )' },
    choices: ['네, 컴퓨터예요.', '컴퓨터가 안 되면 좋아요.', '아니요, 컴퓨터를 샀어요.', '컴퓨터가 안 되는데 좀 봐 주세요.'], correctChoiceId: 'd',
    explanation: '안 되는데 explains the problem first, and 좀 봐 주세요 makes the request.',
  }),
  make({
    id: 'ch23-q013', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“포장하다”의 뜻을 고르십시오.',
    choices: ['to pack', 'to deliver', 'to receive', 'to weigh'], correctChoiceId: 'a',
    explanation: '포장하다 means to pack or wrap something, such as a box before sending it.',
  }),
  make({
    id: 'ch23-q014', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“무게를 재다”의 뜻을 고르십시오.',
    choices: ['to pay a fee', 'to weigh', 'to pack', 'to write an address'], correctChoiceId: 'b',
    explanation: '무게 is weight and 재다 is to measure, so 무게를 재다 means to weigh.',
  }),
  make({
    id: 'ch23-q015', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“부치다”의 뜻을 고르십시오.',
    choices: ['to receive', 'to pack', 'to send', 'to pay a fee'], correctChoiceId: 'c',
    explanation: '부치다 means to send by mail. It sounds like 붙이다 (to stick on), so check the spelling.',
  }),
  make({
    id: 'ch23-q016', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“배송하다”의 뜻을 고르십시오.',
    choices: ['to weigh', 'to pack', 'to receive', 'to deliver'], correctChoiceId: 'd',
    explanation: '배송하다 means to deliver. The person who gets the package 받다, receives it.',
  }),
  make({
    id: 'ch23-q017', conceptId: tasks, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우편 요금은 팔천 원이었어요. 저는 카드로 (          ).' },
    choices: ['요금을 냈어요', '주소를 썼어요', '무게를 쟀어요', '소포를 받았어요'], correctChoiceId: 'a',
    explanation: 'You use a card (카드로) to pay, so the answer is 요금을 냈어요, paid the fee.',
  }),
  make({
    id: 'ch23-q018', conceptId: tasks, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 소포는 몇 킬로그램이에요?\n나: 무게를 잴게요. 소포를 (          ).' },
    choices: ['집에서 받아 주세요', '저울에 올려 주세요', '우체통에 넣어 주세요', '내일 배송해 주세요'], correctChoiceId: 'b',
    explanation: 'To weigh a package, you place it on a scale: 저울에 올리다.',
  }),
  make({
    id: 'ch23-q019', conceptId: jiyo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 오늘 정말 (          )?\n나: 네, 너무 더워요.' },
    choices: ['더우지요', '덥으지요', '덥지요', '더지요'], correctChoiceId: 'c',
    explanation: 'The stem does not change before 지요, so 덥다 becomes 덥지요?',
  }),
  make({
    id: 'ch23-q020', conceptId: jiyo, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 회의가 (          )?\n나: 네, 어제 두 시에 했어요.' },
    choices: ['있지요', '있으지요', '있을 거지요', '있었지요'], correctChoiceId: 'd',
    explanation: '어제 (yesterday) needs the past form: 있었 plus 지요 gives 있었지요?',
  }),
  make({
    id: 'ch23-q021', conceptId: jiyo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 김치를 집에서 (          )?\n나: 네, 어머니하고 같이 만들어요.' },
    choices: ['만들지요', '만드지요', '만들으지요', '만들다지요'], correctChoiceId: 'a',
    explanation: 'Keep the whole stem 만들 and add 지요. ㄹ does not drop before ㅈ.',
  }),
  make({
    id: 'ch23-q022', conceptId: jiyo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.correctSentence,
    choices: ['저분이 사장님지요?', '저분이 사장님이지요?', '저분이 사장님으지요?', '저분이 사장님이으지요?'], correctChoiceId: 'b',
    explanation: '사장님 ends in a consonant, so it needs 이지요?: 사장님이지요?',
  }),
  make({
    id: 'ch23-q023', conceptId: jiyo, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: (          )\n나: 네, 맞아요. 세 시에 시작해요.' },
    choices: ['영화가 몇 시에 시작해요?', '영화를 같이 볼래요?', '영화가 세 시에 시작하지요?', '영화를 보지 마세요.'], correctChoiceId: 'c',
    explanation: '네, 맞아요 confirms something the speaker already believed, so 시작하지요? fits.',
  }),
  make({
    id: 'ch23-q024', conceptId: jiyo, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 버스가 시청에 가지요?\n나: (          ) 저 버스를 타세요.' },
    choices: ['네, 맞아요.', '네, 시청에 가요.', '네, 이 버스예요.', '아니요, 안 가요.'], correctChoiceId: 'd',
    explanation: 'The speaker points to a different bus (저 버스), so this one does not go there: 아니요, 안 가요.',
  }),
  make({
    id: 'ch23-q025', conceptId: culture, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '중요한 서류를 서울에서 대전으로 보내요. 받는 사람이 서명을 해야 돼요. 그럼 (          )이 좋아요.' },
    choices: ['등기 우편', '일반 우편', '선박 우편', '국제 우편'], correctChoiceId: 'a',
    explanation: 'With registered mail (등기 우편), the recipient signs, so it suits important documents.',
  }),
  make({
    id: 'ch23-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '수진 씨는 오늘 우체국에 갔습니다. 먼저 고향에 EMS로 책을 보냈습니다. 그리고 우체국에서 통장을 만들었습니다.' },
    choices: ['수진 씨는 배로 책을 보냈습니다.', '수진 씨는 우체국에서 통장을 만들었습니다.', '수진 씨는 오늘 책을 받았습니다.', '수진 씨는 은행에서 책을 샀습니다.'], correctChoiceId: 'b',
    explanation: 'Post offices also offer simple banking, so Sujin made a bank account there: 통장을 만들었습니다.',
  }),
  make({
    id: 'ch23-q027', conceptId: 'culture.postal-services', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고향에 소포를 빨리 보내고 싶어요.\n나: 그럼 (          )로 보내세요.' },
    choices: ['배', '버스', 'EMS', '지하철'], correctChoiceId: 'c',
    explanation: 'EMS is fast international mail. Sending by ship (배) takes much longer.',
  }),
  make({
    id: 'ch23-q028', conceptId: 'culture.postal-services', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '아밀 씨는 고향의 가족에게 옷과 책을 보냈습니다. EMS로 보내서 조금 비쌌지만 빨리 도착했습니다. 인터넷으로 매일 소포를 확인했습니다.' },
    choices: ['소포를 배로 보냈습니다.', '가족에게 음식을 보냈습니다.', '소포를 확인하지 않았습니다.', '소포가 빨리 도착했습니다.'], correctChoiceId: 'd',
    explanation: '조금 비쌌지만 빨리 도착했습니다: it cost a little more but arrived quickly.',
  }),
]
