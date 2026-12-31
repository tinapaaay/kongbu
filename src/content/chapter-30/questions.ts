import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch30')
const words1 = 'vocabulary.watching-sports'
const grammar1 = 'grammar.neun-geot-gatda'
const words2 = 'vocabulary.hallyu'
const grammar2 = 'grammar.gi-swipda'
const culture = 'culture.hallyu-culture'

/** Original draft practice; pending teacher review. */
export const chapter30Questions: Question[] = [
  make({
    id: 'ch30-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“관중”의 뜻을 고르십시오.',
    choices: ['spectator', 'cheering squad', 'singer', 'professional team'], correctChoiceId: 'a',
    explanation: '관중 are the people watching a game. The group that leads the cheering is 응원단.',
  }),
  make({
    id: 'ch30-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“예매하다”의 뜻을 고르십시오.',
    choices: ['to cheer', 'to reserve (tickets)', 'to watch', 'to influence'], correctChoiceId: 'b',
    explanation: '예매하다 is to buy a ticket before the day of the event.',
  }),
  make({
    id: 'ch30-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“응원하다”의 뜻을 고르십시오.',
    choices: ['to sing along', 'to watch', 'to cheer', 'to gain popularity'], correctChoiceId: 'c',
    explanation: '응원하다 is to cheer for a team or person.',
  }),
  make({
    id: 'ch30-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '경기장에 들어갈 때 직원에게 (          )을 보여 주세요.' },
    choices: ['유니폼', '관중석', '응원단', '입장권'], correctChoiceId: 'd',
    explanation: 'You show your entry ticket at the gate: 입장권.',
  }),
  make({
    id: 'ch30-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 우리 자리가 어디예요?\n나: 저기 (          )에 있어요. 12번하고 13번이에요.' },
    choices: ['관중석', '입장권', '응원가', '유니폼'], correctChoiceId: 'a',
    explanation: '자리 is a seat, and spectators sit in the 관중석.',
  }),
  make({
    id: 'ch30-q006', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 농구를 좋아합니다. 그래서 지난 토요일에 친구하고 경기장에 갔습니다. 우리는 유니폼을 입고 응원가를 불렀습니다. 사람이 많아서 시끄러웠지만 정말 재미있었습니다.' },
    choices: ['혼자 경기장에 갔습니다.', '경기장에서 노래를 불렀습니다.', '경기가 재미없었습니다.', '유니폼을 못 입었습니다.'], correctChoiceId: 'b',
    explanation: '응원가를 불렀습니다 means they sang cheering chants. The writer went with a friend and had fun.',
  }),
  make({
    id: 'ch30-q007', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖이 시끄러워요. 아이들이 밖에서 (          ).' },
    choices: ['놀는 것 같아요', '놀으는 것 같아요', '노는 것 같아요', '놀아는 것 같아요'], correctChoiceId: 'c',
    explanation: '놀다 is a verb ending in ㄹ. ㄹ drops before ㄴ: 노는 것 같아요.',
  }),
  make({
    id: 'ch30-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 가방은 조금 (          ).' },
    choices: ['비싸는 것 같아요', '비싸은 것 같아요', '비싸다는 것 같아요', '비싼 것 같아요'], correctChoiceId: 'd',
    explanation: '비싸다 is an adjective ending in a vowel, so add ㄴ: 비싼 것 같아요.',
  }),
  make({
    id: 'ch30-q009', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저 식당에는 항상 사람이 많아요. 음식이 (          ).' },
    choices: ['맛있는 것 같아요', '맛있은 것 같아요', '맛있으는 것 같아요', '맛있다는 것 같아요'], correctChoiceId: 'a',
    explanation: 'Words with 있다 take 는: 맛있는 것 같아요.',
  }),
  make({
    id: 'ch30-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 시험은 좀 (          ).' },
    choices: ['어렵은 것 같아요', '어려운 것 같아요', '어려은 것 같아요', '어렵는 것 같아요'], correctChoiceId: 'b',
    explanation: 'In 어렵다, ㅂ changes to 우: 어려우 + ㄴ → 어려운.',
  }),
  make({
    id: 'ch30-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 사무실에 누가 있어요?\n나: 네, 컴퓨터 소리가 나요. (          )' },
    choices: ['사무실이 없어요.', '컴퓨터를 사고 싶어요.', '동료가 일하는 것 같아요.', '저는 지금 집에 있어요.'], correctChoiceId: 'c',
    explanation: 'There is a computer sound, so the speaker guesses that a coworker is working: 일하는 것 같아요.',
  }),
  make({
    id: 'ch30-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['동생이 책을 읽으는 것 같아요.', '이 방이 작는 것 같아요.', '저 옷이 예쁘는 것 같아요.', '오늘은 날씨가 추운 것 같아요.'], correctChoiceId: 'd',
    explanation: '추운 is right. The others should be 읽는, 작은, and 예쁜.',
  }),
  make({
    id: 'ch30-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“배우”의 뜻을 고르십시오.',
    choices: ['actor', 'singer', 'fan club', 'lyrics'], correctChoiceId: 'a',
    explanation: '배우 acts in dramas and movies. A singer is 가수.',
  }),
  make({
    id: 'ch30-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“인기를 끌다”의 뜻을 고르십시오.',
    choices: ['to influence', 'to gain popularity', 'to dance along', 'to reserve (tickets)'], correctChoiceId: 'b',
    explanation: '인기 is popularity, and 인기를 끌다 means many people start to like something.',
  }),
  make({
    id: 'ch30-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“가사”의 뜻을 고르십시오.',
    choices: ['group', 'uniform', 'lyrics', 'popularity'], correctChoiceId: 'c',
    explanation: '가사 are the words of a song.',
  }),
  make({
    id: 'ch30-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 이 춤을 배우고 싶어요. 그래서 매일 영상을 보고 (          ).' },
    choices: ['따라 불러요', '예매해요', '응원해요', '따라 춰요'], correctChoiceId: 'd',
    explanation: 'To learn a dance, you copy the moves: 따라 추다. 따라 부르다 is for songs.',
  }),
  make({
    id: 'ch30-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 (          )의 노래를 들어 봤어요?\n나: 네, 목소리가 정말 좋아요.' },
    choices: ['가수', '관중', '가사', '경기장'], correctChoiceId: 'a',
    explanation: 'The question is about a person with a good singing voice: 가수.',
  }),
  make({
    id: 'ch30-q018', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '고향 친구들이 떡볶이하고 라면을 자주 먹어요. 요즘 (          )가 인기예요.' },
    choices: ['K-뷰티', 'K-푸드', 'K-드라마', '응원가'], correctChoiceId: 'b',
    explanation: '떡볶이 and 라면 are Korean foods: K-푸드.',
  }),
  make({
    id: 'ch30-q019', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 책은 글씨가 커서 (          ).' },
    choices: ['읽으기 쉬워요', '읽어기 쉬워요', '읽기 쉬워요', '읽는기 쉬워요'], correctChoiceId: 'c',
    explanation: 'Add 기 straight to the stem 읽: 읽기 쉬워요.',
  }),
  make({
    id: 'ch30-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 신발은 가벼워서 (          ).' },
    choices: ['신으기 편해요', '신어기 편해요', '신는기 편해요', '신기 편해요'], correctChoiceId: 'd',
    explanation: 'Add 기 straight to the stem 신. 편하다 works the same way as 쉽다: 신기 편해요.',
  }),
  make({
    id: 'ch30-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '길이 어두워서 밤에 (          ).' },
    choices: ['걷기 어려워요', '걸으기 어려워요', '걸어기 어려워요', '걷으기 어려워요'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel. 기 starts with a consonant, so 걷 stays: 걷기.',
  }),
  make({
    id: 'ch30-q022', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 병은 (          ). 좀 도와주세요.' },
    choices: ['열으기 어려워요', '열기 어려워요', '열어기 어려워요', '열는기 어려워요'], correctChoiceId: 'b',
    explanation: 'ㄹ stays before ㄱ: 열기 어려워요.',
  }),
  make({
    id: 'ch30-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국어 공부는 어때요?\n나: (          ) 그래서 매일 연습해요.' },
    choices: ['말하기 쉬워요.', '저는 안 배워요.', '말하기 어려워요.', '한국에 살아요.'], correctChoiceId: 'c',
    explanation: '그래서 매일 연습해요 gives the result: speaking is difficult, so the person practices every day.',
  }),
  make({
    id: 'ch30-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['이 약은 먹어기 어려워요.', '이 이름은 외워기 쉬워요.', '이 기계는 쓰으기 어려워요.', '이 식당은 찾기 쉬워요.'], correctChoiceId: 'd',
    explanation: '찾기 is right. The others should be 먹기, 외우기, and 쓰기.',
  }),
  make({
    id: 'ch30-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한류가 뭐예요?\n나: (          )' },
    choices: ['외국에서 인기가 많은 한국 문화예요.', '설날에 입는 한국 옷이에요.', '어른께 하는 한국 인사예요.', '추석에 먹는 한국 음식이에요.'], correctChoiceId: 'a',
    explanation: '한류 is the popularity of Korean music, dramas, food, and more in other countries.',
  }),
  make({
    id: 'ch30-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 고향 친구들은 한국 드라마를 자주 봅니다. 드라마에서 배우가 먹는 음식도 좋아합니다. 그래서 요즘 제 고향에는 한국 식당이 많습니다.' },
    choices: ['고향 친구들은 드라마를 싫어합니다.', '고향 친구들은 한국 음식을 좋아합니다.', '고향에는 한국 식당이 없습니다.', '고향 친구들은 배우입니다.'], correctChoiceId: 'b',
    explanation: '배우가 먹는 음식도 좋아합니다 means they also like the food the actors eat, and there are now many Korean restaurants.',
  }),
  make({
    id: 'ch30-q027', conceptId: 'culture.hallyu-culture', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국어 공부를 왜 시작했어요?\n나: (          )' },
    choices: ['한국 노래를 좋아해서 시작했어요.', '한국어 책이 무거워요.', '내일 시험이 있어요.', '한국어 수업은 두 시에 끝나요.'], correctChoiceId: 'a',
    explanation: '왜 asks for a reason, and -아/어서 gives it. Many fans first meet Korean through songs or dramas.',
  }),
  make({
    id: 'ch30-q028', conceptId: 'culture.hallyu-culture', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '주말에 동료들과 야구장에 갔습니다. 저는 야구를 잘 모르지만 같이 응원 노래를 불렀습니다. 치킨도 먹었습니다. 정말 재미있어서 다음 달에 또 갈 겁니다.' },
    choices: ['저는 야구를 잘 압니다.', '다음 달에 다시 야구장에 갈 겁니다.', '응원 노래를 안 불렀습니다.', '혼자 야구를 봤습니다.'], correctChoiceId: 'b',
    explanation: '다음 달에 또 갈 겁니다: the writer plans to go again next month.',
  }),
]
