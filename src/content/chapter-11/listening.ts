import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 11 (Household Chores, issue #21). Original scripts using only grammar taught through Chapter 11;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch11')

export const chapter11Listening: ListeningItem[] = [
  l({
    id: 'ch11-l001', conceptId: 'vocabulary.waste-disposal',
    promptEn: 'Listen. Where does leftover food go?',
    script: [{ speaker: 'woman', ko: '먹고 남은 음식은 음식물 쓰레기통에 버려요. 휴지는 일반 쓰레기예요.' }],
    scriptEn: 'Leftover food goes in the food waste bin. Tissues are general waste.',
    choices: ['음식물 쓰레기통', '재활용품 수거함', '일반 쓰레기봉투', '헌 옷 수거함'], correctChoiceId: 'a',
    explanation: 'Leftover food goes in the 음식물 쓰레기통 (food waste bin). Tissues go with general waste, not food waste.',
  }),
  l({
    id: 'ch11-l002', conceptId: 'vocabulary.laundry',
    promptEn: 'Listen. What does the woman need to do now?',
    script: [{ speaker: 'woman', ko: '아침에 빨래를 널었어요. 그런데 지금 비가 와요. 빨리 빨래를 걷어야 돼요.' }],
    scriptEn: 'I hung the laundry out this morning. But now it’s raining. I have to take the laundry down quickly.',
    choices: ['빨래를 널어요.', '빨래를 걷어요.', '세탁기를 돌려요.', '옷을 다려요.'], correctChoiceId: 'b',
    explanation: 'It started raining, so the laundry she hung out (널었어요) has to come in: 빨래를 걷다, to take down the laundry.',
  }),
  l({
    id: 'ch11-l003', conceptId: 'grammar.a-eo-ya-doeda',
    promptEn: 'Listen. Why does the woman say no?',
    script: [{ speaker: 'man', ko: '오늘 저녁에 시간 있어요?' }, { speaker: 'woman', ko: '아니요, 오늘은 일찍 자야 돼요. 내일 아침 일찍 출근해야 돼요.' }],
    scriptEn: 'Man: Are you free this evening? Woman: No, I have to go to bed early tonight. I have to go to work early tomorrow morning.',
    choices: ['오늘 청소해요.', '친구를 만나요.', '내일 일찍 출근해요.', '저녁을 만들어요.'], correctChoiceId: 'c',
    explanation: '-아야/어야 돼요 says what she must do: sleep early, because she has to go to work early tomorrow.',
  }),
  l({
    id: 'ch11-l004', conceptId: 'vocabulary.cleaning',
    promptEn: 'Listen. What will the man clean besides the desk?',
    script: [{ speaker: 'man', ko: '책상 위에 먼지가 많아요. 먼지를 털고 창문도 닦아요.' }],
    scriptEn: 'There’s a lot of dust on the desk. I dust it off and wipe the window too.',
    choices: ['바닥', '냄비', '옷', '창문'], correctChoiceId: 'd',
    explanation: 'He dusts the desk and wipes the window (창문도 닦아요). 도 adds the window to the job.',
  }),
  l({
    id: 'ch11-l005', conceptId: 'vocabulary.cooking',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'man', ko: '밥솥이 어디에 있어요?' }],
    scriptEn: 'Where is the rice cooker?',
    choices: ['밥을 했어요.', '부엌에 있어요.', '네, 밥솥이에요.', '설거지를 할게요.'], correctChoiceId: 'b',
    explanation: 'He asks where (어디에) the rice cooker is, so the reply names a place: 부엌에 있어요.',
  }),
  l({
    id: 'ch11-l006', conceptId: 'grammar.eul-geyo',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '설거지가 많네요.' }, { speaker: 'man', ko: '괜찮아요. 제가 할게요.' }],
    scriptEn: 'Woman: There are a lot of dishes. Man: It’s fine. I’ll do them.',
    choices: ['설거지를 해요.', '음식을 만들어요.', '쓰레기를 버려요.', '빨래를 개요.'], correctChoiceId: 'a',
    explanation: '제가 할게요 is a promise to the listener: the man offers to do the dishes she just mentioned.',
  }),
  l({
    id: 'ch11-l007', conceptId: 'grammar.s-irregular',
    promptEn: 'Listen. How is the woman now?',
    script: [{ speaker: 'man', ko: '감기는 다 나았어요?' }, { speaker: 'woman', ko: '네, 이제 다 나았어요.' }],
    scriptEn: 'Man: Is your cold all better? Woman: Yes, I’m completely better now.',
    choices: ['아직 아파요.', '병원에 가요.', '약을 먹어요.', '이제 괜찮아요.'], correctChoiceId: 'd',
    explanation: '나았어요 is 낫다 (to get better) in the past. ㅅ drops before a vowel: 낫 + 았어요 becomes 나았어요.',
  }),
  l({
    id: 'ch11-l008', conceptId: 'culture.waste-separation',
    promptEn: 'Listen. Where do people buy bags for general waste?',
    script: [{ speaker: 'man', ko: '일반 쓰레기는 쓰레기봉투에 넣어요. 이 봉투는 편의점에서 사요.' }],
    scriptEn: 'General waste goes in a trash bag. You buy these bags at a convenience store.',
    choices: ['은행', '우체국', '편의점', '병원'], correctChoiceId: 'c',
    explanation: 'In Korea, official bags for general waste are sold at convenience stores and marts. Their price pays for collection.',
  }),
]
