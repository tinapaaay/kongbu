import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch29')
const words1 = 'vocabulary.public-place-etiquette'
const grammar1 = 'grammar.eul-su-itda'
const words2 = 'vocabulary.disrespectful-actions'
const grammar2 = 'grammar.eumyeon-an-doeda'
const culture = 'culture.public-life-etiquette'

/** Original draft practice; pending teacher review. */
export const chapter29Questions: Question[] = [
  make({
    id: 'ch29-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“새치기하다”의 뜻을 고르십시오.',
    choices: ['to cut in line', 'to spit', 'to jaywalk', 'to make noise'], correctChoiceId: 'a',
    explanation: '새치기하다 is to go in front of people who are already waiting in line.',
  }),
  make({
    id: 'ch29-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“금연 구역”의 뜻을 고르십시오.',
    choices: ['smoking area', 'non-smoking area', 'library', 'museum'], correctChoiceId: 'b',
    explanation: '금연 means no smoking. A place where you may smoke is 흡연 구역.',
  }),
  make({
    id: 'ch29-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“신호를 위반하다”의 뜻을 고르십시오.',
    choices: ['to park', 'to toss away cigarette butts', 'to violate traffic signals', 'to run around'], correctChoiceId: 'c',
    explanation: '신호 is a traffic signal and 위반하다 is to break a rule.',
  }),
  make({
    id: 'ch29-q004', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기에 (          )?\n나: 아니요, 여기는 주차 금지 구역이에요.' },
    choices: ['앉아도 돼요', '먹어도 돼요', '전화해도 돼요', '주차해도 돼요'], correctChoiceId: 'd',
    explanation: '주차 금지 구역 is a no-parking zone, so the question is about parking.',
  }),
  make({
    id: 'ch29-q005', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 그림은 아주 비싸요. 손으로 (          ) 마세요.' },
    choices: ['만지지', '뱉지', '피우지', '떠들지'], correctChoiceId: 'a',
    explanation: '손으로 means “with your hand,” so the verb is 만지다, to touch.',
  }),
  make({
    id: 'ch29-q006', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '안녕하십니까? 여기는 어린이 박물관입니다. 전시품을 만지지 마세요. 그리고 뛰어다니지 마세요. 사진은 찍어도 됩니다. 박물관은 오후 6시에 문을 닫습니다.' },
    choices: ['사진을 못 찍습니다.', '저녁 6시에 문을 닫습니다.', '전시품을 만져도 됩니다.', '아이들은 못 들어갑니다.'], correctChoiceId: 'b',
    explanation: '오후 6시에 문을 닫습니다 means it closes at 6 in the evening. Photos are allowed: 찍어도 됩니다.',
  }),
  make({
    id: 'ch29-q007', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 매운 음식을 (          ).' },
    choices: ['먹 수 있어요', '먹는 수 있어요', '먹을 수 있어요', '먹으 수 있어요'], correctChoiceId: 'c',
    explanation: 'The stem 먹 ends in a consonant, so add 을: 먹을 수 있어요.',
  }),
  make({
    id: 'ch29-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 바빠서 친구를 (          ).' },
    choices: ['만나을 수 없어요', '만나 수 없어요', '만난 수 없어요', '만날 수 없어요'], correctChoiceId: 'd',
    explanation: 'The stem 만나 ends in a vowel, so add ㄹ: 만날 수 없어요.',
  }),
  make({
    id: 'ch29-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일은 일이 없어요. 그래서 친구하고 (          ).' },
    choices: ['놀 수 있어요', '놀을 수 있어요', '노을 수 있어요', '놀으 수 있어요'], correctChoiceId: 'a',
    explanation: 'The stem 놀 already ends in ㄹ, so nothing is added: 놀 수 있어요.',
  }),
  make({
    id: 'ch29-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '회사가 가까워서 집에서 회사까지 (          ).' },
    choices: ['걷을 수 있어요', '걸을 수 있어요', '걷 수 있어요', '걸 수 있어요'], correctChoiceId: 'b',
    explanation: 'In 걷다, ㄷ changes to ㄹ before a vowel: 걸을 수 있어요.',
  }),
  make({
    id: 'ch29-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 토요일에 같이 등산할 수 있어요?\n나: 미안해요. (          )' },
    choices: ['토요일에 시간이 많아요.', '지난주에도 등산했어요.', '일이 있어서 갈 수 없어요.', '네, 같이 갈 수 있어요.'], correctChoiceId: 'c',
    explanation: '미안해요 leads to a no: there is work, so the person can’t go.',
  }),
  make({
    id: 'ch29-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['이 의자에 앉 수 있어요.', '여기에서 버스를 타을 수 있어요.', '한국 신문을 읽으 수 있어요.', '지금은 전화를 받을 수 없어요.'], correctChoiceId: 'd',
    explanation: '받을 수 없어요 is right. The others should be 앉을, 탈, and 읽을.',
  }),
  make({
    id: 'ch29-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“반말을 하다”의 뜻을 고르십시오.',
    choices: ['to speak using non-honorific language', 'to call by name', 'to make noise', 'to greet'], correctChoiceId: 'a',
    explanation: '반말 is casual speech, used with close friends or younger people. It is rude to use it with elders.',
  }),
  make({
    id: 'ch29-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“실수”의 뜻을 고르십시오.',
    choices: ['place', 'mistake', 'tradition', 'gratitude'], correctChoiceId: 'b',
    explanation: '실수 is a mistake: 실수했어요, “I made a mistake.”',
  }),
  make({
    id: 'ch29-q015', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구가 버스를 타고 고향에 가요. 저는 친구에게 손을 (          ).' },
    choices: ['풀었어요', '꼬았어요', '흔들었어요', '불렀어요'], correctChoiceId: 'c',
    explanation: '손을 흔들다 is to wave. It is fine with friends, but not a polite way to greet elders.',
  }),
  make({
    id: 'ch29-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '회사에서는 안전 규칙을 잘 (          ) 돼요.' },
    choices: ['흔들어야', '불러야', '꼬아야', '지켜야'], correctChoiceId: 'd',
    explanation: '규칙을 지키다 is to follow the rules.',
  }),
  make({
    id: 'ch29-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 (          )에 앉아도 돼요?\n나: 네, 앉으세요.' },
    choices: ['자리', '실수', '신호', '예절'], correctChoiceId: 'a',
    explanation: 'You sit in a seat or place: 자리.',
  }),
  make({
    id: 'ch29-q018', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '할아버지께 선물을 드릴 때 (          ) 드려야 돼요.' },
    choices: ['한 손으로', '두 손으로', '버스로', '반말로'], correctChoiceId: 'b',
    explanation: 'Giving something to an elder with one hand is rude. Use both hands: 두 손으로.',
  }),
  make({
    id: 'ch29-q019', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '일할 때 잠을 (          ).' },
    choices: ['자으면 안 돼요', '잘면 안 돼요', '자면 안 돼요', '자아면 안 돼요'], correctChoiceId: 'c',
    explanation: 'The stem 자 ends in a vowel, so add 면: 자면 안 돼요.',
  }),
  make({
    id: 'ch29-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 물은 더러워요. (          ).' },
    choices: ['마시으면 안 돼요', '마셔면 안 돼요', '마실면 안 돼요', '마시면 안 돼요'], correctChoiceId: 'd',
    explanation: 'The stem 마시 ends in a vowel, so add 면: 마시면 안 돼요.',
  }),
  make({
    id: 'ch29-q021', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 의자는 고장 났어요. 여기에 (          ).' },
    choices: ['앉으면 안 돼요', '앉면 안 돼요', '앉아면 안 돼요', '앉을면 안 돼요'], correctChoiceId: 'a',
    explanation: 'The stem 앉 ends in a consonant, so add 으면: 앉으면 안 돼요.',
  }),
  make({
    id: 'ch29-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖에 비가 많이 와요. 창문을 (          ).' },
    choices: ['열으면 안 돼요', '열면 안 돼요', '여면 안 돼요', '열어면 안 돼요'], correctChoiceId: 'b',
    explanation: 'A stem ending in ㄹ takes 면, with no 으: 열면 안 돼요.',
  }),
  make({
    id: 'ch29-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기에 쓰레기를 버려도 돼요?\n나: (          )' },
    choices: ['네, 버리면 안 돼요.', '아니요, 버려도 돼요.', '아니요, 버리면 안 돼요.', '네, 버리지 마세요.'], correctChoiceId: 'c',
    explanation: '아니요 goes with “not allowed”: 버리면 안 돼요. The other answers say yes and no at the same time.',
  }),
  make({
    id: 'ch29-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['여기에서 수영하으면 안 돼요.', '이 버스를 타으면 안 돼요.', '지금 문을 닫면 안 돼요.', '출근 시간에 늦으면 안 돼요.'], correctChoiceId: 'd',
    explanation: '늦으면 is right. The others should be 수영하면, 타면, and 닫으면.',
  }),
  make({
    id: 'ch29-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지금 피아노를 쳐도 돼요?\n나: 아니요, 밤 열두 시예요. (          )' },
    choices: ['옆집 사람들이 자고 있어요.', '피아노가 아주 비싸요.', '저도 음악을 좋아해요.', '피아노를 배우고 싶어요.'], correctChoiceId: 'a',
    explanation: 'Sound travels between homes, so late at night you would wake the neighbors: 옆집 사람들이 자고 있어요.',
  }),
  make({
    id: 'ch29-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지하철에는 노약자석이 있습니다. 나이가 많은 사람과 몸이 아픈 사람이 앉는 자리입니다. 저는 젊고 건강합니다. 그래서 이 자리에 안 앉습니다.' },
    choices: ['저는 매일 노약자석에 앉습니다.', '할머니는 노약자석에 앉아도 됩니다.', '저는 나이가 많습니다.', '지하철에는 자리가 없습니다.'], correctChoiceId: 'b',
    explanation: '나이가 많은 사람 are older people, so a grandmother may sit there. The writer is young and does not.',
  }),
  make({
    id: 'ch29-q027', conceptId: 'culture.public-life-etiquette', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기에서 담배를 피워도 돼요?\n나: 아니요, 여기는 금연 구역이에요. (          )' },
    choices: ['창문을 열고 피우세요.', '화장실에서 피우세요.', '흡연 구역에서 피우세요.', '빨리 피우세요.'], correctChoiceId: 'c',
    explanation: '금연 구역 is a non-smoking area. 흡연 구역 is the place where smoking is allowed.',
  }),
  make({
    id: 'ch29-q028', conceptId: 'culture.public-life-etiquette', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '아침에 버스에서 어떤 사람이 큰 소리로 전화했습니다. 다른 사람들이 모두 그 사람을 봤습니다. 그 사람은 “죄송합니다.” 하고 전화를 끊었습니다.' },
    choices: ['버스는 아주 조용했습니다.', '그 사람은 계속 전화했습니다.', '다른 사람들도 전화했습니다.', '그 사람은 전화를 끊었습니다.'], correctChoiceId: 'd',
    explanation: '전화를 끊었습니다 means hung up. Keep calls short and quiet on buses and subways.',
  }),
]
