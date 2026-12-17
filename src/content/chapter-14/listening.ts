import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 14 (Getting Directions, issue #21). Original scripts using only grammar taught through Chapter 14;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch14')

export const chapter14Listening: ListeningItem[] = [
  l({
    id: 'ch14-l001', conceptId: 'vocabulary.location-directions',
    promptEn: 'Listen. Where is the post office?',
    script: [{ speaker: 'woman', ko: '우체국은 은행 건너편에 있어요.' }],
    scriptEn: 'The post office is across from the bank.',
    choices: ['은행 건너편', '은행 옆', '은행 뒤', '은행 안'], correctChoiceId: 'a',
    explanation: '건너편 means across (the street) from.',
  }),
  l({
    id: 'ch14-l002', conceptId: 'grammar.euro-direction',
    promptEn: 'Listen. Which way should you go at the intersection?',
    script: [{ speaker: 'man', ko: '사거리에서 왼쪽으로 가세요. 그럼 마트가 보여요.' }],
    scriptEn: 'Turn left at the intersection. Then you’ll see the mart.',
    choices: ['오른쪽으로', '왼쪽으로', '뒤로', '위로'], correctChoiceId: 'b',
    explanation: '(으)로 after a direction says which way to go: 왼쪽으로, to the left.',
  }),
  l({
    id: 'ch14-l003', conceptId: 'vocabulary.movement-verbs',
    promptEn: 'Listen. Where does the man go?',
    script: [{ speaker: 'man', ko: '옥상에 올라가서 빨래를 널어요.' }],
    scriptEn: 'I go up to the rooftop and hang the laundry.',
    choices: ['지하', '1층', '옥상', '마트'], correctChoiceId: 'c',
    explanation: '옥상 is the rooftop, and 올라가다 is to go up.',
  }),
  l({
    id: 'ch14-l004', conceptId: 'vocabulary.streets',
    promptEn: 'Listen. How should you cross the road?',
    script: [{ speaker: 'woman', ko: '여기는 차가 많아요. 육교로 건너가세요.' }],
    scriptEn: 'There are a lot of cars here. Cross on the overpass.',
    choices: ['횡단보도로', '지하로', '택시로', '육교로'], correctChoiceId: 'd',
    explanation: '육교 is the overpass, a bridge for people over the road.',
  }),
  l({
    id: 'ch14-l005', conceptId: 'grammar.eu-seyo-imperative',
    promptEn: 'Listen. What does the man ask you to do?',
    script: [{ speaker: 'man', ko: '들어오세요. 여기에 앉으세요.' }],
    scriptEn: 'Come in. Please sit here.',
    choices: ['밖으로 나가요.', '의자에 앉아요.', '밖에서 기다려요.', '위로 올라가요.'], correctChoiceId: 'b',
    explanation: '앉으세요 is a polite request: please sit.',
  }),
  l({
    id: 'ch14-l006', conceptId: 'vocabulary.location-directions',
    promptEn: 'Listen. Where is the phone?',
    script: [{ speaker: 'man', ko: '제 휴대폰 봤어요?' }, { speaker: 'woman', ko: '책상 위에 없어요? 아, 의자 밑에 있어요.' }],
    scriptEn: 'Man: Have you seen my phone? Woman: Isn’t it on the desk? Oh, it’s under the chair.',
    choices: ['의자 밑', '책상 위', '가방 안', '침대 옆'], correctChoiceId: 'a',
    explanation: 'She checks the desk first, then finds it 의자 밑 (under the chair).',
  }),
  l({
    id: 'ch14-l007', conceptId: 'grammar.eu-seyo-imperative',
    promptEn: 'Listen. What is the listener told to do?',
    script: [{ speaker: 'woman', ko: '약은 밥을 먹고 드세요. 그리고 물을 많이 마시세요.' }],
    scriptEn: 'Take the medicine after you eat. And drink plenty of water.',
    choices: ['커피를 많이 마셔요.', '밥을 안 먹어요.', '운동을 많이 해요.', '물을 많이 마셔요.'], correctChoiceId: 'd',
    explanation: '마시세요 asks the listener to drink plenty of water. 드세요 is the polite request form of 먹다.',
  }),
  l({
    id: 'ch14-l008', conceptId: 'culture.road-name-address',
    promptEn: 'Listen. What does a Korean road-name address include?',
    script: [{ speaker: 'man', ko: '한국 주소에는 길 이름과 건물 번호가 있어요.' }],
    scriptEn: 'A Korean address has a road name and a building number.',
    choices: ['Only the neighbourhood name', 'The owner’s name', 'A road name and a building number', 'A post-office box number only'], correctChoiceId: 'c',
    explanation: 'Since 2014, Korean addresses use the road name and the building’s number on that road.',
  }),
]
