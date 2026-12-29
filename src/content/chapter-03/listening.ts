import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 3 (Locations and Places). Original scripts using only grammar taught through
 * Chapter 3; none reuse the book's dialogues or its p.79 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch3')

export const chapter3Listening: ListeningItem[] = [
  l({
    id: 'ch3-l001', conceptId: 'grammar.i-ga-itda-eopda',
    promptEn: 'Listen. What is in the room?',
    script: [{ speaker: 'woman', ko: '방에 책상이 있어요. 옷장은 없어요.' }],
    scriptEn: 'There is a desk in the room. There is no closet.',
    choices: ['책상', '옷장', '소파', '침대'], correctChoiceId: 'a',
    explanation: '책상이 있어요 says there is a desk. 옷장은 없어요 says there is no closet.',
  }),
  l({
    id: 'ch3-l002', conceptId: 'vocabulary.places-in-town',
    promptEn: 'Listen. Where is the woman?',
    script: [{ speaker: 'woman', ko: '저는 미용실에 있어요.' }],
    scriptEn: 'I’m at the hair salon.',
    choices: ['은행', '약국', '편의점', '미용실'], correctChoiceId: 'd',
    explanation: '미용실 is a hair salon.',
  }),
  l({
    id: 'ch3-l003', conceptId: 'vocabulary.home-and-dorm',
    promptEn: 'Listen. Where is the washer?',
    script: [
      { speaker: 'man', ko: '세탁기는 어디에 있어요?' },
      { speaker: 'woman', ko: '화장실에 있어요.' },
    ],
    scriptEn: 'Man: Where is the washer? Woman: It’s in the bathroom.',
    choices: ['부엌', '화장실', '거실', '방'], correctChoiceId: 'b',
    explanation: '화장실 is the restroom or bathroom. 어디 asks where.',
  }),
  l({
    id: 'ch3-l004', conceptId: 'vocabulary.here-there-where',
    promptEn: 'Listen. What place are they at now?',
    script: [
      { speaker: 'man', ko: '커피숍은 어디에 있어요?' },
      { speaker: 'woman', ko: '저기에 있어요. 여기는 편의점이에요.' },
    ],
    scriptEn: 'Man: Where is the coffee shop? Woman: It’s over there. This is a convenience store.',
    choices: ['커피숍', '식당', '편의점', '시장'], correctChoiceId: 'c',
    explanation: '여기 is here, so they are at the 편의점. The coffee shop is 저기, over there.',
  }),
  l({
    id: 'ch3-l005', conceptId: 'grammar.i-ga-itda-eopda',
    promptEn: 'Listen. What does the man not have?',
    script: [{ speaker: 'man', ko: '저는 휴대폰이 있어요. 컴퓨터는 없어요.' }],
    scriptEn: 'I have a cell phone. I don’t have a computer.',
    choices: ['휴대폰', '컴퓨터', '텔레비전', '시계'], correctChoiceId: 'b',
    explanation: '없어요 says he does not have it: 컴퓨터. 휴대폰이 있어요 says he has a phone.',
  }),
  l({
    id: 'ch3-l006', conceptId: 'grammar.e-location',
    promptEn: 'Listen. Where is the wallet?',
    script: [{ speaker: 'woman', ko: '가방은 의자에 있어요. 지갑은 식탁에 있어요.' }],
    scriptEn: 'The bag is on the chair. The wallet is on the table.',
    choices: ['의자', '침대', '식탁', '책상'], correctChoiceId: 'c',
    explanation: '에 marks where something is. 지갑 goes with 식탁에, on the table.',
  }),
  l({
    id: 'ch3-l007', conceptId: 'culture.korean-cities',
    promptEn: 'Listen. What is true about the city where the man’s company is?',
    script: [{ speaker: 'man', ko: '제 회사는 부산에 있어요.' }],
    scriptEn: 'My company is in Busan.',
    choices: ['It is Korea’s capital.', 'It was founded in 2012.', 'Korea’s main international airport is there.', 'It is Korea’s second-largest city, on the coast.'], correctChoiceId: 'd',
    explanation: '부산 is Busan, on the southeast coast. Seoul is the capital, Sejong was founded in 2012, and the main airport is in Incheon.',
  }),
  l({
    id: 'ch3-l008', conceptId: 'vocabulary.furniture-electronics',
    promptEn: 'Listen. What does the man say it is?',
    script: [
      { speaker: 'woman', ko: '이건 냉장고예요?' },
      { speaker: 'man', ko: '아니요, 냉장고가 아니에요. 세탁기예요.' },
    ],
    scriptEn: 'Woman: Is this a refrigerator? Man: No, it isn’t a refrigerator. It’s a washer.',
    choices: ['세탁기', '냉장고', '청소기', '에어컨'], correctChoiceId: 'a',
    explanation: 'He says it is not a 냉장고 and then names it: 세탁기, a washer.',
  }),
]
