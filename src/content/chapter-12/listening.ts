import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 12 (Public Transportation, issue #21). Original scripts using only grammar taught through Chapter 12;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch12')

export const chapter12Listening: ListeningItem[] = [
  l({
    id: 'ch12-l001', conceptId: 'vocabulary.transportation',
    promptEn: 'Listen. How does the woman get to work?',
    script: [{ speaker: 'woman', ko: '저는 매일 아침 자전거를 타고 회사에 가요.' }],
    scriptEn: 'Every morning I ride my bicycle to work.',
    choices: ['자전거', '지하철', '택시', '버스'], correctChoiceId: 'a',
    explanation: '자전거를 타고 가요 means she goes by bicycle.',
  }),
  l({
    id: 'ch12-l002', conceptId: 'vocabulary.stations',
    promptEn: 'Listen. Where will the man go tomorrow morning?',
    script: [{ speaker: 'man', ko: '비행기 표를 샀어요. 내일 아침에 공항에 가야 돼요.' }],
    scriptEn: 'I bought a plane ticket. I have to go to the airport tomorrow morning.',
    choices: ['기차역', '공항', '버스 터미널', '지하철역'], correctChoiceId: 'b',
    explanation: 'He has a plane ticket, so he goes to the 공항 (airport).',
  }),
  l({
    id: 'ch12-l003', conceptId: 'grammar.euro-means',
    promptEn: 'Listen. How will the woman go to her hometown?',
    script: [{ speaker: 'man', ko: '고향에 어떻게 가요?' }, { speaker: 'woman', ko: '배로 가요. 비행기는 너무 비싸요.' }],
    scriptEn: 'Man: How are you getting to your hometown? Woman: By ship. Flying is too expensive.',
    choices: ['비행기로', '기차로', '배로', '버스로'], correctChoiceId: 'c',
    explanation: '배로 가요: (으)로 after a vehicle says how you travel. She rules out the plane because it is expensive.',
  }),
  l({
    id: 'ch12-l004', conceptId: 'vocabulary.travel-time',
    promptEn: 'Listen. How long does it take the woman to get to work?',
    script: [{ speaker: 'woman', ko: '집에서 회사까지 버스로 사십 분쯤 걸려요.' }],
    scriptEn: 'It takes about forty minutes by bus from home to work.',
    choices: ['4분쯤', '14분쯤', '30분쯤', '40분쯤'], correctChoiceId: 'd',
    explanation: '사십 분 is forty minutes, and 쯤 means “about”.',
  }),
  l({
    id: 'ch12-l005', conceptId: 'grammar.eseo-kkaji',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'man', ko: '어디에서 어디까지 가요?' }],
    scriptEn: 'From where to where are you going?',
    choices: ['기차로 가요.', '서울역에서 부산까지 가요.', '두 시간쯤 걸려요.', '네, 가요.'], correctChoiceId: 'b',
    explanation: 'The question asks for a start and an end point, so the reply needs 에서 … 까지.',
  }),
  l({
    id: 'ch12-l006', conceptId: 'vocabulary.getting-around',
    promptEn: 'Listen. What does the woman have to do at City Hall station?',
    script: [{ speaker: 'woman', ko: '시청역에서 지하철을 갈아타야 돼요.' }],
    scriptEn: 'I have to change trains at City Hall station.',
    choices: ['지하철을 갈아타요.', '지하철에서 내려요.', '표를 사요.', '걸어가요.'], correctChoiceId: 'a',
    explanation: '갈아타다 means to transfer: she changes to another subway line there.',
  }),
  l({
    id: 'ch12-l007', conceptId: 'grammar.a-eoseo-reason',
    promptEn: 'Listen. Why did the woman take a taxi?',
    script: [{ speaker: 'man', ko: '왜 택시를 탔어요?' }, { speaker: 'woman', ko: '가방이 너무 무거워서 택시를 탔어요.' }],
    scriptEn: 'Man: Why did you take a taxi? Woman: My bag was too heavy, so I took a taxi.',
    choices: ['늦어서', '버스가 없어서', '비가 와서', '가방이 무거워서'], correctChoiceId: 'd',
    explanation: '-아서/어서 gives the reason: 무거워서, because the bag was heavy.',
  }),
  l({
    id: 'ch12-l008', conceptId: 'culture.public-transport',
    promptEn: 'Listen. When do you tap your transit card on a Korean bus?',
    script: [{ speaker: 'man', ko: '버스를 타요. 그리고 교통카드를 찍어요. 버스에서 내려요. 그때도 카드를 찍어야 돼요.' }],
    scriptEn: 'You get on the bus and tap your transit card. You get off the bus. You have to tap the card then too.',
    choices: ['Only when getting on', 'Only when getting off', 'When getting on and again when getting off', 'Never: you pay in cash'], correctChoiceId: 'c',
    explanation: 'In Korea you tap on and off. Tapping off lets the system give you a transfer discount on the next bus or subway.',
  }),
]
