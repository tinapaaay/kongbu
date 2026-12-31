import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch60')
const words1 = 'vocabulary.insurance-benefits'
const grammar1 = 'grammar.neun-barame'
const words2 = 'vocabulary.worker-insurance'
const grammar2 = 'grammar.euryeomyeon'
const culture = 'culture.insurance-for-workers'

/** Original draft practice; pending teacher review. */
export const chapter60Questions: Question[] = [
  make({
    id: 'ch60-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“혜택”의 뜻을 고르십시오.',
    choices: ['proof', 'benefit', 'employer', 'premium'], correctChoiceId: 'b',
    explanation: '혜택 is a benefit: something good that you receive.',
  }),
  make({
    id: 'ch60-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“누구나”의 뜻을 고르십시오.',
    choices: ['someone', 'no one', 'nobody else', 'anyone'], correctChoiceId: 'd',
    explanation: '누구나 means anyone: it is open to all people.',
  }),
  make({
    id: 'ch60-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“입원하다”의 뜻을 고르십시오.',
    choices: ['to be hospitalized', 'to leave the hospital', 'to have surgery', 'to take medicine'], correctChoiceId: 'a',
    explanation: '입원하다 is to stay in a hospital for treatment.',
  }),
  make({
    id: 'ch60-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 매달 보험료를 십만 원씩 (          ).' },
    choices: ['받아요', '타요', '내요', '입원해요'], correctChoiceId: 'c',
    explanation: '보험료 is the money you pay to the insurer, so use 내다.',
  }),
  make({
    id: 'ch60-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '점심을 급하게 먹어서 (          ). 배가 아프고 답답해요.' },
    choices: ['체했어요', '가입했어요', '청구했어요', '낫았어요'], correctChoiceId: 'a',
    explanation: '체하다 is to have indigestion after eating too fast.',
  }),
  make({
    id: 'ch60-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 공장에서 일하다가 손을 다쳤어요.\n나: 그럼 (          )을 신청할 수 있어요.' },
    choices: ['국민연금', '퇴직금', '벌금', '산재보험금'], correctChoiceId: 'd',
    explanation: '산재보험 covers accidents at work.',
  }),
  make({
    id: 'ch60-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 지난달에 배가 많이 아파서 수술을 받았습니다. 병원에 닷새 동안 있었습니다. 병원비가 많이 나올까 봐 걱정했습니다. 그런데 건강보험이 있어서 생각보다 적게 냈습니다.' },
    choices: ['병원에 한 달 동안 있었습니다.', '건강보험으로 병원비가 줄었습니다.', '수술을 안 받았습니다.', '병원비를 안 냈습니다.'], correctChoiceId: 'b',
    explanation: '건강보험이 있어서 생각보다 적게 냈습니다: insurance made the bill smaller.',
  }),
  make({
    id: 'ch60-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '갑자기 배가 (          ) 회의에 못 갔어요.' },
    choices: ['아파는 바람에', '아픈 바람에', '아프는지', '아파서'], correctChoiceId: 'd',
    explanation: '아프다 is an adjective, so -는 바람에 can’t be used. Use 아파서.',
  }),
  make({
    id: 'ch60-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '열쇠를 (          ) 집에 못 들어갔어요.' },
    choices: ['잃어버리는 바람에', '잃어버렸는 바람에', '잃어버릴 바람에', '잃어버려 바람에'], correctChoiceId: 'a',
    explanation: 'Use -는 바람에 even for something in the past: 잃어버리는 바람에.',
  }),
  make({
    id: 'ch60-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '버스에서 (          ) 내릴 곳을 지나갔어요.' },
    choices: ['졸는 바람에', '졸은 바람에', '조는 바람에', '졸으는 바람에'], correctChoiceId: 'c',
    explanation: '졸다 (to doze) loses ㄹ before 는: 조는 바람에.',
  }),
  make({
    id: 'ch60-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 왜 모임에 안 왔어요?\n나: 미안해요. (          )' },
    choices: ['모임이 끝나는 바람에 갈게요.', '아이가 갑자기 열이 나는 바람에 못 갔어요.', '모임에 가는 바람에 재미있었어요.', '내일 가는 바람에 쉬세요.'], correctChoiceId: 'b',
    explanation: 'Something sudden (a child’s fever) caused the bad result (not going).',
  }),
  make({
    id: 'ch60-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['늦잠을 자는 바람에 비행기를 놓쳤어요.', '비가 온 바람에 옷이 젖었어요.', '날씨가 추운 바람에 감기에 걸렸어요.', '길이 막히는 바람에 일찍 나오세요.'], correctChoiceId: 'a',
    explanation: '자는 바람에 is right. The others should be 오는 바람에, 추워서, and 막히니까.',
  }),
  make({
    id: 'ch60-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“퇴직금”의 뜻을 고르십시오.',
    choices: ['fine', 'unpaid wages', 'severance pay', 'premium'], correctChoiceId: 'c',
    explanation: '퇴직 is leaving a job, so 퇴직금 is severance pay.',
  }),
  make({
    id: 'ch60-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“질병”의 뜻을 고르십시오.',
    choices: ['illness', 'death', 'injury', 'disaster'], correctChoiceId: 'a',
    explanation: '질병 is an illness or disease.',
  }),
  make({
    id: 'ch60-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“일시금”의 뜻을 고르십시오.',
    choices: ['monthly payment', 'lump sum', 'medical bill', 'bonus'], correctChoiceId: 'b',
    explanation: '일시금 is money that is paid all at one time.',
  }),
  make({
    id: 'ch60-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '담배를 피우면 안 되는 곳에서 피우면 (          )을 내야 해요.' },
    choices: ['퇴직금', '보험금', '상여금', '벌금'], correctChoiceId: 'd',
    explanation: '벌금 is a fine: money you pay for breaking a rule.',
  }),
  make({
    id: 'ch60-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '보험금을 받을 때 의사가 써 준 (          )가 필요해요.' },
    choices: ['계약서', '진단서', '설명서', '영수증'], correctChoiceId: 'b',
    explanation: '진단서 is the paper on which a doctor writes what is wrong.',
  }),
  make({
    id: 'ch60-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회사에서 두 달 동안 월급을 못 받았어요.\n나: 그 (          )은 보증보험으로 받을 수 있을 거예요. 먼저 상담해 보세요.' },
    choices: ['퇴직금', '의료비', '체불 임금', '벌금'], correctChoiceId: 'c',
    explanation: '체불 임금 is wages that the company hasn’t paid.',
  }),
  make({
    id: 'ch60-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 두 달 후에 고향으로 돌아갑니다. 비행기 표는 귀국비용보험으로 살 겁니다. 퇴직금은 출국만기보험으로 받습니다. 그래서 다음 주에 센터에 가서 필요한 서류를 물어보려고 합니다.' },
    choices: ['벌써 고향에 돌아갔습니다.', '비행기 표를 이미 샀습니다.', '퇴직금을 받을 수 없습니다.', '서류에 대해서 물어볼 겁니다.'], correctChoiceId: 'd',
    explanation: '필요한 서류를 물어보려고 합니다: the writer will ask about the documents.',
  }),
  make({
    id: 'ch60-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '공항에 (          ) 몇 번 버스를 타야 돼요?' },
    choices: ['가려면', '가러면', '갈려면', '가면려'], correctChoiceId: 'a',
    explanation: '가다 ends in a vowel, so add 려면: 가려면.',
  }),
  make({
    id: 'ch60-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '김치를 (          ) 배추가 필요해요.' },
    choices: ['만들으려면', '만드려면', '만들려면', '만들러면'], correctChoiceId: 'c',
    explanation: '만들다 ends in ㄹ, so just add 려면: 만들려면.',
  }),
  make({
    id: 'ch60-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 노래를 (          ) 여기를 누르세요.' },
    choices: ['듣으려면', '들으려면', '들려면', '듣려면'], correctChoiceId: 'b',
    explanation: 'ㄷ changes to ㄹ before 으려면: 들으려면.',
  }),
  make({
    id: 'ch60-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국어를 잘하고 싶어요.\n나: (          )' },
    choices: ['잘하려면 매일 조금씩 말해 보세요.', '잘하려면 어제 공부했어요.', '한국어를 잘하는 바람에 힘들어요.', '공부하려면 잘했어요.'], correctChoiceId: 'a',
    explanation: 'The answer says what to do to reach the goal: speak a little every day.',
  }),
  make({
    id: 'ch60-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['살을 빼려면 어제 운동했어요.', '책을 빌리으려면 카드가 필요해요.', '사진을 찍려면 저기가 좋아요.', '건강하게 살려면 잘 자야 돼요.'], correctChoiceId: 'd',
    explanation: '살려면 is right. The others should be 살을 빼려고, 빌리려면, and 찍으려면.',
  }),
  make({
    id: 'ch60-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 산재보험료는 제가 내야 돼요?\n나: (          )' },
    choices: ['네, 매일 내야 돼요.', '아니요, 사업주가 내요.', '네, 친구가 내요.', '아니요, 의사가 내요.'], correctChoiceId: 'b',
    explanation: 'The employer pays for industrial accident insurance.',
  }),
  make({
    id: 'ch60-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '일하다가 다치면 먼저 관리자에게 알리고 병원에 가야 합니다. 의사에게 언제 어디에서 어떻게 다쳤는지 자세히 말하세요. 진단서와 영수증은 버리지 말고 모아 두세요. 나중에 보험금을 청구할 때 필요합니다.' },
    choices: ['다치면 병원에 가지 않아도 됩니다.', '영수증은 버려도 됩니다.', '서류를 잘 모아 두어야 합니다.', '의사에게 말하면 안 됩니다.'], correctChoiceId: 'c',
    explanation: '진단서와 영수증은 버리지 말고 모아 두세요: keep the papers.',
  }),
  make({
    id: 'ch60-q027', conceptId: 'culture.insurance-for-workers', format: 'vocabulary', difficulty: 1,
    prompt: '일하다가 다쳤을 때 도움을 받는 보험은 무엇입니까?',
    choices: ['산재보험', '국민연금', '고용보험', '귀국비용보험'], correctChoiceId: 'a',
    explanation: '산재보험 is industrial accident insurance, and the employer pays for it. 귀국비용보험 is for the trip home.',
  }),
  make({
    id: 'ch60-q028', conceptId: 'culture.insurance-for-workers', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 다음 달에 고향으로 돌아갑니다. 그래서 1350에 전화해서 보험금에 대해 물어봤습니다. 상담원이 필요한 서류를 알려 줬습니다. 한국을 떠나기 전에 신청하려고 합니다.' },
    choices: ['벌써 고향에 돌아갔습니다.', '떠나기 전에 보험금을 신청할 겁니다.', '필요한 서류가 없습니다.', '한국에서 계속 일할 겁니다.'], correctChoiceId: 'b',
    explanation: '한국을 떠나기 전에 신청하려고 합니다: the writer will make the claim before leaving.',
  }),
]
