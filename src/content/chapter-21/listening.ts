import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 21 (Hospital, issue #21). Original scripts using only grammar taught through Chapter 21;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch21')

export const chapter21Listening: ListeningItem[] = [
  l({
    id: 'ch21-l001', conceptId: 'vocabulary.hospital-visit',
    promptEn: 'Listen. What did the woman do at the hospital today?',
    script: [{ speaker: 'man', ko: '오늘 병원에서 주사를 맞았어요?' }, { speaker: 'woman', ko: '아니요, 주사는 안 맞고 엑스레이를 찍었어요.' }],
    scriptEn: 'Man: Did you get an injection at the hospital today? Woman: No, I didn’t get an injection. I had an x-ray.',
    choices: ['주사를 맞았어요.', '엑스레이를 찍었어요.', '수술을 받았어요.', '체온을 쟀어요.'], correctChoiceId: 'b',
    explanation: '엑스레이를 찍었어요: she had an x-ray. 주사는 안 맞고 rules out the injection he asked about.',
  }),
  l({
    id: 'ch21-l002', conceptId: 'vocabulary.body-symptoms',
    promptEn: 'Listen. Where does the man hurt today?',
    script: [{ speaker: 'man', ko: '어제 회사에서 무거운 상자를 많이 옮겼어요. 그래서 오늘 허리가 아파요.' }],
    scriptEn: 'I moved a lot of heavy boxes at work yesterday. So my lower back hurts today.',
    choices: ['어깨', '무릎', '손목', '허리'], correctChoiceId: 'd',
    explanation: '허리가 아파요. 허리 is the waist, and it also covers the lower back.',
  }),
  l({
    id: 'ch21-l003', conceptId: 'grammar.ji-maseyo-prohibition',
    promptEn: 'Listen. What does the woman ask the man not to do?',
    script: [{ speaker: 'woman', ko: '지금 바닥을 닦고 있어요. 잠깐만 방에 들어오지 마세요.' }],
    scriptEn: 'I’m wiping the floor right now. Please don’t come into the room for a moment.',
    choices: ['방에 들어와요.', '바닥을 닦아요.', '문을 닫아요.', '창문을 열어요.'], correctChoiceId: 'a',
    explanation: '들어오지 마세요 means “please don’t come in.” Wiping the floor is what she is doing herself.',
  }),
  l({
    id: 'ch21-l004', conceptId: 'grammar.eu-myeon-condition',
    promptEn: 'Listen. When will the woman call?',
    script: [{ speaker: 'woman', ko: '미안해요. 지금은 좀 바빠요. 회의가 끝나면 전화할게요.' }],
    scriptEn: 'I’m sorry. I’m a little busy now. I’ll call you when the meeting is over.',
    choices: ['지금', '내일 아침', '회의 후', '회의 전'], correctChoiceId: 'c',
    explanation: '회의가 끝나면 sets the condition: once the meeting ends, she will call.',
  }),
  l({
    id: 'ch21-l005', conceptId: 'grammar.eu-myeon-condition',
    promptEn: 'Listen. What will the woman do on Saturday if it is cold?',
    script: [{ speaker: 'man', ko: '토요일에 뭐 할 거예요?' }, { speaker: 'woman', ko: '날씨가 좋으면 자전거를 탈 거예요. 추우면 집에서 영화를 볼 거예요.' }],
    scriptEn: 'Man: What are you going to do on Saturday? Woman: If the weather is nice, I’ll ride my bike. If it’s cold, I’ll watch a movie at home.',
    choices: ['자전거를 타요.', '쇼핑을 해요.', '공원에 가요.', '영화를 봐요.'], correctChoiceId: 'd',
    explanation: 'Listen for 추우면 (if it’s cold): then she will watch a movie. The bike is for nice weather.',
  }),
  l({
    id: 'ch21-l006', conceptId: 'vocabulary.body-symptoms',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '저는 감기에 걸렸어요. 그래서 머리도 아프고 열도 나요.' }],
    scriptEn: 'I caught a cold. So I have a headache and a fever too.',
    choices: ['와, 정말 재미있네요.', '그럼 오늘은 집에서 쉬세요.', '네, 밖에서 같이 운동해요.', '아니요, 감기약이 아니에요.'], correctChoiceId: 'b',
    explanation: '감기에 걸렸어요 means he caught a cold, so telling him to rest at home fits best.',
  }),
  l({
    id: 'ch21-l007', conceptId: 'culture.medical-system',
    promptEn: 'Listen. Which clinic did the woman visit?',
    script: [{ speaker: 'woman', ko: '우리 아이가 어제부터 열이 났어요. 그래서 오늘 아침에 소아청소년과에 갔어요.' }],
    scriptEn: 'My child has had a fever since yesterday. So this morning we went to the pediatric clinic.',
    choices: ['안과', '치과', '소아청소년과', '정형외과'], correctChoiceId: 'c',
    explanation: '소아청소년과 is the clinic for children and teenagers (pediatrics).',
  }),
  l({
    id: 'ch21-l008', conceptId: 'grammar.ji-maseyo-prohibition',
    promptEn: 'Listen to the woman at the library. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '여기는 도서관이에요. 안에서 전화하지 마세요.' }],
    scriptEn: 'This is a library. Please don’t make phone calls inside.',
    choices: ['죄송합니다. 밖에서 전화할게요.', '네, 여기에서 전화할게요.', '아니요, 도서관이 없어요.', '네, 제 전화번호예요.'], correctChoiceId: 'a',
    explanation: '전화하지 마세요 forbids calls inside, so apologize and offer to call outside.',
  }),
]
