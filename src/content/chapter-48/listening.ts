import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 48 (ship hull construction, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch48')

export const chapter48Listening: ListeningItem[] = [
  l({
    id: 'ch48-l001', conceptId: 'grammar.a-eojida',
    promptEn: 'Listen. How has the neighborhood changed?',
    script: [{ speaker: 'man', ko: '이 동네 오랜만에 왔는데 많이 달라졌네요.' }, { speaker: 'woman', ko: '네, 가게가 많이 생겨서 아주 편리해졌어요.' }],
    scriptEn: 'Man: I haven’t been in this neighborhood for a while. It has changed a lot. Woman: Yes, there are many new shops, so it’s become very convenient.',
    choices: ['편리해졌어요.', '조용해졌어요.', '더러워졌어요.', '위험해졌어요.'], correctChoiceId: 'a',
    explanation: '아주 편리해졌어요: it has become convenient.',
  }),
  l({
    id: 'ch48-l002', conceptId: 'grammar.deokbune',
    promptEn: 'Listen. Why did the woman find the place easily?',
    script: [{ speaker: 'man', ko: '길을 찾기 어렵지 않았어요?' }, { speaker: 'woman', ko: '아니요, 지도를 보내 주신 덕분에 쉽게 왔어요.' }],
    scriptEn: 'Man: Wasn’t it hard to find the way? Woman: No, I got here easily thanks to the map you sent me.',
    choices: ['전에 와 봐서', '택시를 타서', '지도를 받아서', '친구가 데려다 줘서'], correctChoiceId: 'c',
    explanation: '지도를 보내 주신 덕분에: thanks to the map.',
  }),
  l({
    id: 'ch48-l003', conceptId: 'vocabulary.ship-painting',
    promptEn: 'Listen. What does the man have to do first?',
    script: [{ speaker: 'man', ko: '지금 페인트를 칠할까요?' }, { speaker: 'woman', ko: '아직 녹이 있네요. 녹부터 제거하세요.' }],
    scriptEn: 'Man: Shall I paint now? Woman: There’s still some rust. Remove the rust first.',
    choices: ['페인트를 칠해요.', '물을 뿌려요.', '페인트를 사요.', '녹을 없애요.'], correctChoiceId: 'd',
    explanation: '녹부터 제거하세요: remove the rust first.',
  }),
  l({
    id: 'ch48-l004', conceptId: 'vocabulary.scaffolding',
    promptEn: 'Listen. How often is the machine checked?',
    script: [{ speaker: 'woman', ko: '이 기계는 고장이 안 나네요.' }, { speaker: 'man', ko: '네, 정기적으로 점검하거든요. 한 달에 두 번 해요.' }],
    scriptEn: 'Woman: This machine never breaks down. Man: That’s right, because we check it regularly. We do it twice a month.',
    choices: ['일주일에 두 번', '한 달에 두 번', '한 달에 한 번', '일 년에 두 번'], correctChoiceId: 'b',
    explanation: '한 달에 두 번 해요: twice a month.',
  }),
  l({
    id: 'ch48-l005', conceptId: 'grammar.deokbune',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '생일 축하해요! 이거 선물이에요.' }],
    scriptEn: 'Happy birthday! This is a present for you.',
    choices: ['네, 생일 때문에 싫어요.', '아니요, 선물이 없어요.', '고마워요. 덕분에 기분이 좋아졌어요.', '네, 어제가 생일이었을걸요.'], correctChoiceId: 'c',
    explanation: 'The reply says thank you and uses 덕분에 for a good feeling.',
  }),
  l({
    id: 'ch48-l006', conceptId: 'grammar.a-eojida',
    promptEn: 'Listen. What does the woman worry about?',
    script: [{ speaker: 'woman', ko: '요즘 눈이 나빠진 것 같아요. 글씨가 잘 안 보여요.' }, { speaker: 'man', ko: '그럼 안과에 가 보세요.' }],
    scriptEn: 'Woman: I think my eyesight has gotten worse lately. I can’t see letters well. Man: Then go see an eye doctor.',
    choices: ['눈이 나빠졌어요.', '글씨를 잘 못 써요.', '병원이 멀어요.', '안경을 잃어버렸어요.'], correctChoiceId: 'a',
    explanation: '눈이 나빠진 것 같아요: her eyesight has gotten worse.',
  }),
  l({
    id: 'ch48-l007', conceptId: 'vocabulary.ship-painting',
    promptEn: 'Listen. Which part of the ship are they painting today?',
    script: [{ speaker: 'man', ko: '오늘은 갑판을 칠해요?' }, { speaker: 'woman', ko: '아니요, 갑판은 어제 끝났어요. 오늘은 조타실이에요.' }],
    scriptEn: 'Man: Are we painting the deck today? Woman: No, we finished the deck yesterday. Today it’s the wheelhouse.',
    choices: ['갑판', '선원실', '프로펠러', '조타실'], correctChoiceId: 'd',
    explanation: '오늘은 조타실이에요: the wheelhouse.',
  }),
  l({
    id: 'ch48-l008', conceptId: 'culture.shipbuilding',
    promptEn: 'Listen. What job does the man do?',
    script: [{ speaker: 'woman', ko: '조선소에서 무슨 일을 하세요?' }, { speaker: 'man', ko: '배에 페인트를 칠해요. 전에는 용접을 했어요.' }],
    scriptEn: 'Woman: What do you do at the shipyard? Man: I paint ships. I used to be a welder.',
    choices: ['배를 운전해요.', '배를 도장해요.', '용접을 해요.', '배를 팔아요.'], correctChoiceId: 'b',
    explanation: '배에 페인트를 칠해요: he paints ships. Welding was his job before.',
  }),
]
