import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 4 (Actions and Objects). Original scripts using only grammar taught through
 * Chapter 4; none reuse the book's dialogues or its p.89 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch4')

export const chapter4Listening: ListeningItem[] = [
  l({
    id: 'ch4-l001', conceptId: 'vocabulary.everyday-verbs',
    promptEn: 'Listen. What is the man doing now?',
    script: [{ speaker: 'man', ko: '저는 지금 쉬어요.' }],
    scriptEn: 'I’m taking a break now.',
    choices: ['일해요.', '자요.', '쉬어요.', '공부해요.'], correctChoiceId: 'c',
    explanation: '쉬어요 is from 쉬다, to take a break.',
  }),
  l({
    id: 'ch4-l002', conceptId: 'vocabulary.food-and-drink',
    promptEn: 'Listen. What does the woman drink?',
    script: [{ speaker: 'woman', ko: '저는 빵을 먹어요. 우유를 마셔요.' }],
    scriptEn: 'I’m eating bread. I’m drinking milk.',
    choices: ['커피', '우유', '주스', '물'], correctChoiceId: 'b',
    explanation: '우유를 마셔요 says she is drinking milk. 빵 goes with 먹어요.',
  }),
  l({
    id: 'ch4-l003', conceptId: 'vocabulary.watching-reading',
    promptEn: 'Listen. What does the man watch today?',
    script: [{ speaker: 'man', ko: '저는 오늘 영화를 봐요.' }],
    scriptEn: 'I’m watching a movie today.',
    choices: ['영화', '텔레비전', '책', '신문'], correctChoiceId: 'a',
    explanation: '영화 is a movie, and 봐요 is from 보다, to watch.',
  }),
  l({
    id: 'ch4-l004', conceptId: 'grammar.a-eoyo-polite',
    promptEn: 'Listen. What is the woman doing?',
    script: [
      { speaker: 'man', ko: '지금 일해요?' },
      { speaker: 'woman', ko: '아니요, 전화해요.' },
    ],
    scriptEn: 'Man: Are you working now? Woman: No, I’m on the phone.',
    choices: ['일해요.', '운동해요.', '쇼핑해요.', '전화해요.'], correctChoiceId: 'd',
    explanation: '아니요 says no to working. 전화해요 is the polite form of 전화하다, to call.',
  }),
  l({
    id: 'ch4-l005', conceptId: 'grammar.eul-reul',
    promptEn: 'Listen. What is the man eating?',
    script: [
      { speaker: 'woman', ko: '지금 뭐 먹어요?' },
      { speaker: 'man', ko: '과자를 먹어요.' },
    ],
    scriptEn: 'Woman: What are you eating now? Man: I’m eating a snack.',
    choices: ['사과', '빵', '과자', '밥'], correctChoiceId: 'c',
    explanation: '를 marks what he is eating: 과자, a snack.',
  }),
  l({
    id: 'ch4-l006', conceptId: 'culture.floor-sitting',
    promptEn: 'Listen. You are visiting. What should you expect to do?',
    script: [{ speaker: 'woman', ko: '여기는 제 집이에요. 의자는 없어요. 소파는 없어요.' }],
    scriptEn: 'This is my home. There are no chairs. There is no sofa.',
    choices: ['Keep your shoes on and sit on a chair', 'Take off your shoes and sit on the floor', 'Take off your shoes and sit on the sofa', 'Keep your shoes on and stand'], correctChoiceId: 'b',
    explanation: 'In a Korean home you take off your shoes, and she says there is no chair or sofa, so you sit on the floor.',
  }),
  l({
    id: 'ch4-l007', conceptId: 'vocabulary.watching-reading',
    promptEn: 'Listen. What is the teacher doing?',
    script: [{ speaker: 'woman', ko: '선생님은 사무실에 있어요. 책을 읽어요.' }],
    scriptEn: 'The teacher is in the office. The teacher is reading a book.',
    choices: ['영화를 봐요.', '신문을 읽어요.', '전화해요.', '책을 읽어요.'], correctChoiceId: 'd',
    explanation: '책을 읽어요: reading a book. A newspaper would be 신문.',
  }),
  l({
    id: 'ch4-l008', conceptId: 'vocabulary.food-and-drink',
    promptEn: 'Listen. What is in the refrigerator?',
    script: [{ speaker: 'man', ko: '냉장고에 주스가 있어요. 물은 없어요.' }],
    scriptEn: 'There is juice in the refrigerator. There is no water.',
    choices: ['주스', '물', '우유', '커피'], correctChoiceId: 'a',
    explanation: '주스가 있어요 says there is juice. 물은 없어요 says there is no water.',
  }),
]
