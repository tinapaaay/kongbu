import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch24')
const acct = 'vocabulary.bank-accounts'
const euryeogo = 'grammar.euryeogo-purpose'
const tasks = 'vocabulary.banking-tasks'
const myeon = 'grammar.eu-myeon-doeda'
const culture = 'culture.banks-in-korea'

/** Original draft practice; pending teacher review. */
export const chapter24Questions: Question[] = [
  make({
    id: 'ch24-q001', conceptId: acct, format: 'vocabulary', difficulty: 1,
    prompt: '“번호표를 뽑다”의 뜻을 고르십시오.',
    choices: ['to take a ticket number', 'to fill out', 'to press the button', 'to apply'], correctChoiceId: 'a',
    explanation: 'You take a numbered ticket, 번호표, and wait for your turn. 뽑다 is to pull out.',
  }),
  make({
    id: 'ch24-q002', conceptId: acct, format: 'vocabulary', difficulty: 1,
    prompt: '“계좌 번호”의 뜻을 고르십시오.',
    choices: ['account holder', 'account number', 'remaining amount', 'transaction date'], correctChoiceId: 'b',
    explanation: '계좌 is an account and 번호 is a number. The account holder is 예금주.',
  }),
  make({
    id: 'ch24-q003', conceptId: acct, format: 'vocabulary', difficulty: 1,
    prompt: '“서명”의 뜻을 고르십시오.',
    choices: ['seal', 'proof', 'signature', 'residence'], correctChoiceId: 'c',
    explanation: '서명 is your signature. A seal, or name stamp, is 도장.',
  }),
  make({
    id: 'ch24-q004', conceptId: acct, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '신청서에 이름하고 주소를 썼어요. 신청서를 다 (          ).' },
    choices: ['환전했어요', '예금했어요', '눌렀어요', '작성했어요'], correctChoiceId: 'd',
    explanation: 'To fill out a form is 작성하다, so 신청서를 작성했어요 fits.',
  }),
  make({
    id: 'ch24-q005', conceptId: acct, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 통장은 누구 통장이에요?\n나: 제 동생 통장이에요. (          )도 제 동생이에요.' },
    choices: ['예금주', '번호표', '신청서', '창구'], correctChoiceId: 'a',
    explanation: '예금주 is the account holder, the person whose name is on the account.',
  }),
  make({
    id: 'ch24-q006', conceptId: acct, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '투안 씨는 어제 은행에 갔다 와서 통장을 봤습니다. 통장에는 ‘맡기신 금액 100,000원, 남은 금액 300,000원’이 있었습니다.' },
    choices: ['투안 씨는 어제 십만 원을 찾았습니다.', '투안 씨는 어제 십만 원을 넣었습니다.', '통장에 지금 십만 원이 있습니다.', '통장에 지금 돈이 없습니다.'], correctChoiceId: 'b',
    explanation: '맡기신 금액 is the amount deposited, so he put in 100,000 won. 남은 금액, 300,000 won, is what is left.',
  }),
  make({
    id: 'ch24-q007', conceptId: euryeogo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한국 요리를 (          ) 학원에 다녀요.' },
    choices: ['배우으려고', '배워려고', '배우려고', '배울려고'], correctChoiceId: 'c',
    explanation: 'The stem 배우 ends in a vowel, so add 려고: 배우려고.',
  }),
  make({
    id: 'ch24-q008', conceptId: euryeogo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '버스에서 (          ) 책을 가지고 왔어요.' },
    choices: ['읽려고', '읽어려고', '읽을려고', '읽으려고'], correctChoiceId: 'd',
    explanation: 'The stem 읽 ends in a consonant, so add 으려고: 읽으려고. 읽을려고 is a common spelling mistake.',
  }),
  make({
    id: 'ch24-q009', conceptId: euryeogo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '케이크를 (          ) 달걀하고 우유를 샀어요.' },
    choices: ['만들려고', '만드려고', '만들으려고', '만들어려고'], correctChoiceId: 'a',
    explanation: 'A stem ending in ㄹ takes 려고 with no 으, and ㄹ stays: 만들려고.',
  }),
  make({
    id: 'ch24-q010', conceptId: euryeogo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지하철에서 (          ) 노래를 다운로드했어요.' },
    choices: ['듣으려고', '들으려고', '듣려고', '들려고'], correctChoiceId: 'b',
    explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel, and 으 stays: 들으려고.',
  }),
  make({
    id: 'ch24-q011', conceptId: euryeogo, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 이렇게 일찍 일어났어요?\n나: (          )' },
    choices: ['네, 일찍 일어났어요.', '일찍 일어나려고 운동했어요.', '운동하려고 일찍 일어났어요.', '내일 일찍 일어나세요.'], correctChoiceId: 'c',
    explanation: '왜 asks for a reason. The purpose (운동하려고) comes first, then the action (일찍 일어났어요).',
  }),
  make({
    id: 'ch24-q012', conceptId: euryeogo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['사진을 찍었으려고 공원에 갔어요.', '돈을 받려고 창구에 갔어요.', '편지를 보내으려고 우체국에 갔어요.', '손을 씻으려고 화장실에 갔어요.'], correctChoiceId: 'd',
    explanation: '씻 ends in a consonant, so 씻으려고 is right. The others should be 찍으려고, 받으려고, and 보내려고.',
  }),
  make({
    id: 'ch24-q013', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“출금”의 뜻을 고르십시오.',
    choices: ['money-withdrawal', 'deposit', 'balance inquiry', 'bankbook update'], correctChoiceId: 'a',
    explanation: '출금 is taking money out of an account. Putting money in is 입금.',
  }),
  make({
    id: 'ch24-q014', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“환전하다”의 뜻을 고르십시오.',
    choices: ['to deposit', 'to exchange currency', 'to send money', 'to press the button'], correctChoiceId: 'b',
    explanation: '환전하다 is to change one country’s money into another’s, such as won into dollars.',
  }),
  make({
    id: 'ch24-q015', conceptId: tasks, format: 'vocabulary', difficulty: 1,
    prompt: '“잔액 조회”의 뜻을 고르십시오.',
    choices: ['bank transfer', 'transaction history', 'balance inquiry', 'money transfer'], correctChoiceId: 'c',
    explanation: '잔액 is the money left in your account, and 조회 is looking it up.',
  }),
  make({
    id: 'ch24-q016', conceptId: tasks, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제는 1달러가 1,400원이었는데 오늘은 1,420원이에요. (          ).' },
    choices: ['환율이 내렸어요', '돈을 넣었어요', '통장을 정리했어요', '환율이 올랐어요'], correctChoiceId: 'd',
    explanation: 'One dollar costs more won today, so the exchange rate rose: 환율이 올랐어요.',
  }),
  make({
    id: 'ch24-q017', conceptId: tasks, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 집주인에게 월세를 보냈어요?\n나: 네, 은행 앱으로 (          ).' },
    choices: ['계좌 이체를 했어요', '통장 정리를 했어요', '환전을 했어요', '출금을 했어요'], correctChoiceId: 'a',
    explanation: 'Sending money from your account to another account is 계좌 이체.',
  }),
  make({
    id: 'ch24-q018', conceptId: tasks, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '은행에서 신분증이 필요했어요. 그래서 직원에게 (          )을 보여 줬어요.' },
    choices: ['거래 내역', '외국인 등록증', '통장', '도장'], correctChoiceId: 'b',
    explanation: '외국인 등록증 is the residence card, which works as your ID (신분증) in Korea.',
  }),
  make({
    id: 'ch24-q019', conceptId: myeon, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 약은 하루에 한 번만 (          ).' },
    choices: ['먹면 돼요', '먹어면 돼요', '먹으면 돼요', '먹는면 돼요'], correctChoiceId: 'c',
    explanation: 'The stem 먹 ends in a consonant, so add 으면 돼요. Once a day is enough.',
  }),
  make({
    id: 'ch24-q020', conceptId: myeon, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기에서 시장까지 어떻게 가요?\n나: 이 길로 십 분쯤 (          ).' },
    choices: ['걷으면 돼요', '걷면 돼요', '걸면 돼요', '걸으면 돼요'], correctChoiceId: 'd',
    explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel, and 으 stays: 걸으면 돼요.',
  }),
  make({
    id: 'ch24-q021', conceptId: myeon, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방이 더우면 창문을 (          ).' },
    choices: ['열면 돼요', '여면 돼요', '열으면 돼요', '열어면 돼요'], correctChoiceId: 'a',
    explanation: 'A stem ending in ㄹ takes 면 with no 으, and ㄹ stays: 열면 돼요.',
  }),
  make({
    id: 'ch24-q022', conceptId: myeon, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 의자를 열 개 준비해야 돼요?\n나: 아니요, 다섯 개만 (          ).' },
    choices: ['준비하지 마세요', '준비하면 돼요', '준비하고 있어요', '준비하고 싶어요'], correctChoiceId: 'b',
    explanation: 'Ten are not needed; five are enough. -(으)면 돼요 says what is enough.',
  }),
  make({
    id: 'ch24-q023', conceptId: myeon, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 쓰레기는 어떻게 버려요?\n나: (          )' },
    choices: ['네, 어제 버렸어요.', '쓰레기가 많지요?', '일반 쓰레기봉투에 넣으면 돼요.', '아니요, 쓰레기가 아니에요.'], correctChoiceId: 'c',
    explanation: '어떻게 asks for instructions. 넣으면 돼요 tells the person the one thing to do.',
  }),
  make({
    id: 'ch24-q024', conceptId: myeon, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['여기에 앉면 돼요.', '이 옷을 입어면 돼요.', '다음 역에서 내리으면 돼요.', '정류장에서 기다리면 돼요.'], correctChoiceId: 'd',
    explanation: '기다리 ends in a vowel, so 기다리면 돼요 is right. The others should be 앉으면, 입으면, and 내리면.',
  }),
  make({
    id: 'ch24-q025', conceptId: culture, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '계좌를 만들 때 은행에서 한국 주소를 확인해요. 그래서 여권하고 (          )도 준비해야 돼요.' },
    choices: ['거주지 증명 서류', '번호표', '거래 내역', '달러'], correctChoiceId: 'a',
    explanation: '거주지 증명 서류 is a document that shows where you live, such as a lease.',
  }),
  make({
    id: 'ch24-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지훈 씨는 인터넷전문은행을 이용합니다. 이 은행에는 창구가 없습니다. 지훈 씨는 스마트폰으로 계좌를 만들고 돈도 보냈습니다.' },
    choices: ['지훈 씨는 창구에서 계좌를 만들었습니다.', '지훈 씨는 스마트폰으로 돈을 보냈습니다.', '이 은행에는 창구가 많습니다.', '지훈 씨는 은행에 가서 돈을 찾았습니다.'], correctChoiceId: 'b',
    explanation: '인터넷전문은행 has no branches or counters, so he did everything on his smartphone.',
  }),
  make({
    id: 'ch24-q027', conceptId: 'culture.banks-in-korea', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회사에서 월급을 어떻게 받아요?\n나: (          ) 받아요.' },
    choices: ['제 은행 계좌로', '번호표로', '여권으로', '우체국 창구에서'], correctChoiceId: 'a',
    explanation: 'Most companies pay wages into your bank account: 은행 계좌로.',
  }),
  make({
    id: 'ch24-q028', conceptId: 'culture.banks-in-korea', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지수 씨는 일요일에 돈을 찾고 싶었습니다. 그런데 은행이 문을 닫았습니다. 그래서 편의점 ATM에서 돈을 찾았습니다. 수수료가 조금 있었지만 빨랐습니다.' },
    choices: ['돈을 찾지 못했습니다.', '창구에 안 가고 돈을 찾았습니다.', '일요일에 은행이 문을 열었습니다.', '수수료를 안 냈습니다.'], correctChoiceId: 'b',
    explanation: 'The bank was closed, so Jisu used the ATM and paid a small fee (수수료).',
  }),
]
