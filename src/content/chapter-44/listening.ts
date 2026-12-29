import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 44 (civil engineering, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch44')

export const chapter44Listening: ListeningItem[] = [
  l({
    id: 'ch44-l001', conceptId: 'grammar.ayaget',
    promptEn: 'Listen. What will the man do?',
    script: [{ speaker: 'woman', ko: '목소리가 이상하네요. 감기에 걸렸어요?' }, { speaker: 'man', ko: '네, 오늘 퇴근하고 병원에 가야겠어요.' }],
    scriptEn: 'Woman: Your voice sounds strange. Do you have a cold? Man: Yes, I’d better go to the doctor after work today.',
    choices: ['약국에서 일해요.', '집에서 쉬어요.', '회사에 가요.', '병원에 가요.'], correctChoiceId: 'd',
    explanation: '퇴근하고 병원에 가야겠어요: he will go to the doctor after work.',
  }),
  l({
    id: 'ch44-l002', conceptId: 'grammar.dorok',
    promptEn: 'Listen. Why did the woman write the names on the boxes?',
    script: [{ speaker: 'man', ko: '왜 상자마다 이름을 썼어요?' }, { speaker: 'woman', ko: '물건이 바뀌지 않도록 썼어요.' }],
    scriptEn: 'Man: Why did you write a name on each box? Woman: So that things don’t get mixed up.',
    choices: ['물건을 팔려고', '상자가 예쁘라고', '물건이 바뀌지 않도록', '상자를 버리려고'], correctChoiceId: 'c',
    explanation: '물건이 바뀌지 않도록 썼어요: so that nothing gets mixed up.',
  }),
  l({
    id: 'ch44-l003', conceptId: 'vocabulary.dredging',
    promptEn: 'Listen. When will they meet?',
    script: [{ speaker: 'man', ko: '미안하지만 내일 약속을 좀 미룰 수 있어요?' }, { speaker: 'woman', ko: '네, 그럼 금요일에 만나요.' }],
    scriptEn: 'Man: I’m sorry, but could we postpone tomorrow’s meeting? Woman: Sure, let’s meet on Friday then.',
    choices: ['금요일', '내일', '오늘', '토요일'], correctChoiceId: 'a',
    explanation: '금요일에 만나요: the meeting moves to Friday.',
  }),
  l({
    id: 'ch44-l004', conceptId: 'vocabulary.water-sewage-works',
    promptEn: 'Listen. What is the problem?',
    script: [{ speaker: 'woman', ko: '무슨 일로 전화하셨어요?' }, { speaker: 'man', ko: '화장실 천장에서 누수가 발생했어요. 물이 계속 떨어져요.' }],
    scriptEn: 'Woman: What are you calling about? Man: There’s a leak in the bathroom ceiling. Water keeps dripping.',
    choices: ['문이 안 열려요.', '천장에서 물이 새요.', '불이 안 켜져요.', '창문이 깨졌어요.'], correctChoiceId: 'b',
    explanation: '누수가 발생했어요. 물이 계속 떨어져요: water is leaking from the ceiling.',
  }),
  l({
    id: 'ch44-l005', conceptId: 'grammar.ayaget',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '회의실이 너무 덥네요.' }],
    scriptEn: 'The meeting room is really hot.',
    choices: ['네, 회의가 끝났어요.', '창문을 닫아야겠어요.', '회의실이 커야겠어요.', '에어컨을 켜야겠어요.'], correctChoiceId: 'd',
    explanation: 'The room is hot, so the sensible thing to do is turn on the air conditioner.',
  }),
  l({
    id: 'ch44-l006', conceptId: 'vocabulary.water-sewage-works',
    promptEn: 'Listen. What are the workers doing today?',
    script: [{ speaker: 'man', ko: '오늘은 무슨 작업을 해요?' }, { speaker: 'woman', ko: '어제 땅을 다 팠으니까 오늘은 관을 연결해요.' }],
    scriptEn: 'Man: What work are you doing today? Woman: We finished digging yesterday, so today we’re connecting the pipes.',
    choices: ['땅을 파요.', '땅을 메워요.', '관을 연결해요.', '관을 주문해요.'], correctChoiceId: 'c',
    explanation: '오늘은 관을 연결해요: connecting the pipes.',
  }),
  l({
    id: 'ch44-l007', conceptId: 'vocabulary.dredging',
    promptEn: 'Listen. Why does the man need water?',
    script: [{ speaker: 'woman', ko: '왜 물을 뿌려요?' }, { speaker: 'man', ko: '흙이 딱딱하게 굳어서요. 물을 뿌리면 부드러워져요.' }],
    scriptEn: 'Woman: Why are you spraying water? Man: The soil has gone hard. It gets soft if you spray water on it.',
    choices: ['흙이 딱딱해서', '흙이 더러워서', '날씨가 더워서', '꽃을 심어서'], correctChoiceId: 'a',
    explanation: '흙이 딱딱하게 굳어서요: the soil is hard.',
  }),
  l({
    id: 'ch44-l008', conceptId: 'culture.large-scale-projects',
    promptEn: 'Listen. How did the woman go to the airport?',
    script: [{ speaker: 'man', ko: '공항에 어떻게 갔어요?' }, { speaker: 'woman', ko: '버스를 타고 인천대교를 건너서 갔어요. 바다가 정말 예뻤어요.' }],
    scriptEn: 'Man: How did you go to the airport? Woman: I took a bus across Incheon Bridge. The sea was really beautiful.',
    choices: ['기차를 타고', '버스를 타고', '배를 타고', '택시를 타고'], correctChoiceId: 'b',
    explanation: '버스를 타고 인천대교를 건너서 갔어요: by bus, across the bridge.',
  }),
]
