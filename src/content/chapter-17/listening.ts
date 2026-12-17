import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 17 (Vacation, issue #21). Original scripts using only grammar taught through Chapter 17;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch17')

export const chapter17Listening: ListeningItem[] = [
  l({
    id: 'ch17-l001', conceptId: 'vocabulary.travel-planning',
    promptEn: 'Listen. What does the woman still have to do?',
    script: [{ speaker: 'woman', ko: '기차표를 샀어요. 이제 숙소를 예약해야 돼요.' }],
    scriptEn: 'I bought the train tickets. Now I have to book somewhere to stay.',
    choices: ['숙소를 예약해요.', '표를 사요.', '짐을 풀어요.', '출발해요.'], correctChoiceId: 'a',
    explanation: 'The tickets are done. Booking the accommodation (숙소를 예약하다) is still to do.',
  }),
  l({
    id: 'ch17-l002', conceptId: 'vocabulary.lodging',
    promptEn: 'Listen. Where will the man stay?',
    script: [{ speaker: 'man', ko: '이번 여행에서는 바다 앞 펜션에서 묵을 거예요.' }],
    scriptEn: 'On this trip I’m going to stay at a cottage in front of the sea.',
    choices: ['호텔', '펜션', '민박', '콘도'], correctChoiceId: 'b',
    explanation: '펜션 is a holiday cottage. 묵다 means to stay.',
  }),
  l({
    id: 'ch17-l003', conceptId: 'grammar.eul-ttae',
    promptEn: 'Listen. What does the woman do when she is bored?',
    script: [{ speaker: 'man', ko: '심심할 때 뭐 해요?' }, { speaker: 'woman', ko: '저는 심심할 때 등산을 해요.' }],
    scriptEn: 'Man: What do you do when you’re bored? Woman: When I’m bored, I go hiking.',
    choices: ['낚시해요.', '수영해요.', '등산해요.', '잠을 자요.'], correctChoiceId: 'c',
    explanation: '-(으)ㄹ 때 means “when”: 심심할 때, when she’s bored, she hikes.',
  }),
  l({
    id: 'ch17-l004', conceptId: 'vocabulary.travel-destinations',
    promptEn: 'Listen. Where does the woman want to go?',
    script: [{ speaker: 'woman', ko: '따뜻한 물에서 쉬고 싶어요. 온천에 가고 싶어요.' }],
    scriptEn: 'I want to relax in warm water. I want to go to a hot spring.',
    choices: ['놀이공원', '민속촌', '섬', '온천'], correctChoiceId: 'd',
    explanation: '온천 is a hot spring: relaxing in warm water.',
  }),
  l({
    id: 'ch17-l005', conceptId: 'grammar.euryeogo-hada',
    promptEn: 'Listen. What does the man want to do in Busan?',
    script: [{ speaker: 'man', ko: '다음 달에 부산에 가려고 해요. 바다를 보려고 해요.' }],
    scriptEn: 'I’m planning to go to Busan next month. I want to see the sea.',
    choices: ['친구를 만나요.', '바다를 봐요.', '일해요.', '기차를 타요.'], correctChoiceId: 'b',
    explanation: '-(으)려고 하다 says what you intend: he plans to go to Busan to see the sea.',
  }),
  l({
    id: 'ch17-l006', conceptId: 'grammar.euryeogo-hada',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '휴가 때 어디에 가려고 해요?' }],
    scriptEn: 'Where are you planning to go on your vacation?',
    choices: ['제주도에 가려고 해요.', '휴가가 길어요.', '네, 가려고 해요.', '기차로 가요.'], correctChoiceId: 'a',
    explanation: '어디에 asks where, so the reply names a place with -(으)려고 해요.',
  }),
  l({
    id: 'ch17-l007', conceptId: 'culture.cultural-heritage',
    promptEn: 'Listen. What is true about visiting Gyeongbokgung?',
    script: [{ speaker: 'man', ko: '경복궁은 서울에 있어요. 아주 옛날 궁궐이에요. 한복을 입고 가요. 그럼 돈을 안 내요.' }],
    scriptEn: 'Gyeongbokgung is in Seoul. It is a very old palace. Go wearing hanbok, and you don’t pay.',
    choices: ['It is in Busan', 'It is a new building', 'You must wear hanbok to enter', 'Visitors in hanbok get in free'], correctChoiceId: 'd',
    explanation: 'Gyeongbokgung is a Joseon palace in Seoul. Visitors wearing hanbok enter free; others buy a ticket.',
  }),
  l({
    id: 'ch17-l008', conceptId: 'grammar.eul-ttae',
    promptEn: 'Listen. Where did the woman live as a child?',
    script: [{ speaker: 'woman', ko: '어렸을 때 바다 근처에서 살았어요. 그래서 수영을 잘해요.' }],
    scriptEn: 'When I was little, I lived near the sea. So I’m good at swimming.',
    choices: ['산 근처', '강 근처', '바다 근처', '호수 근처'], correctChoiceId: 'c',
    explanation: '어렸을 때 means when she was young. She lived near the sea, which is why she swims well.',
  }),
]
