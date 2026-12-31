import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 6. All items are draft. */
const q = questionMaker('ch6')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter6Questions: Question[] = [
  // Hours
  q({
    id: 'ch6-q001', conceptId: 'vocabulary.clock-hours', format: 'vocabulary', difficulty: 1,
    prompt: 'How do you say 4시 (four o’clock)?',
    choices: ['사 시', '넷 시', '네 시', '너 시'], correctChoiceId: 'c',
    explanation: 'Hours use the native numbers, and 넷 (four) shortens to 네 before 시: 네 시. 사 is the number for dates and minutes.',
  }),
  q({
    id: 'ch6-q002', conceptId: 'vocabulary.clock-hours', format: 'vocabulary', difficulty: 2,
    prompt: 'Which one is 11:00?',
    choices: ['열한 시', '십일 시', '열하나 시', '한열 시'], correctChoiceId: 'a',
    explanation: '11 in native numbers is 열하나, and it shortens to 열한 before 시. 십일 is for dates: 11월 십일일.',
  }),
  q({
    id: 'ch6-q003', conceptId: 'vocabulary.clock-hours', format: 'vocabulary', difficulty: 1,
    prompt: 'You start work at 9 in the morning. Which word goes before 아홉 시?',
    choices: ['오후', '오전', '저녁', '밤'], correctChoiceId: 'b',
    explanation: '오전 is AM, so 오전 아홉 시 is 9 AM. 오후 is PM.',
  }),

  // Minutes
  q({
    id: 'ch6-q004', conceptId: 'vocabulary.clock-minutes', format: 'vocabulary', difficulty: 2,
    prompt: 'Which one is 7:30?',
    choices: ['칠 시 삼십 분', '일곱 시 서른 분', '일곱 시 반', '칠 시 반'], correctChoiceId: 'c',
    explanation: 'The hour is native (일곱 시) and 30 minutes can be 반: 일곱 시 반. 일곱 시 삼십 분 would also be right, but it isn’t offered.',
  }),
  q({
    id: 'ch6-q005', conceptId: 'vocabulary.clock-minutes', format: 'vocabulary', difficulty: 2,
    prompt: 'How do you say 45분 (forty five minutes)?',
    choices: ['마흔다섯 분', '사십오 분', '사오 분', '오십사 분'], correctChoiceId: 'b',
    explanation: 'Minutes use 일, 이, 삼: 사십 (40) + 오 (5) = 사십오 분. 오십사 would be 54.',
  }),

  // Times of day
  q({
    id: 'ch6-q006', conceptId: 'vocabulary.times-of-day', format: 'vocabulary', difficulty: 1,
    prompt: 'It is 4 AM and still dark. Which word fits this time?',
    choices: ['새벽', '저녁', '점심', '낮'], correctChoiceId: 'a',
    explanation: '새벽 is dawn, the early hours before morning. 낮 is daytime and 저녁 evening.',
  }),
  q({
    id: 'ch6-q007', conceptId: 'vocabulary.times-of-day', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “these days”?',
    choices: ['보통', '매일', '지금', '요즘'], correctChoiceId: 'd',
    explanation: '요즘 means these days. 보통 is usually, 매일 every day and 지금 now.',
  }),
  q({
    id: 'ch6-q008', conceptId: 'vocabulary.times-of-day', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: (          ) 시에 퇴근해요?\n나: 여섯 시에 퇴근해요.' },
    choices: ['무슨', '몇', '언제', '어디'], correctChoiceId: 'b',
    explanation: '몇 시 asks what time. 무슨 asks what kind, and 언제 already means when, so it can’t go before 시.',
  }),

  // Daily routine verbs
  q({
    id: 'ch6-q009', conceptId: 'vocabulary.daily-routine-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means “to leave work”?',
    choices: ['출근하다', '퇴근하다', '산책하다', '청소하다'], correctChoiceId: 'b',
    explanation: '퇴근하다 is to leave work. 출근하다 is the opposite: to go to work.',
  }),
  q({
    id: 'ch6-q010', conceptId: 'vocabulary.daily-routine-verbs', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '아침에 이를 (          ).' },
    choices: ['씻어요', '봐요', '닦아요', '해요'], correctChoiceId: 'c',
    explanation: 'Teeth go with 닦다: 이를 닦아요, I brush my teeth. 씻다 is for washing your face or hands.',
  }),
  q({
    id: 'ch6-q011', conceptId: 'vocabulary.daily-routine-verbs', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '시장에서 장을 (          ).' },
    choices: ['봐요', '해요', '가요', '만나요'], correctChoiceId: 'a',
    explanation: '장을 보다 is a set phrase: to go grocery shopping. It uses 보다, not 하다.',
  }),

  // Places around work
  q({
    id: 'ch6-q013', conceptId: 'vocabulary.workplace-spots', format: 'vocabulary', difficulty: 1,
    prompt: 'Where at work do you go to rest on a break?',
    choices: ['매점', '공원', '휴게실', '시장'], correctChoiceId: 'c',
    explanation: '휴게실 is the lounge or break room. 매점 is the snack bar, where you buy things.',
  }),
  q({
    id: 'ch6-q014', conceptId: 'vocabulary.workplace-spots', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '매점에서 과자를 (          ).' },
    choices: ['사요', '자요', '와요', '있어요'], correctChoiceId: 'a',
    explanation: 'You buy things at a snack bar: 사다 (to buy) becomes 사요.',
  }),

  // -(스)ㅂ니다
  q({
    id: 'ch6-q015', conceptId: 'grammar.seumnida-formal', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the formal form of 씻다.',
    context: { kind: 'sentence', text: '저는 아침에 (          ).' },
    choices: ['씻니다', '씻읍니다', '씻어습니다', '씻습니다'], correctChoiceId: 'd',
    explanation: 'The stem 씻 ends in a consonant, so it takes 습니다: 씻습니다.',
  }),
  q({
    id: 'ch6-q016', conceptId: 'grammar.seumnida-formal', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the formal form of 일어나다.',
    context: { kind: 'sentence', text: '저는 매일 다섯 시에 (          ).' },
    choices: ['일어나습니다', '일어납니다', '일어나니다', '일어납습니다'], correctChoiceId: 'b',
    explanation: 'The stem ends in the vowel ㅏ, so ㅂ goes under 나 and 니다 follows: 일어납니다.',
  }),
  q({
    id: 'ch6-q017', conceptId: 'grammar.seumnida-formal', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 보통 몇 시에 (          )?\n나: 오전 여덟 시에 출근합니다.' },
    choices: ['출근합니다', '출근합니까', '출근했습니다', '출근하습니까'], correctChoiceId: 'b',
    explanation: 'It’s a question, so 다 becomes 까: 출근합니까? 보통 (usually) asks about a habit, so it isn’t past.',
  }),
  q({
    id: 'ch6-q018', conceptId: 'grammar.seumnida-formal', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 친구를 만났습니다.', '어제 친구를 만나습니다.', '어제 친구를 만났읍니다.', '어제 친구를 만납니다.'], correctChoiceId: 'a',
    explanation: 'Past + formal is 았/었 + 습니다: 만났습니다. 읍니다 is an old spelling that is no longer used, and 만납니다 is present, which doesn’t fit 어제.',
  }),
  q({
    id: 'ch6-q019', conceptId: 'grammar.seumnida-formal', format: 'grammar', difficulty: 2,
    prompt: 'Which sentence means the same as 저는 밤에 샤워해요, in the formal style?',
    choices: ['저는 밤에 샤워합니까?', '저는 밤에 샤워했습니다.', '저는 밤에 샤워하습니다.', '저는 밤에 샤워합니다.'], correctChoiceId: 'd',
    explanation: '해요 becomes 합니다 in the formal style. 샤워했습니다 is past and 샤워합니까? is a question.',
  }),
  q({
    id: 'ch6-q020', conceptId: 'grammar.seumnida-formal', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the formal form of 마시다.',
    context: { kind: 'sentence', text: '점심에 커피를 (          ).' },
    choices: ['마시습니다', '마셥니다', '마십니다', '마셨니다'], correctChoiceId: 'c',
    explanation: 'The stem 마시 ends in a vowel, so ㅂ goes under 시: 마십니다. The vowel doesn’t change to ㅕ, as it does in 마셔요.',
  }),

  // 에서
  q({
    id: 'ch6-q021', conceptId: 'grammar.eseo-place', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '저는 휴게실(          ) 게임해요.' },
    choices: ['에', '에서', '를', '이'], correctChoiceId: 'b',
    explanation: '게임하다 is something you do there, so the place takes 에서. 에 would fit with 있어요 or 가요.',
  }),
  q({
    id: 'ch6-q022', conceptId: 'grammar.eseo-place', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '선생님은 지금 매점(          ) 있어요.' },
    choices: ['에', '에서', '을', '의'], correctChoiceId: 'a',
    explanation: '있어요 says where someone is, and that takes 에, not 에서.',
  }),
  q({
    id: 'ch6-q023', conceptId: 'grammar.eseo-place', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['부엌에 식사해요.', '공원에서 가요.', '기숙사에서 있어요.', '공원에서 산책해요.'], correctChoiceId: 'd',
    explanation: '산책하다 is an action, so 공원에서 is right. 가요 and 있어요 take 에, and 식사하다 needs 에서.',
  }),
  q({
    id: 'ch6-q024', conceptId: 'grammar.eseo-place', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: (          ) 점심을 먹어요?\n나: 회사 식당에서 먹어요.' },
    choices: ['어디에서', '어디에', '언제', '몇 시에'], correctChoiceId: 'a',
    explanation: 'The answer gives a place with 에서, so the question is 어디에서 (where). 언제 and 몇 시에 ask when.',
  }),
  q({
    id: 'ch6-q025', conceptId: 'grammar.eseo-place', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blanks.',
    context: { kind: 'sentence', text: '토요일에 시장(          ) 가요. 시장(          ) 장을 봐요.' },
    choices: ['에서 – 에', '에 – 에', '에서 – 에서', '에 – 에서'], correctChoiceId: 'd',
    explanation: 'You go to the market with 에 (시장에 가요), then do something there with 에서 (시장에서 장을 봐요).',
  }),

  // A Korean workday
  q({
    id: 'ch6-q026', conceptId: 'culture.office-workday', format: 'reading', difficulty: 1,
    prompt: 'What is 회식 at a Korean workplace?',
    choices: ['A morning meeting', 'A day off for the team', 'A team dinner after work', 'Lunch eaten alone at your desk'], correctChoiceId: 'c',
    explanation: '회식 is a company or team dinner after work, a common way to build team spirit.',
  }),
  q({
    id: 'ch6-q012', conceptId: 'culture.office-workday', format: 'reading', difficulty: 1,
    prompt: 'Lunch at many Korean workplaces is usually …',
    choices: ['eaten alone at your desk', 'skipped to finish early', 'eaten after 3 PM', 'a group meal with colleagues'], correctChoiceId: 'd',
    explanation: 'Colleagues usually eat lunch together, often from noon to 1 PM, in a company cafeteria or a nearby restaurant.',
  }),
  q({
    id: 'ch6-q027', conceptId: 'vocabulary.clock-minutes', format: 'vocabulary', difficulty: 2,
    prompt: 'Which one is 3:10?',
    choices: ['세 시 십 분', '삼 시 십 분', '세 시 열 분', '삼 시 열 분'], correctChoiceId: 'a',
    explanation: 'Hours use 하나, 둘, 셋 (세 시) and minutes use 일, 이, 삼 (십 분).',
  }),
  q({
    id: 'ch6-q028', conceptId: 'vocabulary.clock-minutes', format: 'vocabulary', difficulty: 1,
    prompt: 'What time is 다섯 시 오십 분?',
    choices: ['5:15', '5:50', '4:50', '5:05'], correctChoiceId: 'b',
    explanation: '다섯 시 is five o’clock and 오십 is 50, so it is 5:50. Fifteen would be 십오.',
  }),
  q({
    id: 'ch6-q029', conceptId: 'vocabulary.workplace-spots', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어디에 가요?\n나: (          )에 가요. 과자를 사요.' },
    choices: ['휴게실', '공원', '매점', '화장실'], correctChoiceId: 'c',
    explanation: 'You buy snacks at the 매점, the snack bar. 휴게실 is a room for resting.',
  }),
  q({
    id: 'ch6-q030', conceptId: 'vocabulary.workplace-spots', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means park?',
    choices: ['매점', '휴게실', '회사', '공원'], correctChoiceId: 'd',
    explanation: '공원 is park. 매점 is a snack bar, 휴게실 is a lounge and 회사 is a company.',
  }),
  q({
    id: 'ch6-q031', conceptId: 'culture.office-workday', format: 'reading', difficulty: 1,
    prompt: 'What is a 구내식당?',
    choices: ['A cafeteria inside the company', 'A restaurant in a train station', 'A shop that sells uniforms', 'A room for meetings'], correctChoiceId: 'a',
    explanation: 'Many workers eat lunch together in the 구내식당, the company cafeteria.',
  }),
  q({
    id: 'ch6-q032', conceptId: 'culture.office-workday', format: 'reading', difficulty: 2,
    prompt: 'What do people often say just before they start lunch together?',
    choices: ['잘 먹었습니다', '잘 먹겠습니다', '안녕히 가세요', '처음 뵙겠습니다'], correctChoiceId: 'b',
    explanation: '잘 먹겠습니다 comes before the meal. 잘 먹었습니다 comes after it.',
  }),
]
