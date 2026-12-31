import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch31')
const words1 = 'vocabulary.work-attire'
const grammar1 = 'grammar.a-eo-boida'
const words2 = 'vocabulary.work-attitude'
const grammar2 = 'grammar.ge-adverb'
const culture = 'culture.workplace-language'

/** Original draft practice; pending teacher review. */
export const chapter31Questions: Question[] = [
  make({
    id: 'ch31-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“작업복”의 뜻을 고르십시오.',
    choices: ['work clothes', 'formal wear', 'business suit', 'necktie'], correctChoiceId: 'a',
    explanation: '작업복 are the clothes you wear to do your work. 정장 is formal wear, and 양복 is a business suit.',
  }),
  make({
    id: 'ch31-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“단추를 잠그다”의 뜻을 고르십시오.',
    choices: ['to zip up', 'to button up', 'to unbutton', 'to tie a tie'], correctChoiceId: 'b',
    explanation: '단추 is a button. 단추를 잠그다 is to button up, and 단추를 풀다 is to unbutton.',
  }),
  make({
    id: 'ch31-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“갈아입다”의 뜻을 고르십시오.',
    choices: ['to take off', 'to be neat', 'to change one’s clothes', 'to unzip'], correctChoiceId: 'c',
    explanation: '갈아입다 is to take off what you are wearing and put on something else.',
  }),
  make({
    id: 'ch31-q004', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '집에 와서 양복을 벗고 편한 옷으로 (          ).' },
    choices: ['잠갔어요', '올렸어요', '풀었어요', '갈아입었어요'], correctChoiceId: 'd',
    explanation: 'The person took off the suit and put on comfortable clothes: (옷)으로 갈아입다.',
  }),
  make({
    id: 'ch31-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 바람이 많이 불어서 추워요.\n나: 그럼 잠바 지퍼를 (          ).' },
    choices: ['올리세요', '내리세요', '매세요', '벗으세요'], correctChoiceId: 'a',
    explanation: 'When it is cold, you zip up your jacket: 지퍼를 올리다. 내리다 is to unzip.',
  }),
  make({
    id: 'ch31-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 친구 결혼식에 정장을 입고 갈 거예요.\n나: 그럼 넥타이도 (          ) 거예요?' },
    choices: ['잠글', '맬', '신을', '올릴'], correctChoiceId: 'b',
    explanation: 'The verb for putting on a tie is 매다: 넥타이를 매다.',
  }),
  make({
    id: 'ch31-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 빵 공장에서 일합니다. 공장에 오면 먼저 하얀색 작업복으로 갈아입고 모자를 씁니다. 제 작업복에는 단추가 없고 지퍼가 있습니다. 일이 끝나면 다시 제 옷을 입고 집에 갑니다.' },
    choices: ['작업복을 입고 집에 갑니다.', '작업복에 단추가 있습니다.', '일할 때 모자를 씁니다.', '작업복은 까만색입니다.'], correctChoiceId: 'c',
    explanation: '모자를 씁니다 comes right after changing into work clothes. The work clothes are white, have a zipper, and stay at the factory.',
  }),
  make({
    id: 'ch31-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 시계는 아주 (          ). 얼마예요?' },
    choices: ['비싸고 보여요', '비싼 보여요', '비싸어 보여요', '비싸 보여요'], correctChoiceId: 'd',
    explanation: 'Take 비싸요, remove 요, and add 보여요: 비싸 보여요.',
  }),
  make({
    id: 'ch31-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '동료들이 아침부터 (          ). 제가 도와줄 거예요.' },
    choices: ['바빠 보여요', '바쁘어 보여요', '바쁘 보여요', '바뻐 보여요'], correctChoiceId: 'a',
    explanation: 'In 바쁘다, ㅡ drops and ㅏ comes before it, so add 아: 바빠 보여요.',
  }),
  make({
    id: 'ch31-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 책은 글씨가 많아서 (          ).' },
    choices: ['어렵어 보여요', '어려워 보여요', '어려 보여요', '어려운 보여요'], correctChoiceId: 'b',
    explanation: 'In 어렵다, ㅂ changes to 우: 어려우 + 어 → 어려워 보여요.',
  }),
  make({
    id: 'ch31-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 영화 어때요?\n나: 아직 못 봤지만 사진을 보면 (          ).' },
    choices: ['재미있게 봤어요', '재미있었어요', '재미있어 보여요', '재미있지 마세요'], correctChoiceId: 'c',
    explanation: 'The person has not seen the movie and judges it from the pictures: 재미있어 보여요.',
  }),
  make({
    id: 'ch31-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저 신발은 편하 보여요.', '이 상자는 가볍어 보여요.', '이 바지는 길아 보여요.', '이 김치는 매워 보여요.'], correctChoiceId: 'd',
    explanation: '매워 보여요 is right. The others should be 편해, 가벼워, and 길어.',
  }),
  make({
    id: 'ch31-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“존중하다”의 뜻을 고르십시오.',
    choices: ['to respect', 'to ignore', 'to compliment', 'to use'], correctChoiceId: 'a',
    explanation: '존중하다 is to treat a person or an opinion as important. The opposite idea is 무시하다.',
  }),
  make({
    id: 'ch31-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“불쾌하다”의 뜻을 고르십시오.',
    choices: ['to be positive', 'to be displeased', 'to be diligent', 'to be polite'], correctChoiceId: 'b',
    explanation: '불쾌하다 is to feel bad because of what someone said or did.',
  }),
  make({
    id: 'ch31-q015', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '처음 만난 사람에게 반말을 하면 안 돼요. (          ) 해야 돼요.' },
    choices: ['칭찬을', '작업을', '존댓말을', '무시를'], correctChoiceId: 'c',
    explanation: 'The opposite of 반말 is 존댓말, respectful speech.',
  }),
  make({
    id: 'ch31-q016', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 반장님은 어떤 분이세요?\n나: 일이 힘들 때도 “우리는 할 수 있어요!” 하고 말씀하세요. 정말 (          ) 분이세요.' },
    choices: ['부정적인', '예의가 없는', '불쾌한', '긍정적인'], correctChoiceId: 'd',
    explanation: 'Saying “We can do it!” when work is hard shows a positive attitude: 긍정적이다 → 긍정적인 분.',
  }),
  make({
    id: 'ch31-q017', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밤늦게 큰 소리로 노래하면 옆방 사람들에게 (          ).' },
    choices: ['피해를 줘요', '예의가 있어요', '의견을 들어요', '존댓말을 해요'], correctChoiceId: 'a',
    explanation: 'Loud singing late at night bothers the neighbors: (사람)에게 피해를 주다.',
  }),
  make({
    id: 'ch31-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 오늘 기분이 좋아 보여요.\n나: 네, 선생님이 “발음이 정말 좋아요!” 하고 (          ).' },
    choices: ['무시하셨어요', '칭찬하셨어요', '사용하셨어요', '작업하셨어요'], correctChoiceId: 'b',
    explanation: 'Hearing that your pronunciation is good is a compliment: 칭찬하다.',
  }),
  make({
    id: 'ch31-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 공장에는 여러 나라 사람이 있습니다. 한국어가 어려운 동료에게는 모두 천천히 말해 줍니다. 회의할 때는 서로 의견을 잘 듣습니다. 그래서 저는 우리 공장이 참 좋습니다.' },
    choices: ['공장에는 한국 사람만 있습니다.', '회의할 때 한 사람만 말합니다.', '동료들은 서로 배려합니다.', '동료들은 말을 빨리 합니다.'], correctChoiceId: 'c',
    explanation: 'Speaking slowly for coworkers and listening to each other are ways of being considerate: 배려하다.',
  }),
  make({
    id: 'ch31-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '글씨가 작아서 안 보여요. 더 (          ) 써 주세요.' },
    choices: ['커게', '크어게', '큰게', '크게'], correctChoiceId: 'd',
    explanation: 'Add 게 straight to the stem 크: 크게.',
  }),
  make({
    id: 'ch31-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '반장님이 기계 사용 방법을 (          ) 설명해 주셨어요.' },
    choices: ['쉽게', '쉬워게', '쉬우게', '쉽은게'], correctChoiceId: 'a',
    explanation: 'ㅂ changes only before a vowel. 게 starts with a consonant, so 쉽 stays: 쉽게.',
  }),
  make({
    id: 'ch31-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '치마가 너무 짧아요. 좀 더 (          ) 만들어 주세요.' },
    choices: ['기게', '길게', '길으게', '길어게'], correctChoiceId: 'b',
    explanation: 'ㄹ stays before ㄱ: 길게.',
  }),
  make({
    id: 'ch31-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 떡볶이 한 그릇 주세요. 아이가 먹을 거예요.\n나: 네, 그럼 (          ) 만들어 드릴게요.' },
    choices: ['아주 맵게', '늦게', '안 맵게', '비싸게'], correctChoiceId: 'c',
    explanation: 'The food is for a child, so the cook will make it not spicy: 안 맵게.',
  }),
  make({
    id: 'ch31-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['사진을 예뻐게 찍었어요.', '방을 따뜻해게 했어요.', '오늘은 늦은게 일어났어요.', '친구하고 즐겁게 놀았어요.'], correctChoiceId: 'd',
    explanation: '즐겁게 is right. The others should be 예쁘게, 따뜻하게, and 늦게.',
  }),
  make({
    id: 'ch31-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저분은 박민호 팀장님이에요. 제 윗사람이에요. 어떻게 부르면 돼요?\n나: “(          )”, 이렇게 부르세요.' },
    choices: ['박 팀장님', '민호 씨', '박 씨', '민호야'], correctChoiceId: 'a',
    explanation: 'Call people above you by their title with -님. You can put the family name first: 박 팀장님.',
  }),
  make({
    id: 'ch31-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 회사에서 모두에게 존댓말을 합니다. 저보다 어린 후배에게도 “수진 씨, 이것 좀 도와주세요.” 하고 말합니다. 반장님도 저에게 존댓말을 하십니다. 그래서 기분이 좋습니다.' },
    choices: ['반장님은 저에게 반말을 하십니다.', '저는 후배에게도 존댓말을 합니다.', '저는 회사에서 제일 어립니다.', '저는 후배에게 반말을 합니다.'], correctChoiceId: 'b',
    explanation: '후배에게도 means “to junior coworkers too.” The writer uses 존댓말 with everyone.',
  }),
  make({
    id: 'ch31-q027', conceptId: 'culture.workplace-language', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 그분은 저보다 먼저 회사에 들어왔어요. 어떻게 불러요?\n나: 보통 “(          )”이라고 불러요.' },
    choices: ['후배님', '손님', '선배님', '아드님'], correctChoiceId: 'c',
    explanation: 'Someone who joined before you is a 선배, so say 선배님. 후배 is someone who joined later.',
  }),
  make({
    id: 'ch31-q028', conceptId: 'culture.workplace-language', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 처음에 팀장님을 “민호 씨”라고 불렀습니다. 선배가 “윗사람에게는 ‘씨’를 쓰지 마세요.”라고 말했습니다. 그래서 팀장님께 사과했습니다. 지금은 “팀장님”이라고 부릅니다.' },
    choices: ['지금도 “민호 씨”라고 부릅니다.', '팀장님이 저에게 사과했습니다.', '선배는 아무 말도 하지 않았습니다.', '지금은 “팀장님”이라고 부릅니다.'], correctChoiceId: 'd',
    explanation: 'Don’t use 씨 for someone above you. The writer now uses the title, 팀장님.',
  }),
]
