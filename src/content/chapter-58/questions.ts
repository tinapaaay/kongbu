import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch58')
const words1 = 'vocabulary.working-conditions'
const grammar1 = 'grammar.ppunman-anira'
const words2 = 'vocabulary.pay-stub'
const grammar2 = 'grammar.eumyeon-joketda'
const culture = 'culture.standard-labor-contract'

/** Original draft practice; pending teacher review. */
export const chapter58Questions: Question[] = [
  make({
    id: 'ch58-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“휴일”의 뜻을 고르십시오.',
    choices: ['working day', 'holiday', 'payday', 'night-time'], correctChoiceId: 'b',
    explanation: '휴일 is a holiday or a day off.',
  }),
  make({
    id: 'ch58-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“임금”의 뜻을 고르십시오.',
    choices: ['contract', 'break', 'job duties', 'payment'], correctChoiceId: 'd',
    explanation: '임금 is the payment that you get for your work.',
  }),
  make({
    id: 'ch58-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“궁금하다”의 뜻을 고르십시오.',
    choices: ['to be curious', 'to be tired', 'to be busy', 'to be angry'], correctChoiceId: 'a',
    explanation: '궁금하다 is to be curious or want to know something.',
  }),
  make({
    id: 'ch58-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저희 회사는 점심을 (          ). 그래서 도시락이 필요 없어요.' },
    choices: ['부담해요', '궁금해요', '제공해요', '퇴근해요'], correctChoiceId: 'c',
    explanation: 'The company gives lunch to workers: 제공하다.',
  }),
  make({
    id: 'ch58-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우리는 열두 시부터 한 시까지 (          )이에요. 그때 밥을 먹고 쉬어요.' },
    choices: ['휴게 시간', '근로 시간', '지급 방법', '계약 기간'], correctChoiceId: 'a',
    explanation: 'Time to eat and rest at work is 휴게 시간.',
  }),
  make({
    id: 'ch58-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 월급을 어떻게 받아요?\n나: 매달 (          )' },
    choices: ['열 시간 일해요.', '수습 기간이에요.', '업무 내용이 많아요.', '통장으로 들어와요.'], correctChoiceId: 'd',
    explanation: 'The question is about the payment method: the money goes into a bank account.',
  }),
  make({
    id: 'ch58-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 계약 기간은 이 년입니다. 처음 세 달은 수습 기간입니다. 월요일부터 금요일까지 하루에 여덟 시간 일합니다. 회사에서 기숙사를 제공하지만 식비는 제가 냅니다.' },
    choices: ['토요일에도 일합니다.', '밥값은 직접 냅니다.', '계약 기간은 세 달입니다.', '기숙사가 없습니다.'], correctChoiceId: 'b',
    explanation: '식비는 제가 냅니다: the worker pays for meals.',
  }),
  make({
    id: 'ch58-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 동생은 (          ) 춤도 잘 춰요.' },
    choices: ['노래을 뿐만 아니라', '노래할뿐 만', '노래뿐만 아니라', '노래만 뿐 아니라'], correctChoiceId: 'c',
    explanation: '노래 is a noun, so just add 뿐만 아니라.',
  }),
  make({
    id: 'ch58-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 옷은 색이 (          ) 아주 편해요.' },
    choices: ['예쁠 뿐만 아니라', '예쁘을 뿐만 아니라', '예쁜 뿐만 아니라', '예뻐 뿐만 아니라'], correctChoiceId: 'a',
    explanation: '예쁘다 ends in a vowel, so add ㄹ 뿐만 아니라: 예쁠 뿐만 아니라.',
  }),
  make({
    id: 'ch58-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 산은 (          ) 길도 위험해요.' },
    choices: ['높은 뿐만 아니라', '높 뿐만 아니라', '높아 뿐만 아니라', '높을 뿐만 아니라'], correctChoiceId: 'd',
    explanation: 'The stem ends in a consonant, so add 을 뿐만 아니라: 높을 뿐만 아니라.',
  }),
  make({
    id: 'ch58-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 새로 이사한 집은 어때요?\n나: 아주 마음에 들어요. (          )' },
    choices: ['넓을 뿐만 아니라 너무 시끄러워요.', '넓을 뿐만 아니라 회사에서도 가까워요.', '이사할 뿐만 아니라 싫어요.', '집뿐만 아니라예요.'], correctChoiceId: 'b',
    explanation: 'The person likes the house, so both parts must be good: spacious and close to work.',
  }),
  make({
    id: 'ch58-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['이 가방은 가벼울 뿐만 아니라 튼튼해요.', '고기를뿐만 아니라 생선도 먹어요.', '그 영화는 재미있는 뿐만 아니라 짧아요.', '한국은 겨울을 뿐만 아니라 봄도 추워요.'], correctChoiceId: 'a',
    explanation: '가벼울 뿐만 아니라 is right. The others should be 고기뿐만 아니라, 재미있을 뿐만 아니라, and 겨울뿐만 아니라.',
  }),
  make({
    id: 'ch58-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“세금”의 뜻을 고르십시오.',
    choices: ['bonus', 'insurance', 'tax', 'salary'], correctChoiceId: 'c',
    explanation: '세금 is tax: the money that you pay to the government.',
  }),
  make({
    id: 'ch58-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“기본급”의 뜻을 고르십시오.',
    choices: ['net pay', 'base pay', 'overtime pay', 'meal expense'], correctChoiceId: 'b',
    explanation: '기본 is basic, so 기본급 is the base pay without extras.',
  }),
  make({
    id: 'ch58-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“실수령액”의 뜻을 고르십시오.',
    choices: ['deduction amount', 'total payment', 'national pension', 'net pay'], correctChoiceId: 'd',
    explanation: '실수령액 is the money you actually get after tax and insurance are taken out.',
  }),
  make({
    id: 'ch58-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '추석에 회사에서 (          )을 받아서 부모님께 보내 드렸어요.' },
    choices: ['상여금', '공제액', '보험', '주민세'], correctChoiceId: 'a',
    explanation: '상여금 is a bonus. Many companies give one before big holidays.',
  }),
  make({
    id: 'ch58-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '쌀이 다 (          ) 마트에 가야 돼요.' },
    choices: ['들어와서', '떨어져서', '제공해서', '받아서'], correctChoiceId: 'b',
    explanation: '떨어지다 also means to run out: there is no rice left.',
  }),
  make({
    id: 'ch58-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 병원비가 생각보다 싸네요.\n나: 네, (          )이 있어서 그래요.' },
    choices: ['소득세', '상여금', '연장 근로 수당', '건강보험'], correctChoiceId: 'd',
    explanation: 'Health insurance pays for part of the cost: 건강보험.',
  }),
  make({
    id: 'ch58-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이번 달에는 휴일에 이틀 일했습니다. 그래서 지난달보다 월급이 많습니다. 하지만 명세서를 보니까 세금도 늘었습니다. 월급을 받으면 반은 고향에 보내고 반은 저금합니다.' },
    choices: ['이번 달에는 쉬는 날에 일하지 않았습니다.', '월급이 지난달보다 적습니다.', '월급의 반을 저금합니다.', '세금은 내지 않습니다.'], correctChoiceId: 'c',
    explanation: '반은 고향에 보내고 반은 저금합니다: half is saved.',
  }),
  make({
    id: 'ch58-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이번 겨울에는 눈이 많이 (          ) 좋겠어요.' },
    choices: ['오면', '올면', '와면', '온면'], correctChoiceId: 'a',
    explanation: '오다 ends in a vowel, so add 면: 오면 좋겠어요.',
  }),
  make({
    id: 'ch58-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '주말에 시간이 (          ) 좋겠어요.' },
    choices: ['있면', '있는면', '있어면', '있으면'], correctChoiceId: 'd',
    explanation: 'The stem ends in a consonant, so add 으면: 있으면 좋겠어요.',
  }),
  make({
    id: 'ch58-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '바다 근처에 (          ) 좋겠어요.' },
    choices: ['살으면', '살면', '사면', '산면'], correctChoiceId: 'b',
    explanation: '살다 ends in ㄹ, so just add 면: 살면 좋겠어요.',
  }),
  make({
    id: 'ch58-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일이 면접이지요? 준비는 잘했어요?\n나: 네, (          )' },
    choices: ['면접이 끝나면 좋았어요.', '면접은 어제 했어요.', '꼭 합격하면 좋겠어요.', '면접이 없으면 안 돼요.'], correctChoiceId: 'c',
    explanation: 'The interview is tomorrow, so the person says what they hope for.',
  }),
  make({
    id: 'ch58-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['돈을 많이 벌으면 좋겠어요.', '집이 더 크면 좋겠어요.', '친구가 많는면 좋겠어요.', '날씨가 덥으면 좋겠어요.'], correctChoiceId: 'b',
    explanation: '크면 좋겠어요 is right. The others should be 벌면, 많으면, and 더우면.',
  }),
  make({
    id: 'ch58-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 월급이 계약서에 있는 금액하고 달라요. 어떻게 하죠?\n나: (          )' },
    choices: ['계약서를 버리세요.', '그냥 회사에 가지 마세요.', '명세서를 보고 회사에 물어보세요.', '친구에게 돈을 빌리세요.'], correctChoiceId: 'c',
    explanation: 'Check the pay stub and ask the company first.',
  }),
  make({
    id: 'ch58-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '근로 계약서에 서명하기 전에는 내용을 모두 읽어야 합니다. 이해하지 못하는 말이 있으면 통역을 부탁하세요. 서명한 후에는 한 부를 받아서 잘 보관해야 합니다. 나중에 문제가 생기면 필요합니다.' },
    choices: ['계약서를 받아서 보관해야 합니다.', '계약서는 회사만 가지고 있습니다.', '읽지 않고 서명해도 됩니다.', '통역은 부탁할 수 없습니다.'], correctChoiceId: 'a',
    explanation: '한 부를 받아서 잘 보관해야 합니다: get a copy and keep it.',
  }),
  make({
    id: 'ch58-q027', conceptId: 'culture.standard-labor-contract', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 기숙사비를 제가 내야 하는지 어떻게 알 수 있어요?\n나: (          )' },
    choices: ['근로 계약서를 확인해 보세요.', '기숙사를 청소해 보세요.', '월급을 많이 받으세요.', '다음 달에 이사하세요.'], correctChoiceId: 'a',
    explanation: 'The contract must show how much of the housing cost you pay.',
  }),
  make({
    id: 'ch58-q028', conceptId: 'culture.standard-labor-contract', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 계약 기간은 일 년이고 처음 세 달은 수습 기간입니다. 하루에 여덟 시간 일하고 한 시간 쉽니다. 월급은 매달 십 일에 받습니다. 토요일과 일요일에는 일하지 않습니다.' },
    choices: ['수습 기간이 일 년입니다.', '일주일에 이틀 쉽니다.', '월급은 매주 받습니다.', '하루에 세 시간 쉽니다.'], correctChoiceId: 'b',
    explanation: '토요일과 일요일에는 일하지 않습니다: two days off each week. 수습 기간 is the probationary period.',
  }),
]
