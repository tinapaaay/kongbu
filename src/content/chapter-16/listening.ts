import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Pilot listening practice for Chapter 16 (issue #21). Original scripts using only grammar taught through Chapter 16;
 * none reuse the book's dialogues or its p.209 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch16')

export const chapter16Listening: ListeningItem[] = [
  l({
    id: 'ch16-l001', conceptId: 'vocabulary.housing-types',
    promptEn: 'Listen. What kind of home does the woman live in?',
    script: [{ speaker: 'woman', ko: '저는 혼자 살아요. 방 하나에 부엌과 화장실이 있어요. 회사 근처에 있어서 편해요.' }],
    scriptEn: 'I live alone. There’s one room, with a kitchen and a bathroom. It’s near my company, so it’s convenient.',
    choices: ['아파트', '원룸', '기숙사', '주택'], correctChoiceId: 'b',
    explanation: 'One room with its own kitchen and bathroom, for one person, is a 원룸 (studio apartment). A 기숙사 is shared housing a company or school provides.',
  }),
  l({
    id: 'ch16-l002', conceptId: 'vocabulary.housing-types',
    promptEn: 'Listen. Where does the man live?',
    script: [{ speaker: 'man', ko: '회사에서 방을 줘요. 같은 회사 사람들이 다 이 건물에 살아요. 그래서 월세를 안 내요.' }],
    scriptEn: 'The company gives me a room. People from the same company all live in this building. So I don’t pay monthly rent.',
    choices: ['고시원', '빌라', '오피스텔', '기숙사'], correctChoiceId: 'd',
    explanation: 'A building where the company houses its workers, rent-free, is a 기숙사 (dormitory). A 고시원 is a tiny room you rent yourself.',
  }),
  l({
    id: 'ch16-l003', conceptId: 'vocabulary.house-hunting',
    promptEn: 'Listen. Where are these two people talking?',
    script: [
      { speaker: 'woman', ko: '어서 오세요.' },
      { speaker: 'man', ko: '안녕하세요. 회사 근처에서 원룸을 구하고 싶어요.' },
      { speaker: 'woman', ko: '네, 지금 원룸이 두 개 있어요.' },
    ],
    scriptEn: 'Woman: Welcome. Man: Hello. I want to find a studio near my company. Woman: OK, we have two studios right now.',
    choices: ['부동산', '은행', '기숙사', '편의점'], correctChoiceId: 'a',
    explanation: 'He wants to find a place to live, and she has studios to show, so they are at a 부동산 (real estate agency).',
  }),
  l({
    id: 'ch16-l004', conceptId: 'vocabulary.house-hunting',
    promptEn: 'Listen. How much is the monthly rent?',
    script: [{ speaker: 'man', ko: '이 집은 보증금이 천만 원이에요. 월세는 사십만 원이에요.' }],
    scriptEn: 'This place has a security deposit of 10 million won. The monthly rent is 400,000 won.',
    choices: ['400만 원', '100만 원', '40만 원', '1000만 원'], correctChoiceId: 'c',
    explanation: '월세 (monthly rent) is 사십만 원, 400,000 won. 천만 원 (10 million won) is the 보증금, the security deposit.',
  }),
  l({
    id: 'ch16-l005', conceptId: 'grammar.go-sipda',
    promptEn: 'Listen. What kind of home does the woman want?',
    script: [
      { speaker: 'man', ko: '어떤 집에서 살고 싶어요?' },
      { speaker: 'woman', ko: '조용한 집에서 살고 싶어요. 지금 집은 너무 시끄러워요.' },
    ],
    scriptEn: 'Man: What kind of home do you want to live in? Woman: I want to live somewhere quiet. My place now is too noisy.',
    choices: ['넓은 집', '깨끗한 집', '회사 근처 집', '조용한 집'], correctChoiceId: 'd',
    explanation: '살고 싶어요 says what she wants: a quiet home (조용한 집). Her home now is noisy (시끄러워요).',
  }),
  l({
    id: 'ch16-l006', conceptId: 'grammar.go-sipda',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'man', ko: '이번 주말에 뭐 하고 싶어요?' }],
    scriptEn: 'What do you want to do this weekend?',
    choices: ['주말이 좋아요.', '네, 하고 싶어요.', '영화를 보고 싶어요.', '주말이에요.'], correctChoiceId: 'c',
    explanation: 'He asks what you want to do (뭐 하고 싶어요?), so the reply names an activity with -고 싶어요. 네 answers a yes-or-no question, not a “what” question.',
  }),
  l({
    id: 'ch16-l007', conceptId: 'grammar.jiman-contrast',
    promptEn: 'Listen. Which is true about the woman’s new home?',
    script: [{ speaker: 'woman', ko: '새 집은 넓지만 교통이 불편해요. 근처에 지하철역이 없어요.' }],
    scriptEn: 'My new place is roomy, but getting around is inconvenient. There’s no subway station nearby.',
    choices: ['집이 넓어요.', '집이 좁아요.', '교통이 편리해요.', '집이 시끄러워요.'], correctChoiceId: 'a',
    explanation: '-지만 joins a good point and a bad one: the home is roomy (넓어요), but transport is inconvenient (불편해요).',
  }),
  l({
    id: 'ch16-l008', conceptId: 'vocabulary.living-environment',
    promptEn: 'Listen. What is the problem near the dormitory?',
    script: [
      { speaker: 'man', ko: '기숙사가 어때요?' },
      { speaker: 'woman', ko: '방은 깨끗해요. 그런데 근처에 마트나 병원이 없어서 불편해요.' },
    ],
    scriptEn: 'Man: How is the dorm? Woman: The room is clean. But there’s no mart or hospital nearby, so it’s inconvenient.',
    choices: ['교통', '편의 시설', '전망', '방'], correctChoiceId: 'b',
    explanation: 'Marts and hospitals are 편의 시설 (facilities). The room itself is clean, so the problem is what’s nearby.',
  }),
]
