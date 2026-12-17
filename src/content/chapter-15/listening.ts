import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 15 (Clothing, issue #21). Original scripts using only grammar taught through Chapter 15;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch15')

export const chapter15Listening: ListeningItem[] = [
  l({
    id: 'ch15-l001', conceptId: 'vocabulary.clothing',
    promptEn: 'Listen. What does the woman wear on her feet?',
    script: [{ speaker: 'woman', ko: '비가 많이 와요. 장화를 신고 나가요.' }],
    scriptEn: 'It’s raining hard. I’m putting on rain boots and going out.',
    choices: ['장화', '운동화', '구두', '슬리퍼'], correctChoiceId: 'a',
    explanation: '장화 are rain boots, the right shoes for heavy rain.',
  }),
  l({
    id: 'ch15-l002', conceptId: 'vocabulary.wearing-verbs',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'man', ko: '날씨가 너무 더워요. 잠바를 벗어야 돼요.' }],
    scriptEn: 'It’s so hot. I have to take off my jacket.',
    choices: ['잠바를 입어요.', '잠바를 벗어요.', '잠바를 사요.', '잠바를 빨아요.'], correctChoiceId: 'b',
    explanation: '벗다 means to take off. It is hot, so the jacket comes off.',
  }),
  l({
    id: 'ch15-l003', conceptId: 'grammar.go-itda-state',
    promptEn: 'Listen. How can you find the team leader?',
    script: [{ speaker: 'man', ko: '반장님이 누구예요?' }, { speaker: 'woman', ko: '저기 안경을 쓰고 있는 사람이에요.' }],
    scriptEn: 'Man: Which one is the team leader? Woman: The person over there wearing glasses.',
    choices: ['모자를 쓰고 있어요.', '운동화를 신고 있어요.', '안경을 쓰고 있어요.', '가방을 들고 있어요.'], correctChoiceId: 'c',
    explanation: '-고 있다 here describes what someone has on: 안경을 쓰고 있다, to be wearing glasses.',
  }),
  l({
    id: 'ch15-l004', conceptId: 'vocabulary.colors',
    promptEn: 'Listen. What color is the dress?',
    script: [{ speaker: 'woman', ko: '어제 하늘색 원피스를 샀어요.' }],
    scriptEn: 'Yesterday I bought a sky-blue dress.',
    choices: ['파란색', '보라색', '회색', '하늘색'], correctChoiceId: 'd',
    explanation: '하늘색 is sky blue, lighter than 파란색 (blue).',
  }),
  l({
    id: 'ch15-l005', conceptId: 'grammar.eun-adjective',
    promptEn: 'Listen. What kind of bag does the man want?',
    script: [{ speaker: 'man', ko: '이 가방은 너무 작아요. 큰 가방이 있어요?' }],
    scriptEn: 'This bag is too small. Do you have a big bag?',
    choices: ['작은 가방', '큰 가방', '까만 가방', '싼 가방'], correctChoiceId: 'b',
    explanation: '큰 가방: the adjective 크다 takes -(으)ㄴ to describe the bag.',
  }),
  l({
    id: 'ch15-l006', conceptId: 'grammar.go-itda-state',
    promptEn: 'Listen. What is the woman’s friend wearing?',
    script: [{ speaker: 'woman', ko: '제 친구는 하얀색 티셔츠하고 청바지를 입고 있어요.' }],
    scriptEn: 'My friend is wearing a white T-shirt and jeans.',
    choices: ['하얀색 티셔츠와 청바지', '까만색 티셔츠와 청바지', '하얀색 티셔츠와 치마', '하얀색 원피스'], correctChoiceId: 'a',
    explanation: '하얀색 티셔츠하고 청바지: a white T-shirt and jeans.',
  }),
  l({
    id: 'ch15-l007', conceptId: 'culture.hanbok',
    promptEn: 'Listen. When do many Koreans wear hanbok?',
    script: [{ speaker: 'man', ko: '설날과 추석에 한복을 입어요. 결혼식에서도 입어요.' }],
    scriptEn: 'People wear hanbok at Seollal and Chuseok. They wear it at weddings too.',
    choices: ['Every day at work', 'Only at school', 'When it rains', 'On holidays such as Seollal and Chuseok'], correctChoiceId: 'd',
    explanation: 'Hanbok is worn mostly on special days: Seollal (Lunar New Year), Chuseok and family events like weddings.',
  }),
  l({
    id: 'ch15-l008', conceptId: 'grammar.eun-adjective',
    promptEn: 'Listen. Which room does the man like?',
    script: [{ speaker: 'woman', ko: '어떤 방이 좋아요?' }, { speaker: 'man', ko: '저는 밝은 방이 좋아요.' }],
    scriptEn: 'Woman: What kind of room do you like? Man: I like a bright room.',
    choices: ['어두운 방', '작은 방', '밝은 방', '큰 방'], correctChoiceId: 'c',
    explanation: '밝은 방 is a bright room. 어두운 방, the dark room, is the opposite.',
  }),
]
