import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch25')
const programs = 'vocabulary.education-programs'
const eureo = 'grammar.eureo-purpose'
const joining = 'vocabulary.program-participation'
const ttaemune = 'grammar.gi-ttaemune-reason'
const culture = 'culture.foreign-worker-counseling'

/** Original draft practice; pending teacher review. */
export const chapter25Questions: Question[] = [
  make({
    id: 'ch25-q001', conceptId: programs, format: 'vocabulary', difficulty: 1,
    prompt: '“모집 기간”의 뜻을 고르십시오.',
    choices: ['recruitment period', 'education period', 'course content', 'application method'], correctChoiceId: 'a',
    explanation: '모집 is recruitment and 기간 is a period of time. You sign up during the 모집 기간; classes run during the 교육 기간.',
  }),
  make({
    id: 'ch25-q002', conceptId: programs, format: 'vocabulary', difficulty: 1,
    prompt: '“직업 훈련”의 뜻을 고르십시오.',
    choices: ['safety education', 'job training', 'cultural experience', 'legal education'], correctChoiceId: 'b',
    explanation: '직업 is a job and 훈련 is training.',
  }),
  make({
    id: 'ch25-q003', conceptId: programs, format: 'vocabulary', difficulty: 1,
    prompt: '“방문 접수”의 뜻을 고르십시오.',
    choices: ['phone registration', 'recruitment', 'in-person registration', 'course content'], correctChoiceId: 'c',
    explanation: '방문 is a visit, so you go there to register. Registering by phone is 전화 접수.',
  }),
  make({
    id: 'ch25-q004', conceptId: programs, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '공장의 기계가 위험해요. 그래서 일을 시작할 때 (          )을 받아야 돼요.' },
    choices: ['문화 체험', '컴퓨터 교육', '한국어 교육', '안전 교육'], correctChoiceId: 'd',
    explanation: 'The machines are dangerous (위험해요), so workers need 안전 교육, safety education.',
  }),
  make({
    id: 'ch25-q005', conceptId: programs, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 센터에서 뭐 했어요?\n나: (          )을 했어요. 한복도 입고 떡도 만들었어요.' },
    choices: ['문화 체험', '직업 훈련', '법률 교육', '안전 교육'], correctChoiceId: 'a',
    explanation: 'Wearing hanbok and making rice cake are ways to try Korean culture: 문화 체험.',
  }),
  make({
    id: 'ch25-q006', conceptId: programs, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '<요리 교육 모집>\n교육 기간: 6월 1일 ~ 6월 30일\n모집 기간: 5월 10일 ~ 5월 20일\n신청 방법: 전화 접수' },
    choices: ['요리 교육은 5월에 시작합니다.', '전화로 신청하면 됩니다.', '6월 10일까지 신청하면 됩니다.', '센터에 가서 신청해야 됩니다.'], correctChoiceId: 'b',
    explanation: '신청 방법 is 전화 접수, so you apply by phone. You must apply by May 20 (모집 기간), and classes start on June 1.',
  }),
  make({
    id: 'ch25-q007', conceptId: eureo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '머리를 (          ) 미용실에 갔어요.' },
    choices: ['잘라러', '자르으러', '자르러', '자를러'], correctChoiceId: 'c',
    explanation: 'The stem 자르 ends in a vowel, so add 러: 자르러. 잘라 is only for -아요/어요 forms.',
  }),
  make({
    id: 'ch25-q008', conceptId: eureo, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '사진을 (          ) 바다에 갔어요.' },
    choices: ['찍러', '찍어러', '찍을러', '찍으러'], correctChoiceId: 'd',
    explanation: 'The stem 찍 ends in a consonant, so add 으러: 찍으러.',
  }),
  make({
    id: 'ch25-q009', conceptId: eureo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아주머니가 과일을 (          ) 시장에 가요.' },
    choices: ['팔러', '파러', '팔으러', '팔아러'], correctChoiceId: 'a',
    explanation: 'A stem ending in ㄹ takes 러 with no 으, and ㄹ stays: 팔러.',
  }),
  make({
    id: 'ch25-q010', conceptId: eureo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 저녁마다 공원에 (          ) 가요.' },
    choices: ['걷으러', '걸으러', '걷러', '걸러'], correctChoiceId: 'b',
    explanation: 'In 걷다 (to walk), ㄷ changes to ㄹ before a vowel, and 으 stays: 걸으러.',
  }),
  make({
    id: 'ch25-q011', conceptId: eureo, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지금 어디에 가요?\n나: (          )' },
    choices: ['네, 우체국이에요.', '우체국에 가러 소포를 보내요.', '소포를 보내러 우체국에 가요.', '소포를 보내러 상자를 샀어요.'], correctChoiceId: 'c',
    explanation: 'Say the purpose first (보내러), then the movement (우체국에 가요). 사다 is not a movement verb, so it cannot follow -(으)러.',
  }),
  make({
    id: 'ch25-q012', conceptId: eureo, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['옷을 사러 돈을 모았어요.', '물을 마시으러 부엌에 가요.', '친구를 돕으러 왔어요.', '책을 읽으러 도서관에 다녀요.'], correctChoiceId: 'd',
    explanation: '읽으러 도서관에 다녀요 is right. The others should be 사려고 (모으다 is not movement), 마시러, and 도우러.',
  }),
  make({
    id: 'ch25-q013', conceptId: joining, format: 'vocabulary', difficulty: 1,
    prompt: '“상담을 받다”의 뜻을 고르십시오.',
    choices: ['to receive counseling', 'to take a class', 'to volunteer', 'to be worried'], correctChoiceId: 'a',
    explanation: '상담 is counseling or advice, and 받다 is to receive.',
  }),
  make({
    id: 'ch25-q014', conceptId: joining, format: 'vocabulary', difficulty: 1,
    prompt: '“행사에 참여하다”의 뜻을 고르십시오.',
    choices: ['to use interpretation services', 'to participate in an event', 'to receive free medical treatment', 'to bring (something to someone)'], correctChoiceId: 'b',
    explanation: '행사 is an event and 참여하다 is to take part.',
  }),
  make({
    id: 'ch25-q015', conceptId: joining, format: 'vocabulary', difficulty: 1,
    prompt: '“참가 대상”의 뜻을 고르십시오.',
    choices: ['registration method', 'competition categories', 'participation eligibility', 'prize details'], correctChoiceId: 'c',
    explanation: '참가 대상 tells you who can take part. On its own, 대상 can also mean the Grand Prize.',
  }),
  make({
    id: 'ch25-q016', conceptId: joining, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일 새 회사에 처음 가요. 그래서 좀 (          ).' },
    choices: ['맞아요', '갖다줘요', '참여해요', '떨려요'], correctChoiceId: 'd',
    explanation: 'Before a first day at work you may feel nervous: 떨려요, from 떨리다.',
  }),
  make({
    id: 'ch25-q017', conceptId: joining, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 의사 선생님을 만나고 돈을 얼마 냈어요?\n나: 안 냈어요. 센터에서 (          )를 받았어요.' },
    choices: ['무료 진료', '자원 봉사', '전화번호', '한국 노래'], correctChoiceId: 'a',
    explanation: '무료 is free of charge, and 진료 is seeing a doctor. That is why no money was paid.',
  }),
  make({
    id: 'ch25-q018', conceptId: joining, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '춤 대회에서 많은 사람들이 지훈 씨를 제일 좋아했어요. 그래서 지훈 씨가 (          )을 받았어요.' },
    choices: ['참가 대상', '인기상', '접수 기간', '접수 방법'], correctChoiceId: 'b',
    explanation: 'The Popularity Award, 인기상, goes to the person the audience likes most.',
  }),
  make({
    id: 'ch25-q019', conceptId: ttaemune, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '방이 (          ) 창문을 열었어요.' },
    choices: ['더우기 때문에', '더워기 때문에', '덥기 때문에', '더운기 때문에'], correctChoiceId: 'c',
    explanation: 'ㅂ changes only before a vowel. 기 starts with a consonant, so 덥 stays: 덥기 때문에.',
  }),
  make({
    id: 'ch25-q020', conceptId: ttaemune, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제 밤늦게까지 (          ) 오늘 피곤해요.' },
    choices: ['일해기 때문에', '일하었기 때문에', '일한기 때문에', '일했기 때문에'], correctChoiceId: 'd',
    explanation: 'The work is finished, so use the past: 일했 + 기 때문에.',
  }),
  make({
    id: 'ch25-q021', conceptId: ttaemune, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 창문을 닫았어요.' },
    choices: ['바람 때문에', '바람이 때문에', '바람을 때문에', '바람기 때문에'], correctChoiceId: 'a',
    explanation: 'After a noun, use 때문에 by itself, with no particle and no 기: 바람 때문에, because of the wind.',
  }),
  make({
    id: 'ch25-q022', conceptId: ttaemune, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 (          ) 회사에 안 가요.' },
    choices: ['일요일기 때문에', '일요일이기 때문에', '일요일이 때문에', '일요일인기 때문에'], correctChoiceId: 'b',
    explanation: '“Because it is Sunday” comes from 일요일이다. Take away 다 and add 기 때문에: 일요일이기 때문에.',
  }),
  make({
    id: 'ch25-q023', conceptId: ttaemune, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 회사에 갈 때 버스를 안 타요?\n나: (          )' },
    choices: ['네, 버스를 타세요.', '버스를 타기 때문에 가까워요.', '집이 가깝기 때문에 걸어가요.', '정류장이 어디에 있어요?'], correctChoiceId: 'c',
    explanation: '왜 asks for a reason. The reason comes first (집이 가깝기 때문에), then the result (걸어가요).',
  }),
  make({
    id: 'ch25-q024', conceptId: ttaemune, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['비가 오기 때문에 우산을 가져가세요.', '눈이 아파기 때문에 안과에 갔어요.', '숙제가 때문에 바빠요.', '값이 싸기 때문에 이 가게에 자주 와요.'], correctChoiceId: 'd',
    explanation: '싸기 때문에 is right. The others should be 오니까 (before a command), 아프기 때문에, and 숙제 때문에.',
  }),
  make({
    id: 'ch25-q025', conceptId: culture, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '투안 씨는 한국어가 어려워요. 그래서 외국인력상담센터에 전화해서 (          ).' },
    choices: ['베트남어로 상담을 받았어요', '소포를 부쳤어요', '통장 정리를 했어요', '약을 샀어요'], correctChoiceId: 'a',
    explanation: 'The center gives counseling by phone in many languages, so you do not need to speak Korean.',
  }),
  make({
    id: 'ch25-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '라흐만 씨는 회사 일 때문에 걱정이 많았습니다. 그래서 어제 외국인력상담센터에 전화했습니다. 벵골어로 이야기했기 때문에 쉬웠습니다.' },
    choices: ['라흐만 씨는 어제 상담센터에 찾아갔습니다.', '라흐만 씨는 전화로 상담을 받았습니다.', '라흐만 씨는 한국어로 이야기했습니다.', '라흐만 씨는 걱정이 없었습니다.'], correctChoiceId: 'b',
    explanation: '전화했습니다 tells you he called. He spoke Bengali (벵골어), not Korean, and he was worried about work.',
  }),
  make({
    id: 'ch25-q027', conceptId: 'culture.foreign-worker-counseling', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회사에 문제가 있어요. 그런데 저는 한국어를 잘 못해요.\n나: (          )' },
    choices: ['우체국에 가 보세요.', '약국에 물어보세요.', '외국인력상담센터에 전화해 보세요.', '은행에서 번호표를 뽑으세요.'], correctChoiceId: 'c',
    explanation: 'The counseling center (외국인력상담센터) helps with work problems by phone in many languages.',
  }),
  make({
    id: 'ch25-q028', conceptId: 'culture.foreign-worker-counseling', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '티엔 씨는 외국인력상담센터에 전화했습니다. 회사 일과 한국 생활을 물어봤습니다. 상담원이 베트남어로 이야기해서 편했습니다. 다음에도 또 전화하려고 합니다.' },
    choices: ['센터에 직접 찾아갔습니다.', '한국어로 상담했습니다.', '다시 전화하지 않으려고 합니다.', '한국 생활도 물어봤습니다.'], correctChoiceId: 'd',
    explanation: '회사 일과 한국 생활을 물어봤습니다: Tien asked about work and about life in Korea, by phone and in Vietnamese.',
  }),
]
