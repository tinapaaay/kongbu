import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 2 (Daily Necessities). Original scripts using only grammar taught through
 * Chapter 2; none reuse the book's dialogues or its p.69 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch2')

export const chapter2Listening: ListeningItem[] = [
  l({
    id: 'ch2-l001', conceptId: 'vocabulary.demonstratives-daily-objects',
    promptEn: 'Listen. What is the thing over there?',
    script: [{ speaker: 'man', ko: '저것은 거울이에요.' }],
    scriptEn: 'That over there is a mirror.',
    choices: ['가방', '빗', '거울', '안경'], correctChoiceId: 'c',
    explanation: '저것 is something away from both people, and 거울 is a mirror.',
  }),
  l({
    id: 'ch2-l002', conceptId: 'vocabulary.office-supplies',
    promptEn: 'Listen. What does the woman have?',
    script: [{ speaker: 'woman', ko: '이건 계산기예요.' }],
    scriptEn: 'This is a calculator.',
    choices: ['계산기', '컴퓨터', '가위', '볼펜'], correctChoiceId: 'a',
    explanation: '계산기 is a calculator. 이건 is the short form of 이것은.',
  }),
  l({
    id: 'ch2-l003', conceptId: 'vocabulary.personal-necessities',
    promptEn: 'Listen. What is the woman’s item?',
    script: [
      { speaker: 'man', ko: '그건 뭐예요?' },
      { speaker: 'woman', ko: '화장품이에요.' },
    ],
    scriptEn: 'Man: What is that? Woman: It’s cosmetics.',
    choices: ['휴지', '베개', '컵', '화장품'], correctChoiceId: 'd',
    explanation: '화장품 is cosmetics. 그건 is the thing near the listener, so the man means the woman’s item.',
  }),
  l({
    id: 'ch2-l004', conceptId: 'grammar.ieyo-yeyo',
    promptEn: 'Listen. What is the man’s job?',
    script: [
      { speaker: 'woman', ko: '경찰관이에요?' },
      { speaker: 'man', ko: '아니요, 저는 소방관이에요.' },
    ],
    scriptEn: 'Woman: Are you a police officer? Man: No, I’m a firefighter.',
    choices: ['경찰관', '소방관', '기술자', '농부'], correctChoiceId: 'b',
    explanation: '아니요 says no to 경찰관. 소방관이에요 means he is a firefighter.',
  }),
  l({
    id: 'ch2-l005', conceptId: 'grammar.i-ga-anieyo',
    promptEn: 'Listen. What does the man have?',
    script: [{ speaker: 'man', ko: '이건 연필이 아니에요. 볼펜이에요.' }],
    scriptEn: 'This isn’t a pencil. It’s a pen.',
    choices: ['연필', '칼', '볼펜', '빗'], correctChoiceId: 'c',
    explanation: '연필이 아니에요 says what it is not. The next sentence says what it is: 볼펜, a pen.',
  }),
  l({
    id: 'ch2-l006', conceptId: 'grammar.ui-possession',
    promptEn: 'Listen. Whose glasses are they?',
    script: [{ speaker: 'woman', ko: '이건 간호사의 안경이에요.' }],
    scriptEn: 'These are the nurse’s glasses.',
    choices: ['The nurse’s', 'The doctor’s', 'The teacher’s', 'The clerk’s'], correctChoiceId: 'a',
    explanation: '의 links the owner to the thing: 간호사의 안경, the nurse’s glasses.',
  }),
  l({
    id: 'ch2-l007', conceptId: 'culture.shopping-savings-korea',
    promptEn: 'Listen. What does the offer mean?',
    script: [{ speaker: 'woman', ko: '화장품은 원 플러스 원이에요.' }],
    scriptEn: 'The cosmetics are one plus one.',
    choices: ['Everything is 1% cheaper', 'Delivery is free', 'You get a coupon for next time', 'You get two for the price of one'], correctChoiceId: 'd',
    explanation: '원 플러스 원, written 1+1, means two items for the price of one.',
  }),
  l({
    id: 'ch2-l008', conceptId: 'grammar.i-ga-anieyo',
    promptEn: 'Listen. Whose bag is it?',
    script: [
      { speaker: 'woman', ko: '이건 툰툰 씨의 가방이에요?' },
      { speaker: 'man', ko: '아니요, 제 가방이 아니에요. 회사 가방이에요.' },
    ],
    scriptEn: 'Woman: Is this your bag, Tun Tun? Man: No, it isn’t my bag. It’s the company’s.',
    choices: ['The man’s', 'The company’s', 'The woman’s', 'The teacher’s'], correctChoiceId: 'b',
    explanation: '제 가방이 아니에요 says it isn’t his. 회사 가방 is the company’s bag.',
  }),
]
