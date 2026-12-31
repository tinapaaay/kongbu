import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch27')
const days = 'vocabulary.national-and-commemorative-days'
const mod = 'grammar.neun-noun-modifier'
const life = 'vocabulary.life-events'
const exp = 'grammar.a-eo-boda-experience'
const special = 'culture.special-days-in-korea'

/** Original draft practice; pending teacher review. */
export const chapter27Questions: Question[] = [
  make({
    id: 'ch27-q001', conceptId: days, format: 'vocabulary', difficulty: 1,
    prompt: '“광복절”의 뜻을 고르십시오.',
    choices: ['National Liberation Day', 'Hangeul Day', 'National Foundation Day', 'Independence Movement Day'], correctChoiceId: 'a',
    explanation: '광복절 is August 15, the day Korea was freed from Japanese colonial rule.',
  }),
  make({
    id: 'ch27-q002', conceptId: days, format: 'vocabulary', difficulty: 1,
    prompt: '“기념하다”의 뜻을 고르십시오.',
    choices: ['to raise the national flag', 'to commemorate', 'to hold an event', 'to give a gift'], correctChoiceId: 'b',
    explanation: '기념하다 is to mark or remember an important day. 기념일 is a commemorative day.',
  }),
  make({
    id: 'ch27-q003', conceptId: days, format: 'vocabulary', difficulty: 1,
    prompt: '“조카”의 뜻을 고르십시오.',
    choices: ['colleague', 'baby', 'niece/nephew', 'teacher'], correctChoiceId: 'c',
    explanation: '조카 is the child of your brother or sister. A colleague is 동료.',
  }),
  make({
    id: 'ch27-q004', conceptId: days, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 (          )이에요. 그래서 박물관에서 한글 행사를 해요.' },
    choices: ['삼일절', '개천절', '어린이날', '한글날'], correctChoiceId: 'd',
    explanation: 'The event is about 한글, the Korean alphabet, so the day is 한글날 (October 9).',
  }),
  make({
    id: 'ch27-q005', conceptId: days, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 창문 앞에 (          )를 달았어요?\n나: 오늘이 삼일절이에요.' },
    choices: ['국기', '모자', '금반지', '우표'], correctChoiceId: 'a',
    explanation: 'On national holidays such as 삼일절, people hang the national flag: 국기를 달다.',
  }),
  make({
    id: 'ch27-q006', conceptId: days, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '다음 주 금요일은 어린이날입니다. 그래서 회사에서 가족 행사를 합니다. 아이들은 선물을 받고 가족들이 같이 점심을 먹습니다. 행사는 오전 10시에 시작합니다.' },
    choices: ['행사는 이번 주 금요일에 합니다.', '회사에서 아이들에게 선물을 줍니다.', '행사는 오후에 시작합니다.', '가족들은 행사에 못 갑니다.'], correctChoiceId: 'b',
    explanation: '아이들은 선물을 받고 means the children receive gifts. The event is next Friday at 10 in the morning.',
  }),
  make({
    id: 'ch27-q007', conceptId: mod, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저기에서 책을 (          ) 사람이 제 동생이에요.' },
    choices: ['읽으는', '읽어는', '읽는', '읽다는'], correctChoiceId: 'c',
    explanation: 'Add 는 straight to the stem 읽. No 으 is needed.',
  }),
  make({
    id: 'ch27-q008', conceptId: mod, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제가 (          ) 곳은 부산이에요.' },
    choices: ['살는', '살으는', '살아는', '사는'], correctChoiceId: 'd',
    explanation: 'ㄹ drops before ㄴ: 살 + 는 → 사는 곳, the place where I live.',
  }),
  make({
    id: 'ch27-q009', conceptId: mod, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제가 매일 (          ) 운동은 수영이에요.' },
    choices: ['하는', '하으는', '해는', '하다는'], correctChoiceId: 'a',
    explanation: 'Add 는 to 하, not 해: 하는 운동, the exercise I do.',
  }),
  make({
    id: 'ch27-q010', conceptId: mod, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 근처에 과일을 (          ) 가게가 있어요?' },
    choices: ['팔는', '파는', '팔으는', '팔아는'], correctChoiceId: 'b',
    explanation: 'ㄹ drops before ㄴ: 팔 + 는 → 파는 가게, a store that sells it.',
  }),
  make({
    id: 'ch27-q011', conceptId: mod, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이게 뭐예요?\n나: (          )' },
    choices: ['네, 커피를 마셔요.', '커피를 만들는 기계예요.', '커피를 만드는 기계예요.', '기계가 커피를 만드는예요.'], correctChoiceId: 'c',
    explanation: '뭐예요 asks what it is, so name the thing and describe it first: 커피를 만드는 기계. ㄹ drops from 만들.',
  }),
  make({
    id: 'ch27-q012', conceptId: mod, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['운동을 하으는 사람이 많아요.', '제가 잘 알는 사람이에요.', '지금 먹다는 음식이 뭐예요?', '제가 자주 마시는 차예요.'], correctChoiceId: 'd',
    explanation: '마시는 차 is right. The others should be 하는, 아는, and 먹는.',
  }),
  make({
    id: 'ch27-q013', conceptId: life, format: 'vocabulary', difficulty: 1,
    prompt: '“돌”의 뜻을 고르십시오.',
    choices: ['first birthday', '60th birthday', '70th birthday', 'wedding ceremony'], correctChoiceId: 'a',
    explanation: '돌 is a baby’s first birthday, and the party is 돌잔치.',
  }),
  make({
    id: 'ch27-q014', conceptId: life, format: 'vocabulary', difficulty: 1,
    prompt: '“조의금”의 뜻을 고르십시오.',
    choices: ['congratulatory money', 'condolence money', 'gold ring', 'housewarming party'], correctChoiceId: 'b',
    explanation: '조의금 is money given to the family at a funeral. At a wedding, it is 축의금.',
  }),
  make({
    id: 'ch27-q015', conceptId: life, format: 'vocabulary', difficulty: 1,
    prompt: '“참석하다”의 뜻을 고르십시오.',
    choices: ['to invite', 'to congratulate', 'to attend', 'to be invited'], correctChoiceId: 'c',
    explanation: '참석하다 is to attend, for example a wedding or a meeting.',
  }),
  make({
    id: 'ch27-q016', conceptId: life, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일 친구가 결혼해요. 그래서 봉투에 (          )을 넣었어요.' },
    choices: ['조의금', '장난감', '장례식', '축의금'], correctChoiceId: 'd',
    explanation: 'Guests at a wedding give 축의금 in an envelope. 조의금 is for a funeral.',
  }),
  make({
    id: 'ch27-q017', conceptId: life, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 점심 먹었어요?\n나: 아니요, (          ) 안 먹었어요. 지금 먹으러 가요.' },
    choices: ['아직', '벌써', '내일', '아주'], correctChoiceId: 'a',
    explanation: '아직 with 안 means “not yet.”',
  }),
  make({
    id: 'ch27-q018', conceptId: life, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '조카가 네 살이에요. 같이 놀려고 (          )을 샀어요.' },
    choices: ['조의금', '장난감', '축의금', '통장'], correctChoiceId: 'b',
    explanation: 'A four-year-old plays with a toy: 장난감.',
  }),
  make({
    id: 'ch27-q019', conceptId: exp, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 한복을 한 번 (          ).' },
    choices: ['입아 봤어요', '입 봤어요', '입어 봤어요', '입으 봤어요'], correctChoiceId: 'c',
    explanation: 'The stem vowel in 입 is ㅣ, so add 어: 입어 봤어요.',
  }),
  make({
    id: 'ch27-q020', conceptId: exp, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '한강에서 배를 (          ).' },
    choices: ['타어 봤어요', '타으 봤어요', '탔어 봤어요', '타 봤어요'], correctChoiceId: 'd',
    explanation: '타 already ends in ㅏ, so 타 + 아 becomes 타. The past goes on 보다: 타 봤어요.',
  }),
  make({
    id: 'ch27-q021', conceptId: exp, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 이야기를 (          )?' },
    choices: ['들어 봤어요', '듣어 봤어요', '들 봤어요', '듣아 봤어요'], correctChoiceId: 'a',
    explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel: 들어 봤어요?',
  }),
  make({
    id: 'ch27-q022', conceptId: exp, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 혼자 부산을 (          ).' },
    choices: ['여행하 봤어요', '여행해 봤어요', '여행하아 봤어요', '여행했어 봤어요'], correctChoiceId: 'b',
    explanation: '하다 becomes 해, and the past goes on 보다: 여행해 봤어요.',
  }),
  make({
    id: 'ch27-q023', conceptId: exp, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 낚시를 해 봤어요?\n나: (          )' },
    choices: ['네, 아직 못 해 봤어요.', '아니요, 자주 해 봤어요.', '아니요, 아직 안 해 봤어요.', '네, 낚시를 해 보세요.'], correctChoiceId: 'c',
    explanation: '아니요 goes with “not yet”: 아직 안 해 봤어요. 해 보세요 tells someone else to try it.',
  }),
  make({
    id: 'ch27-q024', conceptId: exp, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['김밥을 만들 봤어요.', '한국어로 일기를 쓰어 봤어요.', '바다에서 수영하 봤어요.', '한국 소설을 읽어 봤어요.'], correctChoiceId: 'd',
    explanation: '읽어 봤어요 is right. The others should be 만들어, 써, and 수영해.',
  }),
  make({
    id: 'ch27-q025', conceptId: special, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저녁에 장례식에 가요. 무슨 옷을 입어야 돼요?\n나: (          )' },
    choices: ['검은색 옷을 입으세요.', '노란색 옷을 입으세요.', '빨간색 옷을 입으세요.', '수영복을 입으세요.'], correctChoiceId: 'a',
    explanation: 'Visitors to a Korean funeral wear black: 검은색.',
  }),
  make({
    id: 'ch27-q026', conceptId: special, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘은 10월 3일 개천절입니다. 그래서 회사에 안 갔습니다. 아침에 집에 국기를 달았습니다. 그리고 오후에는 공원에서 하는 행사를 봤습니다.' },
    choices: ['오늘 회사에 갔습니다.', '오늘은 국경일입니다.', '국기를 안 달았습니다.', '아침에 행사를 봤습니다.'], correctChoiceId: 'b',
    explanation: '개천절 is one of Korea’s national holidays (국경일). The flag went up in the morning, and the event was in the afternoon.',
  }),
  make({
    id: 'ch27-q027', conceptId: 'culture.special-days-in-korea', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 토요일에 동료 결혼식에 가요. 뭘 준비해야 돼요?\n나: (          )' },
    choices: ['조의금을 봉투에 넣어 가세요.', '미역국을 끓여 가세요.', '축의금을 봉투에 넣어 가세요.', '국기를 가지고 가세요.'], correctChoiceId: 'c',
    explanation: '축의금 is gift money for a wedding. 조의금 is for a funeral.',
  }),
  make({
    id: 'ch27-q028', conceptId: 'culture.special-days-in-korea', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지난 토요일에 반장님 딸의 돌잔치에 갔습니다. 돌은 아기의 첫 번째 생일입니다. 가족과 친구들이 많이 왔습니다. 저는 아기 옷을 선물했습니다.' },
    choices: ['반장님이 결혼했습니다.', '돈을 선물했습니다.', '가족만 왔습니다.', '아기의 생일을 축하했습니다.'], correctChoiceId: 'd',
    explanation: '돌 is a baby’s first birthday, and 돌잔치 is the party for it.',
  }),
]
