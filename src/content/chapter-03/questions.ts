import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original beginner practice. Korean contexts use only grammar taught through Chapter 3. All items are draft. */
const q = questionMaker('ch3')
const DIALOGUE = '다음 대화의 빈칸에 들어갈 가장 알맞은 것을 고르십시오.'

export const chapter3Questions: Question[] = [
  // Furniture and electronics
  q({
    id: 'ch3-q001', conceptId: 'vocabulary.furniture-electronics', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'It keeps food and drinks cold. It usually stands in the kitchen.' },
    choices: ['냉장고', '세탁기', '전자레인지', '청소기'], correctChoiceId: 'a',
    explanation: '냉장고 (refrigerator) keeps food cold. 세탁기 washes clothes, 전자레인지 heats food and 청소기 cleans floors.',
  }),
  q({
    id: 'ch3-q002', conceptId: 'vocabulary.furniture-electronics', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'You put dirty clothes in it with some soap, and it washes them.' },
    choices: ['에어컨', '옷장', '세탁기', '냉장고'], correctChoiceId: 'c',
    explanation: '세탁기 (washer) washes clothes. 옷장 (closet) only keeps clean clothes; 에어컨 cools a room and 냉장고 keeps food cold.',
  }),
  q({
    id: 'ch3-q003', conceptId: 'vocabulary.furniture-electronics', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “vacuum cleaner”?',
    choices: ['세탁기', '청소기', '냉장고', '에어컨'], correctChoiceId: 'b',
    explanation: '청소기 is a vacuum cleaner. The other three are also machines at home: a washer, a refrigerator and an air conditioner.',
  }),
  q({
    id: 'ch3-q004', conceptId: 'vocabulary.furniture-electronics', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'You sleep on it at night. It is not the soft seat in the living room.' },
    choices: ['식탁', '소파', '의자', '침대'], correctChoiceId: 'd',
    explanation: '침대 (bed) is for sleeping. 소파 is the living-room seat, 의자 is a chair and 식탁 is the table you eat at.',
  }),
  q({
    id: 'ch3-q005', conceptId: 'vocabulary.furniture-electronics', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the item described.',
    context: { kind: 'sentence', text: 'On a hot summer day, it blows cool air into the room.' },
    choices: ['텔레비전', '청소기', '전자레인지', '에어컨'], correctChoiceId: 'd',
    explanation: '에어컨 (air conditioner) cools a room. A television, a vacuum cleaner and a microwave do other jobs.',
  }),

  // Places in town
  q({
    id: 'ch3-q006', conceptId: 'vocabulary.places-in-town', format: 'vocabulary', difficulty: 1,
    prompt: 'Where do you go?',
    context: { kind: 'sentence', text: 'You have a high fever and want a doctor to examine you.' },
    choices: ['약국', '병원', '은행', '우체국'], correctChoiceId: 'b',
    explanation: 'A doctor examines you at 병원 (hospital). 약국 (pharmacy) sells medicine but has no doctor to examine you.',
  }),
  q({
    id: 'ch3-q007', conceptId: 'vocabulary.places-in-town', format: 'vocabulary', difficulty: 1,
    prompt: 'Where do you go?',
    context: { kind: 'sentence', text: 'You want to buy stamps and send a letter home.' },
    choices: ['약국', '은행', '미용실', '우체국'], correctChoiceId: 'd',
    explanation: '우체국 (post office) sells stamps and sends letters. A pharmacy, bank and hair salon do not.',
  }),
  q({
    id: 'ch3-q008', conceptId: 'vocabulary.places-in-town', format: 'vocabulary', difficulty: 1,
    prompt: 'Where do you go?',
    context: { kind: 'sentence', text: 'You have a cold and want to buy cold medicine. You don’t need to see a doctor.' },
    choices: ['약국', '병원', '커피숍', '회사'], correctChoiceId: 'a',
    explanation: '약국 (pharmacy) sells medicine. 병원 is for seeing a doctor, which you don’t need here.',
  }),
  q({
    id: 'ch3-q009', conceptId: 'vocabulary.places-in-town', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “workplace”, the company you work for?',
    choices: ['식당', '시장', '은행', '회사'], correctChoiceId: 'd',
    explanation: '회사 is a company or workplace. 식당 is a restaurant, 시장 a market and 은행 a bank.',
  }),
  q({
    id: 'ch3-q010', conceptId: 'vocabulary.places-in-town', format: 'vocabulary', difficulty: 1,
    prompt: 'Which place is described?',
    context: { kind: 'sentence', text: 'A small shop that is open 24 hours a day. It sells snacks, drinks and toilet paper.' },
    choices: ['슈퍼마켓', '시장', '편의점', '미용실'], correctChoiceId: 'c',
    explanation: '편의점 (convenience store) is small and open around the clock. A supermarket and a market are bigger and usually close at night.',
  }),

  // Home and dorm
  q({
    id: 'ch3-q011', conceptId: 'vocabulary.home-and-dorm', format: 'vocabulary', difficulty: 1,
    prompt: 'Which room is described?',
    context: { kind: 'sentence', text: 'In this room at home, you cook and wash the dishes.' },
    choices: ['거실', '부엌', '방', '화장실'], correctChoiceId: 'b',
    explanation: '부엌 (kitchen) is where you cook. 거실 is the living room, 방 a room such as a bedroom, and 화장실 the restroom.',
  }),
  q({
    id: 'ch3-q012', conceptId: 'vocabulary.home-and-dorm', format: 'vocabulary', difficulty: 1,
    prompt: 'Which place is described?',
    context: { kind: 'sentence', text: 'Many workers from the same company live together in a building the company provides.' },
    choices: ['기숙사', '은행', '식당', '거실'], correctChoiceId: 'a',
    explanation: '기숙사 (dormitory) is shared housing, often provided by a company. The others are not places where workers live.',
  }),
  q({
    id: 'ch3-q013', conceptId: 'vocabulary.home-and-dorm', format: 'vocabulary', difficulty: 1,
    prompt: 'Which Korean word means “living room”?',
    choices: ['부엌', '방', '거실', '화장실'], correctChoiceId: 'c',
    explanation: '거실 is the living room. 부엌 is the kitchen, 방 a room and 화장실 the restroom.',
  }),

  // Here, there, where
  q({
    id: 'ch3-q014', conceptId: 'vocabulary.here-there-where', format: 'vocabulary', difficulty: 1,
    prompt: 'Choose the word for this situation.',
    context: { kind: 'sentence', text: 'You point to a shop far away from both you and your friend.' },
    choices: ['여기', '거기', '저기', '어디'], correctChoiceId: 'c',
    explanation: '저기 is a place away from both people, like 저것 for things. 여기 is near you, 거기 near the listener, and 어디 asks where.',
  }),
  q({
    id: 'ch3-q015', conceptId: 'vocabulary.here-there-where', format: 'vocabulary', difficulty: 1,
    prompt: 'You are new in the building and have no idea where the restroom is. Complete your question.',
    context: { kind: 'sentence', text: '화장실이 (          )에 있어요?' },
    choices: ['어디', '여기', '저기', '거기'], correctChoiceId: 'a',
    explanation: 'You don’t know the place, so you ask where: 어디. The other three name a place you already have in mind, and turn the question into “Is it here / over there?”',
  }),
  q({
    id: 'ch3-q016', conceptId: 'vocabulary.here-there-where', format: 'vocabulary', difficulty: 2,
    prompt: 'Choose the word for this situation.',
    context: { kind: 'sentence', text: 'On the phone, your friend says they are at the bank. You ask about the place where your friend is now, not where you are.' },
    choices: ['저기', '여기', '어디', '거기'], correctChoiceId: 'd',
    explanation: '거기 points to the listener’s place, like 그것 for things. 여기 would mean your own place, and 저기 a place you can both see in the distance.',
  }),

  // 이/가 있어요, 없어요
  q({
    id: 'ch3-q017', conceptId: 'grammar.i-ga-itda-eopda', format: 'grammar', difficulty: 1,
    prompt: 'Choose the particles in order.',
    context: { kind: 'sentence', text: '옷장(          ) 있어요. / 의자(          ) 없어요.' },
    choices: ['이 / 가', '가 / 이', '이 / 이', '가 / 가'], correctChoiceId: 'a',
    explanation: 'The first noun ends in the consonant ㅇ and takes 이; the second ends in a vowel and takes 가.',
  }),
  q({
    id: 'ch3-q018', conceptId: 'grammar.i-ga-itda-eopda', format: 'grammar', difficulty: 1,
    prompt: 'Choose the sentence with the right particle and spacing.',
    choices: ['세탁기이 없어요.', '세탁기가 없어요.', '세탁기가없어요.', '세탁기 가 없어요.'], correctChoiceId: 'b',
    explanation: 'The noun ends in a vowel, so it takes 가. The particle is attached to the noun, and there is a space before 없어요.',
  }),
  q({
    id: 'ch3-q019', conceptId: 'grammar.i-ga-itda-eopda', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 기숙사에 에어컨이 있어요?\n나: 아니요, (          ).' },
    choices: ['에어컨이 있어요', '에어컨이 아니에요', '에어컨이 없어요', '에어컨이에요'], correctChoiceId: 'c',
    explanation: '아니요 answers that there isn’t one, so 없어요. 아니에요 would say something is not an air conditioner, which is a different idea.',
  }),
  q({
    id: 'ch3-q020', conceptId: 'grammar.i-ga-itda-eopda', format: 'grammar', difficulty: 2,
    prompt: 'Choose the particle that means “also”.',
    context: { kind: 'sentence', text: '방에 책상이 있어요. 의자(          ) 있어요.' },
    choices: ['가', '도', '는', '이'], correctChoiceId: 'b',
    explanation: '도 means “also” and takes the place of 이/가. 가 would only say that there is a chair, without “also”.',
  }),

  // 에 (place)
  q({
    id: 'ch3-q021', conceptId: 'grammar.e-location', format: 'dialogue-completion', difficulty: 1,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 반장님은 어디에 있어요?\n나: (          ).' },
    choices: ['사무실이 있어요', '사무실에 있어요', '사무실은 없어요', '사무실에 없어요'], correctChoiceId: 'b',
    explanation: 'To say where someone is, attach 에 to the place: 사무실에 있어요. 사무실이 있어요 says an office exists, and the 없어요 answers don’t say where.',
  }),
  q({
    id: 'ch3-q022', conceptId: 'grammar.e-location', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '냉장고는 부엌(          ) 있어요.' },
    choices: ['이', '가', '는', '에'], correctChoiceId: 'd',
    explanation: 'The kitchen is the place where the refrigerator is, so it takes 에. 이 and 가 mark the thing that exists, not the place.',
  }),
  q({
    id: 'ch3-q023', conceptId: 'grammar.e-location', format: 'grammar', difficulty: 2,
    prompt: 'Which sentence says that there is a table in the kitchen?',
    choices: ['식탁에 부엌이 있어요.', '부엌이 식탁에 있어요.', '부엌에 식탁이 있어요.', '부엌은 식탁이에요.'], correctChoiceId: 'c',
    explanation: 'The place takes 에 and the thing that is there takes 이/가. The first two swap the roles; the last says the kitchen is a table.',
  }),
  q({
    id: 'ch3-q024', conceptId: 'grammar.e-location', format: 'dialogue-completion', difficulty: 2,
    prompt: DIALOGUE,
    context: { kind: 'dialogue', text: '가: 여기는 (          )?\n나: 약국이에요.' },
    choices: ['어디에 있어요', '어디예요', '어디가 있어요', '어디에요'], correctChoiceId: 'b',
    explanation: 'The answer says what this place is, so the question uses 예요: 어디예요? 어디에 있어요? asks where something is. 어디에요 is a common misspelling.',
  }),

  // Korea's cities
  q({
    id: 'ch3-q025', conceptId: 'culture.korean-cities', format: 'reading', difficulty: 1,
    prompt: 'Which Korean city is best known for car factories and shipbuilding?',
    choices: ['울산', '세종', '광주', '대전'], correctChoiceId: 'a',
    explanation: 'Ulsan is Korea’s big industrial city for cars and ships. Sejong is the government city, Gwangju is known for arts and Daejeon for science.',
  }),
  q({
    id: 'ch3-q026', conceptId: 'culture.korean-cities', format: 'reading', difficulty: 2,
    prompt: 'Which city was founded in 2012 so that many government ministries could work in one place?',
    choices: ['세종', '부산', '대구', '서울'], correctChoiceId: 'a',
    explanation: 'Sejong was built as an administrative city, and ministries such as education and employment and labour moved there. Seoul is still the capital.',
  }),
  q({
    id: 'ch3-q027', conceptId: 'culture.korean-cities', format: 'reading', difficulty: 1,
    prompt: 'Which city has Korea’s main international airport?',
    choices: ['대전', '광주', '인천', '대구'], correctChoiceId: 'c',
    explanation: 'Most international travellers arrive at Incheon International Airport, west of Seoul.',
  }),
  q({
    id: 'ch3-q028', conceptId: 'culture.korean-cities', format: 'reading', difficulty: 1,
    prompt: 'Which city is Korea’s second largest, with a big port on the southeast coast?',
    choices: ['서울', '세종', '대전', '부산'], correctChoiceId: 'd',
    explanation: 'Busan is the second-largest city, known for its container port and beaches. Seoul is the largest.',
  }),
]
