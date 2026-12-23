import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 26 (Korean housing and food culture, issue #21). Original scripts using only grammar taught
 * through Chapter 26; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch26')

export const chapter26Listening: ListeningItem[] = [
  l({
    id: 'ch26-l001', conceptId: 'vocabulary.hanok-and-apartment',
    promptEn: 'Listen. Where is the bicycle now?',
    script: [{ speaker: 'woman', ko: '자전거가 대문 앞에 없네요.' }, { speaker: 'man', ko: '비가 와서 베란다로 옮겼어요.' }],
    scriptEn: 'Woman: The bicycle isn’t in front of the main gate. Man: It was raining, so I moved it to the veranda.',
    choices: ['대문 앞', '베란다', '마당', '현관'], correctChoiceId: 'b',
    explanation: '베란다로 옮겼어요: he moved it to the veranda. It is no longer in front of the main gate (대문).',
  }),
  l({
    id: 'ch26-l002', conceptId: 'grammar.a-eo-do-doeda',
    promptEn: 'Listen. What does the woman want to do?',
    script: [{ speaker: 'woman', ko: '회의가 끝났는데 집에 가도 돼요?' }, { speaker: 'man', ko: '네, 오늘은 일찍 가세요.' }],
    scriptEn: 'Woman: The meeting is over. May I go home? Man: Yes, go home early today.',
    choices: ['회의를 해요.', '전화를 해요.', '회사에 와요.', '집에 가요.'], correctChoiceId: 'd',
    explanation: '집에 가도 돼요? asks for permission to go home. The meeting (회의) is already over.',
  }),
  l({
    id: 'ch26-l003', conceptId: 'vocabulary.food-traditions',
    promptEn: 'Listen. What does the restaurant not have today?',
    script: [{ speaker: 'man', ko: '반찬은 뭐가 있어요?' }, { speaker: 'woman', ko: '깍두기하고 김이 있어요. 오늘 생선구이는 없어요.' }],
    scriptEn: 'Man: What side dishes do you have? Woman: We have cubed radish kimchi and seaweed. We don’t have grilled fish today.',
    choices: ['생선구이', '깍두기', '김', '깍두기하고 김'], correctChoiceId: 'a',
    explanation: '오늘 생선구이는 없어요: there is no grilled fish today.',
  }),
  l({
    id: 'ch26-l004', conceptId: 'grammar.neunde-contrast',
    promptEn: 'Listen. What is the living room like?',
    script: [{ speaker: 'woman', ko: '집이 조용해요?' }, { speaker: 'man', ko: '방은 조용한데 거실은 좀 시끄러워요. 거실 앞에 큰길이 있어요.' }],
    scriptEn: 'Woman: Is your place quiet? Man: The bedroom is quiet, but the living room is a bit noisy. There is a main road in front of it.',
    choices: ['조용해요.', '추워요.', '시끄러워요.', '어두워요.'], correctChoiceId: 'c',
    explanation: '방은 조용한데 거실은 시끄러워요 contrasts the two: only the bedroom is quiet.',
  }),
  l({
    id: 'ch26-l005', conceptId: 'grammar.a-eo-do-doeda',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '이 우산 좀 빌려도 돼요?' }],
    scriptEn: 'May I borrow this umbrella?',
    choices: ['네, 쓰세요.', '네, 비가 안 와요.', '어제 우산을 샀어요.', '우산이 파란색이에요.'], correctChoiceId: 'a',
    explanation: 'The woman asks permission, so allow it: 네, 쓰세요 (Yes, go ahead and use it).',
  }),
  l({
    id: 'ch26-l006', conceptId: 'grammar.neunde-contrast',
    promptEn: 'Listen. Where does the woman’s older brother live?',
    script: [{ speaker: 'man', ko: '오빠도 서울에 살아요?' }, { speaker: 'woman', ko: '아니요, 저는 서울에 사는데 오빠는 부산에 살아요.' }],
    scriptEn: 'Man: Does your older brother live in Seoul too? Woman: No, I live in Seoul, but my older brother lives in Busan.',
    choices: ['서울', '부산', '대전', '인천'], correctChoiceId: 'b',
    explanation: '저는 서울에 사는데 오빠는 부산에 살아요: she lives in Seoul, and he lives in Busan.',
  }),
  l({
    id: 'ch26-l007', conceptId: 'vocabulary.food-traditions',
    promptEn: 'Listen. What day is it today?',
    script: [{ speaker: 'man', ko: '와, 팥죽이네요!' }, { speaker: 'woman', ko: '네, 오늘이 동지예요. 그래서 팥죽을 만들었어요.' }],
    scriptEn: 'Man: Wow, red bean porridge! Woman: Yes, today is the winter solstice, so I made red bean porridge.',
    choices: ['생일', '복날', '정월대보름', '동지'], correctChoiceId: 'd',
    explanation: '오늘이 동지예요: it is the winter solstice, when people eat 팥죽.',
  }),
  l({
    id: 'ch26-l008', conceptId: 'culture.dining-etiquette',
    promptEn: 'Listen. When will they eat?',
    script: [{ speaker: 'man', ko: '배가 고픈데 먼저 먹어도 돼요?' }, { speaker: 'woman', ko: '조금만 기다리세요. 할아버지가 오신 후에 같이 먹어요.' }],
    scriptEn: 'Man: I’m hungry. May I eat first? Woman: Wait just a little. Let’s eat together after Grandfather comes.',
    choices: ['지금 바로', '할아버지가 가신 후에', '할아버지가 오신 후에', '내일 아침에'], correctChoiceId: 'c',
    explanation: '할아버지가 오신 후에 같이 먹어요. At a Korean table, people wait for the oldest person.',
  }),
]
