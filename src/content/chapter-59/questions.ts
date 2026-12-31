import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch59')
const words1 = 'vocabulary.foreigner-registration'
const grammar1 = 'grammar.deorado'
const words2 = 'vocabulary.extending-stay'
const grammar2 = 'grammar.neunji-reason'
const culture = 'culture.residence-card'

/** Original draft practice; pending teacher review. */
export const chapter59Questions: Question[] = [
  make({
    id: 'ch59-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“여권”의 뜻을 고르십시오.',
    choices: ['receipt', 'list', 'passport', 'lease agreement'], correctChoiceId: 'c',
    explanation: '여권 is a passport. You need it to travel to another country.',
  }),
  make({
    id: 'ch59-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“수수료”의 뜻을 고르십시오.',
    choices: ['processing fee', 'photo', 'application form', 'non-member'], correctChoiceId: 'a',
    explanation: '수수료 is the fee that you pay for a service.',
  }),
  make({
    id: 'ch59-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“제출하다”의 뜻을 고르십시오.',
    choices: ['to repeat', 'to submit', 'to visit', 'to receive'], correctChoiceId: 'b',
    explanation: '제출하다 is to hand in documents.',
  }),
  make({
    id: 'ch59-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '집을 빌릴 때는 집주인하고 (          )를 써요.' },
    choices: ['여권용 사진', '마약 검사 확인서', '사업자등록증 사본', '임대차 계약서'], correctChoiceId: 'd',
    explanation: 'When you rent a home, you sign a lease agreement: 임대차 계약서.',
  }),
  make({
    id: 'ch59-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 물건은 산 날부터 7일 (          )에 바꿀 수 있어요.' },
    choices: ['이내', '이상', '목록', '정확히'], correctChoiceId: 'a',
    explanation: '이내 means within: within seven days.',
  }),
  make({
    id: 'ch59-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 신청서에 전화번호를 잘못 썼어요.\n나: 괜찮아요. (          )' },
    choices: ['반복하세요.', '비회원이에요.', '지금 고치면 돼요.', '벌써 다 받았어요.'], correctChoiceId: 'c',
    explanation: '고치다 is to revise or correct what is wrong.',
  }),
  make({
    id: 'ch59-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 외국인 등록증을 신청했습니다. 여권과 사진, 신청서를 냈습니다. 카드는 삼 주쯤 후에 나온다고 합니다. 저는 시간이 없어서 우편으로 받기로 했습니다.' },
    choices: ['카드를 어제 받았습니다.', '카드를 우편으로 받을 겁니다.', '사진을 안 냈습니다.', '아직 신청하지 않았습니다.'], correctChoiceId: 'b',
    explanation: '우편으로 받기로 했습니다: the card will come by mail.',
  }),
  make({
    id: 'ch59-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '좀 (          ) 약을 꼭 다 드세요.' },
    choices: ['쓰다도', '써더라도', '쓴더라도', '쓰더라도'], correctChoiceId: 'd',
    explanation: 'Add 더라도 straight to the stem: 쓰더라도, even if it tastes bitter.',
  }),
  make({
    id: 'ch59-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 이야기를 (          ) 놀라지 마세요.' },
    choices: ['들더라도', '듣더라도', '들으더라도', '들었더도'], correctChoiceId: 'b',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣더라도.',
  }),
  make({
    id: 'ch59-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 일찍 일어나는 것이 좋아요.' },
    choices: ['휴일이더라도', '휴일더라도', '휴일하더라도', '휴일은더라도'], correctChoiceId: 'a',
    explanation: '휴일 is a noun that ends in a consonant, so use 이더라도.',
  }),
  make({
    id: 'ch59-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일 눈이 많이 온대요. 그래도 산에 갈 거예요?\n나: 네, (          )' },
    choices: ['눈이 안 와서 갈 거예요.', '눈이 와서 안 갈 거예요.', '눈이 오더라도 갈 거예요.', '눈이 오면 안 갈 거예요.'], correctChoiceId: 'c',
    explanation: '네 means the plan doesn’t change: even if it snows.',
  }),
  make({
    id: 'ch59-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['멀은더라도 걸어갈래요.', '바빠더라도 밥은 먹어요.', '힘든더라도 참으세요.', '비싸더라도 좋은 신발을 사세요.'], correctChoiceId: 'd',
    explanation: '비싸더라도 is right. The others should be 멀더라도, 바쁘더라도, and 힘들더라도.',
  }),
  make({
    id: 'ch59-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“연장하다”의 뜻을 고르십시오.',
    choices: ['to extend', 'to cancel', 'to return', 'to expire'], correctChoiceId: 'a',
    explanation: '연장하다 is to make a period longer.',
  }),
  make({
    id: 'ch59-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“귀국하다”의 뜻을 고르십시오.',
    choices: ['to change jobs', 'to ask', 'to return to one’s home country', 'to get permission'], correctChoiceId: 'c',
    explanation: '귀 is return and 국 is country: 귀국하다.',
  }),
  make({
    id: 'ch59-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“이직하다”의 뜻을 고르십시오.',
    choices: ['to extend a stay', 'to change jobs', 'to be full', 'to register'], correctChoiceId: 'b',
    explanation: '이직하다 is to leave one job and start another.',
  }),
  make({
    id: 'ch59-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 카드는 올해까지만 쓸 수 있어요. 12월 31일에 (          ).' },
    choices: ['체류돼요', '이직해요', '만료돼요', '물어봐요'], correctChoiceId: 'c',
    explanation: '만료되다 is to expire: the card can’t be used after that day.',
  }),
  make({
    id: 'ch59-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '예약이 다 (          ) 다음 주에 와야 돼요.' },
    choices: ['차서', '찬데', '쳐서', '추워서'], correctChoiceId: 'a',
    explanation: '차다 also means to be full: there are no places left.',
  }),
  make({
    id: 'ch59-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 요즘 리나 씨 소식 들었어요?\n나: 네, (          )' },
    choices: ['내일 물어볼 거예요.', '소식이 짜요.', '여유가 있으세요?', '다음 달에 고향으로 돌아간대요.'], correctChoiceId: 'd',
    explanation: '소식 is news about someone, so the answer tells what Rina is doing.',
  }),
  make({
    id: 'ch59-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 체류 기간은 내년 삼월에 끝납니다. 회사에서 계속 일하자고 해서 기간을 연장하려고 합니다. 필요한 서류는 회사에서 준비해 준다고 합니다. 저는 여권만 가져가면 됩니다.' },
    choices: ['내년 삼월에 이직합니다.', '한국에서 더 일하고 싶어 합니다.', '서류를 혼자 준비합니다.', '체류 기간이 벌써 끝났습니다.'], correctChoiceId: 'b',
    explanation: '기간을 연장하려고 합니다: the writer plans to stay and work longer.',
  }),
  make({
    id: 'ch59-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 많이 (          ) 전화를 안 받아요.' },
    choices: ['바쁘은지', '바빠지', '바쁜지', '바쁘는지'], correctChoiceId: 'c',
    explanation: '바쁘다 is an adjective that ends in a vowel, so add ㄴ지: 바쁜지.',
  }),
  make({
    id: 'ch59-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '옆집에 아이가 (          ) 항상 시끄러워요.' },
    choices: ['있은지', '있는지', '있언지', '인지는'], correctChoiceId: 'b',
    explanation: '있다 and 없다 take 는지: 있는지.',
  }),
  make({
    id: 'ch59-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밤에 비가 (          ) 아침에 길이 젖어 있었어요.' },
    choices: ['오는지', '올지', '온은지', '왔는지'], correctChoiceId: 'd',
    explanation: 'It had already rained, so use -았/었는지: 왔는지.',
  }),
  make({
    id: 'ch59-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 식당 앞에 사람이 많네요.\n나: 네, (          )' },
    choices: ['음식이 맛있는지 늘 줄을 서요.', '음식이 맛있는지 드세요.', '줄을 서는지 맛있으세요?', '사람이 없는지 많아요.'], correctChoiceId: 'a',
    explanation: 'The speaker guesses the reason (the food must be good) for what they see (the line).',
  }),
  make({
    id: 'ch59-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['피곤하은지 일찍 자요.', '집이 머는지 늦게 와요.', '저 가게는 물건이 좋은지 손님이 많아요.', '매워는지 물을 마셔요.'], correctChoiceId: 'c',
    explanation: '좋은지 is right. The others should be 피곤한지, 먼지, and 매운지.',
  }),
  make({
    id: 'ch59-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 은행에서 통장을 만들고 싶은데요.\n나: 네, 신분증 좀 보여 주세요. 여권이나 (          )이 있으세요?' },
    choices: ['외국인 등록증', '급여 명세서', '비행기 표', '사진'], correctChoiceId: 'a',
    explanation: 'The residence card works as ID at a bank: 외국인 등록증.',
  }),
  make({
    id: 'ch59-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '출입국·외국인사무소에 갈 때는 먼저 예약을 해야 합니다. 하이코리아 홈페이지에서 날짜와 시간을 고르면 됩니다. 한국어가 어려우면 1345에 전화해서 물어보세요. 예약한 날에는 서류를 모두 가지고 가야 합니다.' },
    choices: ['예약 없이 가는 것이 좋습니다.', '서류는 나중에 냅니다.', '1345에서는 물어볼 수 없습니다.', '인터넷으로 예약할 수 있습니다.'], correctChoiceId: 'd',
    explanation: '하이코리아 홈페이지에서 날짜와 시간을 고르면 됩니다: you book on the website.',
  }),
  make({
    id: 'ch59-q027', conceptId: 'culture.residence-card', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 다른 동네로 이사했어요. 뭘 해야 돼요?\n나: (          )' },
    choices: ['등록증을 버려야 돼요.', '한국어 시험을 다시 봐야 돼요.', '바뀐 주소를 신고해야 돼요.', '고향에 갔다 와야 돼요.'], correctChoiceId: 'c',
    explanation: 'If you move, you must report your new address. You can ask how by calling 1345.',
  }),
  make({
    id: 'ch59-q028', conceptId: 'culture.residence-card', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '한국에 온 지 두 달이 되었습니다. 어제 외국인 등록을 신청했습니다. 신청서와 여권, 사진, 집 계약서를 냈습니다. 등록증은 몇 주 후에 받을 수 있다고 합니다.' },
    choices: ['사진은 내지 않았습니다.', '한국에 온 지 일 년이 되었습니다.', '등록증을 어제 받았습니다.', '등록증을 아직 받지 못했습니다.'], correctChoiceId: 'd',
    explanation: '몇 주 후에 받을 수 있다고 합니다: the card will be ready in a few weeks.',
  }),
]
