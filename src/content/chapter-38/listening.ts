import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 38 (machine assembly, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch38')

export const chapter38Listening: ListeningItem[] = [
  l({
    id: 'ch38-l001', conceptId: 'grammar.neun-jungida',
    promptEn: 'Listen. What is the woman doing now?',
    script: [{ speaker: 'man', ko: '지금 뭐 해요?' }, { speaker: 'woman', ko: '상자에 라벨을 붙이는 중이에요. 금방 끝나요.' }],
    scriptEn: 'Man: What are you doing now? Woman: I’m in the middle of attaching labels to the boxes. I’ll be done soon.',
    choices: ['상자를 나르고 있어요.', '라벨을 붙이고 있어요.', '상자를 열고 있어요.', '라벨을 만들고 있어요.'], correctChoiceId: 'b',
    explanation: '라벨을 붙이는 중이에요: she is attaching labels.',
  }),
  l({
    id: 'ch38-l002', conceptId: 'vocabulary.assembly-tools',
    promptEn: 'Listen. Which tool does the man need?',
    script: [{ speaker: 'man', ko: '이 볼트가 안 풀려요. 스패너 좀 주세요.' }, { speaker: 'woman', ko: '네, 여기 있어요. 천천히 하세요.' }],
    scriptEn: 'Man: This bolt won’t loosen. Please give me the wrench. Woman: Sure, here it is. Take your time.',
    choices: ['니퍼', '드라이버', '펜치', '스패너'], correctChoiceId: 'd',
    explanation: '스패너 좀 주세요: he asks for a wrench.',
  }),
  l({
    id: 'ch38-l003', conceptId: 'grammar.eumyeonseo',
    promptEn: 'Listen. How does the woman study Korean?',
    script: [{ speaker: 'man', ko: '한국어를 어떻게 공부해요?' }, { speaker: 'woman', ko: '저는 드라마를 보면서 새 단어를 써요.' }],
    scriptEn: 'Man: How do you study Korean? Woman: I write down new words while watching dramas.',
    choices: ['노래를 부르면서', '책을 읽으면서', '드라마를 보면서', '친구와 이야기하면서'], correctChoiceId: 'c',
    explanation: '드라마를 보면서 새 단어를 써요: she writes down words while watching dramas.',
  }),
  l({
    id: 'ch38-l004', conceptId: 'vocabulary.assembly-disassembly',
    promptEn: 'Listen. Why does the machine need a new part?',
    script: [{ speaker: 'woman', ko: '기어를 왜 교체해야 돼요?' }, { speaker: 'man', ko: '너무 오래 써서 많이 마모됐어요.' }],
    scriptEn: 'Woman: Why does the gear have to be replaced? Man: It has been used for too long, so it’s badly worn.',
    choices: ['오래 써서', '크기가 달라서', '너무 무거워서', '값이 싸서'], correctChoiceId: 'a',
    explanation: '너무 오래 써서 많이 마모됐어요: it is worn from long use.',
  }),
  l({
    id: 'ch38-l005', conceptId: 'grammar.neun-jungida',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '지금 들어가도 돼요?' }],
    scriptEn: 'Is it okay to go in now?',
    choices: ['네, 어제 들어갔어요.', '아니요, 문이 커요.', '네, 회의가 끝나지 않았어요.', '아니요, 지금 회의 중이에요.'], correctChoiceId: 'd',
    explanation: '회의 중이에요 explains why he can’t go in: a meeting is in progress.',
  }),
  l({
    id: 'ch38-l006', conceptId: 'vocabulary.assembly-tools',
    promptEn: 'Listen. What will the man do first?',
    script: [{ speaker: 'woman', ko: '조립을 시작할까요?' }, { speaker: 'man', ko: '먼저 부품이 다 있는지 확인할게요. 그다음에 시작합시다.' }],
    scriptEn: 'Woman: Shall we start assembling? Man: I’ll check first that we have all the parts. Then let’s start.',
    choices: ['부품을 확인해요.', '바로 조립해요.', '공구를 사요.', '기계를 분해해요.'], correctChoiceId: 'a',
    explanation: '먼저 부품이 다 있는지 확인할게요: he checks the parts first.',
  }),
  l({
    id: 'ch38-l007', conceptId: 'vocabulary.assembly-disassembly',
    promptEn: 'Listen. Where should they put the machine?',
    script: [{ speaker: 'man', ko: '기계를 창문 옆에 놓을까요?' }, { speaker: 'woman', ko: '거기는 바닥이 평평하지 않아요. 문 옆에 놓읍시다.' }],
    scriptEn: 'Man: Shall we put the machine next to the window? Woman: The floor isn’t flat there. Let’s put it next to the door.',
    choices: ['창문 옆', '창고 안', '문 옆', '계단 앞'], correctChoiceId: 'c',
    explanation: '문 옆에 놓읍시다: next to the door, because the floor by the window isn’t flat.',
  }),
  l({
    id: 'ch38-l008', conceptId: 'culture.automobile-industry',
    promptEn: 'Listen. Where does the man’s friend work?',
    script: [{ speaker: 'woman', ko: '친구는 무슨 일을 해요?' }, { speaker: 'man', ko: '자동차 부품 공장에서 일해요. 자동차 의자를 만들어요.' }],
    scriptEn: 'Woman: What does your friend do? Man: My friend works in a car parts factory. They make car seats.',
    choices: ['자동차 가게', '자동차 부품 공장', '가구 공장', '버스 회사'], correctChoiceId: 'b',
    explanation: '자동차 부품 공장에서 일해요: in a car parts factory.',
  }),
]
