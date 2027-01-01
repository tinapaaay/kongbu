import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch57')
const words1 = 'vocabulary.eps-industries'
const grammar1 = 'grammar.neun-jul-alatda'
const words2 = 'vocabulary.eps-procedures'
const grammar2 = 'grammar.ge-doeda'
const culture = 'culture.employment-permit-system'

/** Original draft practice; pending teacher review. */
export const chapter57Questions: Question[] = [
  make({
    id: 'ch57-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“농업”의 뜻을 고르십시오.',
    choices: ['mining', 'agriculture', 'fishery', 'construction'], correctChoiceId: 'b',
    explanation: '농업 is agriculture: growing rice, vegetables, and fruit.',
  }),
  make({
    id: 'ch57-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“제조업”의 뜻을 고르십시오.',
    choices: ['shipbuilding', 'forestry', 'service', 'manufacturing'], correctChoiceId: 'd',
    explanation: '제조업 is manufacturing: making products in factories.',
  }),
  make({
    id: 'ch57-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“가산점”의 뜻을 고르십시오.',
    choices: ['extra point', 'interview', 'contract', 'industry type'], correctChoiceId: 'a',
    explanation: '가산점 is an extra point that is added to a score.',
  }),
  make({
    id: 'ch57-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 형은 바다에서 물고기를 잡아요. (          )에서 일해요.' },
    choices: ['광업', '임업', '어업', '건설업'], correctChoiceId: 'c',
    explanation: 'Catching fish at sea is 어업, the fishing industry.',
  }),
  make({
    id: 'ch57-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 소와 돼지를 키워 봤어요. 그래서 (          )을 신청하려고 해요.' },
    choices: ['축산업', '조선업', '광업', '제조업'], correctChoiceId: 'a',
    explanation: 'Raising cows and pigs is 축산업, the livestock industry.',
  }),
  make({
    id: 'ch57-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어떤 일을 하고 싶어요?\n나: 저는 집이나 다리를 짓는 일을 좋아해요.\n가: 그럼 (          )이 맞겠네요.' },
    choices: ['농업', '어업', '음식서비스업', '건설업'], correctChoiceId: 'd',
    explanation: 'Building houses and bridges is 건설업, construction.',
  }),
  make({
    id: 'ch57-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 친구들은 모두 다른 일을 합니다. 라이는 식당에서 음식을 만듭니다. 타오는 산에서 나무를 심습니다. 저는 배를 만드는 공장에서 용접을 합니다. 우리는 한 달에 한 번 만나서 이야기합니다.' },
    choices: ['라이는 농업에서 일합니다.', '타오는 임업에서 일합니다.', '글을 쓴 사람은 건설업에서 일합니다.', '세 사람은 매일 만납니다.'], correctChoiceId: 'b',
    explanation: '산에서 나무를 심습니다: planting trees in the mountains is 임업, forestry.',
  }),
  make({
    id: 'ch57-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖에 비가 (          ) 몰랐어요. 우산을 안 가져왔어요.' },
    choices: ['와 줄', '오은 줄', '오는 줄', '온는 줄'], correctChoiceId: 'c',
    explanation: 'It is raining now, so add 는 줄: 오는 줄 몰랐어요.',
  }),
  make({
    id: 'ch57-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 가방이 이렇게 (          ) 몰랐어요.' },
    choices: ['비싼 줄', '비싸는 줄', '비싸은 줄', '비싸 줄'], correctChoiceId: 'a',
    explanation: '비싸다 is an adjective that ends in a vowel, so add ㄴ 줄: 비싼 줄.',
  }),
  make({
    id: 'ch57-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그분은 사장님인데 저는 (          ) 알았어요.' },
    choices: ['학생는 줄', '학생하는 줄', '학생이 줄', '학생인 줄'], correctChoiceId: 'd',
    explanation: '학생 is a noun, so use 인 줄: 학생인 줄 알았어요.',
  }),
  make({
    id: 'ch57-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 안 갔어요. 아직 사무실에 있어요.\n나: 그래요? (          )' },
    choices: ['가는 줄 몰랐어요.', '벌써 퇴근한 줄 알았어요.', '퇴근할 줄 알아요.', '사무실이 큰 줄 알았어요.'], correctChoiceId: 'b',
    explanation: 'The speaker thought that the person had already left, but it wasn’t true.',
  }),
  make({
    id: 'ch57-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['민수 씨가 온 줄 알았어요.', '문이 닫힌는 줄 알았어요.', '시험이 어렵은 줄 몰랐어요.', '집이 멀은 줄 몰랐어요.'], correctChoiceId: 'a',
    explanation: '온 줄 알았어요 is right. The others should be 닫힌 줄, 어려운 줄, and 먼 줄.',
  }),
  make({
    id: 'ch57-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“신입 사원”의 뜻을 고르십시오.',
    choices: ['visa', 'contract', 'new employee', 'skills test'], correctChoiceId: 'c',
    explanation: '신입 사원 is someone who has just joined a company.',
  }),
  make({
    id: 'ch57-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“공지”의 뜻을 고르십시오.',
    choices: ['training', 'notice', 'interview', 'roster'], correctChoiceId: 'b',
    explanation: '공지 is a notice that tells everyone some news.',
  }),
  make({
    id: 'ch57-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“기능 시험”의 뜻을 고르십시오.',
    choices: ['Korean test', 'written contract', 'health check', 'skills test'], correctChoiceId: 'd',
    explanation: '기능 is skill, so 기능 시험 is a skills test.',
  }),
  make({
    id: 'ch57-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '외국에 가려면 여권과 (          )가 필요해요.' },
    choices: ['비자', '공지', '사원', '기능'], correctChoiceId: 'a',
    explanation: 'You need a passport and often a visa: 비자.',
  }),
  make({
    id: 'ch57-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지하철이 버스보다 (          ) 빨라요.' },
    choices: ['아직', '훨씬', '벌써', '거의'], correctChoiceId: 'b',
    explanation: '훨씬 makes a comparison stronger: much faster.',
  }),
  make({
    id: 'ch57-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 계약서에 서명했어요?\n나: 아니요, 아직요. (          )' },
    choices: ['벌써 회사에 배치됐어요.', '어제 서명했어요.', '이름이 뭐예요?', '월급과 근로 시간을 먼저 확인하고 있어요.'], correctChoiceId: 'd',
    explanation: '아직요 means not yet. Check the pay and hours before you sign.',
  }),
  make({
    id: 'ch57-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 작년에 한국어 시험에 합격했습니다. 올해 봄에는 회사와 근로 계약을 했습니다. 지금은 한국에 가기 전에 교육을 받고 있습니다. 한국 문화와 안전에 대해서 배웁니다. 다음 달에 비행기를 탑니다.' },
    choices: ['지금 한국에서 일하고 있습니다.', '시험을 아직 안 봤습니다.', '지금 사전 취업 교육을 받습니다.', '다음 달에 계약을 합니다.'], correctChoiceId: 'c',
    explanation: '한국에 가기 전에 교육을 받고 있습니다: that is 사전 취업 교육.',
  }),
  make({
    id: 'ch57-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '회사가 이사해서 집에서 먼 곳으로 (          ) 됐어요.' },
    choices: ['출근하게', '출근해', '출근한', '출근할게'], correctChoiceId: 'a',
    explanation: 'Add 게 to the stem before 되다: 출근하게 됐어요.',
  }),
  make({
    id: 'ch57-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한국 노래를 자주 듣다가 한국어를 (          ) 됐어요.' },
    choices: ['배웠게', '배우는게', '배워게', '배우게'], correctChoiceId: 'd',
    explanation: 'Add 게 straight to the stem, with no tense: 배우게 됐어요.',
  }),
  make({
    id: 'ch57-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구 소개로 지금 아내를 (          ).' },
    choices: ['만나게 돼었어요', '만나게 됐어요', '만나게 됬어요', '만나게 되어요었'], correctChoiceId: 'b',
    explanation: '되 and 었 join as 됐. 돼었 and 됬 are common spelling mistakes.',
  }),
  make({
    id: 'ch57-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 언제부터 매운 음식을 먹었어요?\n나: (          )' },
    choices: ['매운 음식이 비싸요.', '어제 시장에서 먹게 하세요.', '한국에 온 후에 잘 먹게 됐어요.', '매운 음식을 만들지 마세요.'], correctChoiceId: 'c',
    explanation: '잘 먹게 됐어요 shows a change after coming to Korea.',
  }),
  make({
    id: 'ch57-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['다음 달에 고향에 가게 됐어요.', '저는 요리를 좋아해게 됐어요.', '비가 추우게 됐어요.', '한국에서 살았게 됐어요.'], correctChoiceId: 'a',
    explanation: '가게 됐어요 is right. The others should be 좋아하게 됐어요, 날씨가 추워졌어요, and 살게 됐어요.',
  }),
  make({
    id: 'ch57-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어떤 사람이 돈을 주면 한국 회사를 소개해 준대요.\n나: (          )' },
    choices: ['그럼 빨리 돈을 주세요.', '돈을 더 많이 주세요.', '조심하세요. EPS 센터에 먼저 물어보세요.', '저도 소개해 주세요.'], correctChoiceId: 'c',
    explanation: 'Don’t pay a private person for a job. Ask the official EPS center.',
  }),
  make({
    id: 'ch57-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '고용허가제로 일하는 외국인도 한국인과 같은 노동법의 보호를 받습니다. 월급을 못 받거나 일하다가 다치면 도움을 받을 수 있습니다. 궁금한 것이 있으면 1350으로 전화하세요. 영어나 중국어로도 상담할 수 있습니다.' },
    choices: ['외국인은 노동법과 관계가 없습니다.', '다치면 도움을 받을 수 있습니다.', '1350은 한국어로만 상담합니다.', '월급을 못 받으면 고향에 가야 합니다.'], correctChoiceId: 'b',
    explanation: '일하다가 다치면 도움을 받을 수 있습니다: you can get help if you are hurt at work.',
  }),
  make({
    id: 'ch57-q027', conceptId: 'culture.employment-permit-system', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 고용허가제로 한국에서 일하고 싶어요. 먼저 뭘 해야 돼요?\n나: (          )' },
    choices: ['모르는 사람에게 돈을 보내야 돼요.', '한국에서 집을 사야 돼요.', '한국어 시험을 봐야 돼요.', '먼저 한국에 놀러 가야 돼요.'], correctChoiceId: 'c',
    explanation: 'The first step is the Korean test. Then come the skills test and interview, the contract and training.',
  }),
  make({
    id: 'ch57-q028', conceptId: 'culture.employment-permit-system', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 한국어 시험에 합격했습니다. 지난달에 한국 회사와 근로 계약을 했습니다. 지금은 고향에서 교육을 받고 있습니다. 한국에 도착하면 다시 교육을 받을 겁니다.' },
    choices: ['시험에 떨어졌습니다.', '아직 계약을 하지 않았습니다.', '한국에서는 교육을 받지 않습니다.', '아직 한국에 가지 않았습니다.'], correctChoiceId: 'd',
    explanation: '지금은 고향에서 교육을 받고 있습니다: training is happening at home, before leaving for Korea.',
  }),
]
