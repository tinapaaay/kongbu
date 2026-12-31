import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 8. All items are draft. */
const q = questionMaker('ch8')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter8Questions: Question[] = [
  // Respectful nouns
  q({
    id: 'ch8-q001', conceptId: 'vocabulary.honorific-nouns', format: 'vocabulary', difficulty: 1,
    prompt: 'Which is the respectful word for 이름 (name)?',
    choices: ['성함', '댁', '연세', '말씀'], correctChoiceId: 'a',
    explanation: '성함 is name (honorific). 댁 is the respectful word for house and 연세 for age.',
  }),
  q({
    id: 'ch8-q002', conceptId: 'vocabulary.honorific-nouns', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 할아버지께서는 지금 (          )에 계세요?\n나: 네, 집에 계세요.' },
    choices: ['연세', '성함', '나이', '댁'], correctChoiceId: 'd',
    explanation: 'The answer says 집 (house), and the respectful word for a grandfather’s house is 댁.',
  }),

  // Respectful verbs
  q({
    id: 'ch8-q003', conceptId: 'vocabulary.honorific-verbs', format: 'vocabulary', difficulty: 1,
    prompt: 'Which is the respectful word for 자다 (to sleep)?',
    choices: ['드시다', '주무시다', '계시다', '말씀하시다'], correctChoiceId: 'b',
    explanation: '주무시다 is to sleep (honorific). 드시다 is to eat and 계시다 to exist.',
  }),
  q({
    id: 'ch8-q004', conceptId: 'vocabulary.honorific-verbs', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '할머니께서 지금 방에 (          ).' },
    choices: ['있어요', '있으세요', '계세요', '계십니까'], correctChoiceId: 'c',
    explanation: 'For a respected person being somewhere, 있다 becomes 계시다: 계세요. 있으세요 is a common slip. 계십니까 is a question.',
  }),
  q({
    id: 'ch8-q005', conceptId: 'vocabulary.honorific-verbs', format: 'sentence-completion', difficulty: 2,
    prompt: 'Grandmother is having dinner. Choose what goes in the blank.',
    context: { kind: 'sentence', text: '할머니께서 저녁을 (          ).' },
    choices: ['드세요', '주무세요', '계세요', '말씀하세요'], correctChoiceId: 'a',
    explanation: '드시다 is the respectful word for 먹다, so 저녁을 드세요.',
  }),

  // Family
  q({
    id: 'ch8-q006', conceptId: 'vocabulary.family-members', format: 'vocabulary', difficulty: 1,
    prompt: 'Your father’s mother is your …',
    choices: ['어머니', '누나', '할머니', '딸'], correctChoiceId: 'c',
    explanation: '할머니 is grandmother. 어머니 is mother and 딸 daughter.',
  }),
  q({
    id: 'ch8-q007', conceptId: 'vocabulary.family-members', format: 'vocabulary', difficulty: 2,
    prompt: 'A woman talks about her older brother. Which word does she use?',
    choices: ['형', '오빠', '누나', '언니'], correctChoiceId: 'b',
    explanation: 'A woman calls her older brother 오빠. A man calls his older brother 형.',
  }),
  q({
    id: 'ch8-q008', conceptId: 'vocabulary.family-members', format: 'vocabulary', difficulty: 2,
    prompt: 'What does 남매 mean?',
    choices: ['brothers', 'sisters', 'son and daughter', 'brother and sister'], correctChoiceId: 'd',
    explanation: '남매 is a brother and sister. 형제 is brothers and 자매 is sisters.',
  }),

  // Food and home
  q({
    id: 'ch8-q009', conceptId: 'vocabulary.home-and-food-words', format: 'vocabulary', difficulty: 1,
    prompt: 'Which word means window?',
    choices: ['마당', '방', '집', '창문'], correctChoiceId: 'd',
    explanation: '창문 is window. 마당 is yard and 방 is room.',
  }),
  q({
    id: 'ch8-q010', conceptId: 'vocabulary.home-and-food-words', format: 'vocabulary', difficulty: 1,
    prompt: 'What is a 마당?',
    choices: ['A yard outside a house', 'A room for sleeping', 'A window', 'A kind of rice dish'], correctChoiceId: 'a',
    explanation: '마당 is a yard. The rice dish in this chapter is 비빔밥.',
  }),

  // Looks
  q({
    id: 'ch8-q011', conceptId: 'vocabulary.looks', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one means “to have long hair”?',
    choices: ['머리가 짧다', '키가 크다', '키가 작다', '머리가 길다'], correctChoiceId: 'd',
    explanation: '길다 is long, so 머리가 길다. 짧다 is the opposite, short.',
  }),
  q({
    id: 'ch8-q012', conceptId: 'vocabulary.looks', format: 'vocabulary', difficulty: 1,
    prompt: 'What is the opposite of 키가 크다?',
    choices: ['키가 작다', '머리가 짧다', '귀엽다', '잘생기다'], correctChoiceId: 'a',
    explanation: '키가 크다 is to be tall, and 키가 작다 is to be short.',
  }),
  q({
    id: 'ch8-q013', conceptId: 'vocabulary.looks', format: 'vocabulary', difficulty: 2,
    prompt: 'Which word means “to be handsome”?',
    choices: ['예쁘다', '귀엽다', '잘생기다', '키가 작다'], correctChoiceId: 'c',
    explanation: '잘생기다 is to be handsome. 예쁘다 is pretty and 귀엽다 cute.',
  }),

  // Personality
  q({
    id: 'ch8-q014', conceptId: 'vocabulary.personality', format: 'vocabulary', difficulty: 2,
    prompt: 'Your coworker comes early and works hard every day. What is the coworker like?',
    choices: ['얌전해요', '부지런해요', '귀여워요', '성격이 급해요'], correctChoiceId: 'b',
    explanation: '부지런하다 is to be diligent: hard-working and never lazy.',
  }),
  q({
    id: 'ch8-q015', conceptId: 'vocabulary.personality', format: 'vocabulary', difficulty: 1,
    prompt: 'Which one means “to be impatient”?',
    choices: ['친절하다', '착하다', '똑똑하다', '성격이 급하다'], correctChoiceId: 'd',
    explanation: '성격이 급하다 is to be impatient. 친절하다 is kind, 착하다 nice and 똑똑하다 smart.',
  }),
  q({
    id: 'ch8-q016', conceptId: 'vocabulary.personality', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '이 책은 정말 (          ). 저는 매일 읽어요.' },
    choices: ['재미있어요', '친절해요', '착해요', '부지런해요'], correctChoiceId: 'a',
    explanation: 'A book can be interesting: 재미있어요. Kind, nice and diligent describe people.',
  }),

  // -(으)시-
  q({
    id: 'ch8-q017', conceptId: 'grammar.eusi-honorific', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '선생님께서 책을 (          ).' },
    choices: ['읽세요', '읽으세요', '읽어세요', '읽으어요'], correctChoiceId: 'b',
    explanation: 'The stem 읽 ends in a consonant, so it takes 으세요: 읽으세요.',
  }),
  q({
    id: 'ch8-q018', conceptId: 'grammar.eusi-honorific', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose the respectful form of 살다.',
    context: { kind: 'sentence', text: '부모님께서는 한국에 (          ).' },
    choices: ['살으세요', '살세요', '사세요', '사으세요'], correctChoiceId: 'c',
    explanation: 'A stem ending in ㄹ drops the ㄹ and takes 세요: 살 → 사 → 사세요.',
  }),
  q({
    id: 'ch8-q019', conceptId: 'grammar.eusi-honorific', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '할아버지(          ) 마당에 계세요.' },
    choices: ['께서', '을', '에서', '에'], correctChoiceId: 'a',
    explanation: 'With a respectful verb like 계세요, the person takes 께서, the respectful form of 이/가.',
  }),
  q({
    id: 'ch8-q020', conceptId: 'grammar.eusi-honorific', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['할아버지께서 방에서 자으세요.', '할아버지께서 방에서 주무셔세요.', '할아버지께서 방에서 자세요.', '할아버지께서 방에서 주무세요.'], correctChoiceId: 'd',
    explanation: '자다 has its own respectful word, 주무시다, so 주무세요. 자세요 adds 세요 to the plain verb instead.',
  }),
  q({
    id: 'ch8-q021', conceptId: 'grammar.eusi-honorific', format: 'grammar', difficulty: 3,
    prompt: 'Which sentence uses -(으)시- correctly?',
    choices: ['저는 회사원이세요.', '제 어머니께서는 간호사세요.', '제 동생께서 학생이세요.', '저는 한국에 사세요.'], correctChoiceId: 'b',
    explanation: 'Use -(으)시- for a respected person, like your mother, and never for yourself. A younger sibling doesn’t take 께서 or -(으)시-.',
  }),

  // -고
  q({
    id: 'ch8-q022', conceptId: 'grammar.go-and', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '제 친구는 키가 (          ) 머리가 길어요.' },
    choices: ['커고', '크고', '크어', '커요고'], correctChoiceId: 'b',
    explanation: '-고 goes straight on the stem 크: 크고. Don’t build on 커요.',
  }),
  q({
    id: 'ch8-q023', conceptId: 'grammar.go-and', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 밥을 먹어고 잤어요.', '어제 밥을 먹고 자았어요.', '어제 밥을 먹고 잤어요.', '어제 밥을 먹고 자요고.'], correctChoiceId: 'c',
    explanation: '먹 + 고 joins the actions in order, and the last verb carries the past: 먹고 잤어요.',
  }),
  q({
    id: 'ch8-q024', conceptId: 'grammar.go-and', format: 'sentence-completion', difficulty: 2,
    prompt: 'Choose what goes in the blank.',
    context: { kind: 'sentence', text: '제 형은 회사원(          ) 저는 학생이에요.' },
    choices: ['이고', '고', '이에요', '을'], correctChoiceId: 'a',
    explanation: 'With a noun, -고 comes after 이: 회사원이고. 회사원 ends in a consonant, so 이 can’t be dropped.',
  }),

  // Polite speech and 반말
  q({
    id: 'ch8-q025', conceptId: 'culture.honorifics-banmal', format: 'reading', difficulty: 1,
    prompt: 'Who do people usually speak 반말 with?',
    choices: ['Their boss at work', 'Close friends and younger family members', 'Someone they have just met', 'Customers in a shop'], correctChoiceId: 'b',
    explanation: '반말 is casual speech for people you are close to, such as close friends and younger family members.',
  }),
  q({
    id: 'ch8-q026', conceptId: 'culture.honorifics-banmal', format: 'reading', difficulty: 2,
    prompt: 'A new coworker is younger than you. What is the safer choice at first?',
    choices: ['Use 반말 because they are younger', 'Call them only by their name', 'Use polite speech until you are close', 'Speak only English'], correctChoiceId: 'c',
    explanation: 'With someone you have just met, use polite speech even if they are younger. Many workplaces use it with everyone.',
  }),
  q({
    id: 'ch8-q027', conceptId: 'vocabulary.honorific-nouns', format: 'vocabulary', difficulty: 1,
    prompt: 'Which is the respectful word for 나이 (age)?',
    choices: ['연세', '성함', '댁', '이름'], correctChoiceId: 'a',
    explanation: '연세 is age (honorific). 성함 is the respectful word for name and 댁 for house.',
  }),
  q({
    id: 'ch8-q028', conceptId: 'vocabulary.honorific-nouns', format: 'vocabulary', difficulty: 2,
    prompt: 'Which pair has the same meaning in plain and respectful speech?',
    choices: ['이름 – 연세', '집 – 댁', '나이 – 성함', '집 – 성함'], correctChoiceId: 'b',
    explanation: '집 and 댁 both mean house. 이름 goes with 성함 and 나이 goes with 연세.',
  }),
  q({
    id: 'ch8-q029', conceptId: 'vocabulary.home-and-food-words', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '점심에 (          )을 먹어요.' },
    choices: ['창문', '마당', '비빔밥', '방'], correctChoiceId: 'c',
    explanation: '먹어요 needs something to eat: 비빔밥. 창문 is window, 마당 is yard and 방 is room.',
  }),
  q({
    id: 'ch8-q030', conceptId: 'vocabulary.home-and-food-words', format: 'sentence-completion', difficulty: 1,
    prompt: 'Choose the word that fits the sentence.',
    context: { kind: 'sentence', text: '창문을 (          ).' },
    choices: ['먹어요', '마셔요', '읽어요', '닦아요'], correctChoiceId: 'd',
    explanation: 'You wipe a window: 창문을 닦다 becomes 창문을 닦아요.',
  }),
  q({
    id: 'ch8-q031', conceptId: 'culture.honorifics-banmal', format: 'reading', difficulty: 2,
    prompt: 'How do many Korean children speak to their own parents?',
    choices: ['In 반말, because they are close', 'In the formal style used in news reports', 'By using their parents’ first names', 'Only in the polite style used with customers'], correctChoiceId: 'a',
    explanation: 'Many children speak 반말 to their parents. It shows closeness, not disrespect.',
  }),
  q({
    id: 'ch8-q032', conceptId: 'culture.honorifics-banmal', format: 'reading', difficulty: 2,
    prompt: 'A coworker says 말 편하게 하세요. What does it mean?',
    choices: ['Please speak more loudly', 'You may speak casually with me', 'Please stop talking', 'Please talk only about work'], correctChoiceId: 'b',
    explanation: '편하게 means comfortably. A coworker says this to suggest using 반말.',
  }),
]
