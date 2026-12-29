import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 54 (safety rules, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch54')

export const chapter54Listening: ListeningItem[] = [
  l({
    id: 'ch54-l001', conceptId: 'grammar.gi-wihae',
    promptEn: 'Listen. Why is the man learning Korean?',
    script: [{ speaker: 'woman', ko: '왜 한국어를 배우세요?' }, { speaker: 'man', ko: '한국 회사에 취직하기 위해서 배워요.' }],
    scriptEn: 'Woman: Why are you learning Korean? Man: I’m learning it to get a job at a Korean company.',
    choices: ['한국 친구를 만나려고', '한국 회사에서 일하려고', '한국 드라마를 보려고', '한국 대학에 가려고'], correctChoiceId: 'b',
    explanation: '한국 회사에 취직하기 위해서: to get a job at a Korean company.',
  }),
  l({
    id: 'ch54-l002', conceptId: 'grammar.dorok-hada',
    promptEn: 'Listen. What must the man do before he leaves?',
    script: [{ speaker: 'woman', ko: '퇴근하기 전에 꼭 불을 끄도록 하세요.' }, { speaker: 'man', ko: '네, 알겠습니다.' }],
    scriptEn: 'Woman: Make sure to turn off the lights before you leave work. Man: Yes, I will.',
    choices: ['문을 열어요.', '청소를 해요.', '전화를 해요.', '불을 꺼요.'], correctChoiceId: 'd',
    explanation: '꼭 불을 끄도록 하세요: turn off the lights.',
  }),
  l({
    id: 'ch54-l003', conceptId: 'vocabulary.safety-health-rules',
    promptEn: 'Listen. What does the man need?',
    script: [{ speaker: 'man', ko: '여기는 소리가 너무 커서 귀가 아파요.' }, { speaker: 'woman', ko: '저쪽에 귀마개가 있으니까 가져가서 끼세요.' }],
    scriptEn: 'Man: It’s so loud here that my ears hurt. Woman: There are earplugs over there, so take some and put them in.',
    choices: ['귀마개', '장갑', '안전모', '마스크'], correctChoiceId: 'a',
    explanation: '귀마개가 있으니까 가져가서 끼세요: earplugs.',
  }),
  l({
    id: 'ch54-l004', conceptId: 'vocabulary.accident-prevention',
    promptEn: 'Listen. When can they turn the machine on?',
    script: [{ speaker: 'man', ko: '이제 기계를 켜도 돼요?' }, { speaker: 'woman', ko: '아직요. 덮개를 다시 설치한 후에 켜세요.' }],
    scriptEn: 'Man: Can I turn the machine on now? Woman: Not yet. Turn it on after you put the cover back.',
    choices: ['지금 바로', '점심을 먹은 후에', '덮개를 설치한 후에', '청소하기 전에'], correctChoiceId: 'c',
    explanation: '덮개를 다시 설치한 후에 켜세요: after the cover is back.',
  }),
  l({
    id: 'ch54-l005', conceptId: 'grammar.dorok-hada',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '다음부터는 지각하지 않도록 하세요.' }],
    scriptEn: 'Make sure not to be late next time.',
    choices: ['네, 자주 지각하세요.', '아니요, 늦게 오세요.', '네, 버스가 와요.', '죄송합니다. 일찍 오도록 하겠습니다.'], correctChoiceId: 'd',
    explanation: 'Say sorry and promise with -도록 하겠습니다.',
  }),
  l({
    id: 'ch54-l006', conceptId: 'grammar.gi-wihae',
    promptEn: 'Listen. What is the box for?',
    script: [{ speaker: 'man', ko: '이 상자는 뭐예요?' }, { speaker: 'woman', ko: '아픈 사람을 위한 약이 들어 있어요.' }],
    scriptEn: 'Man: What is this box? Woman: There’s medicine in it for sick people.',
    choices: ['음식을 담기 위한 것', '약을 넣어 두기 위한 것', '옷을 정리하기 위한 것', '쓰레기를 버리기 위한 것'], correctChoiceId: 'b',
    explanation: '아픈 사람을 위한 약이 들어 있어요: it holds medicine.',
  }),
  l({
    id: 'ch54-l007', conceptId: 'vocabulary.accident-prevention',
    promptEn: 'Listen. What does the woman tell the man to wear?',
    script: [{ speaker: 'man', ko: '높은 곳에 올라가서 간판을 달아야 해요.' }, { speaker: 'woman', ko: '그럼 반드시 안전대를 하세요. 떨어지면 큰일 나요.' }],
    scriptEn: 'Man: I have to go up high to put up a sign. Woman: Then you must wear a safety harness. It would be terrible if you fell.',
    choices: ['안전대', '귀마개', '앞치마', '보안경'], correctChoiceId: 'a',
    explanation: '반드시 안전대를 하세요: a safety harness.',
  }),
  l({
    id: 'ch54-l008', conceptId: 'culture.evacuation-signs',
    promptEn: 'Listen. Where is the emergency exit?',
    script: [{ speaker: 'woman', ko: '비상구가 어디에 있어요?' }, { speaker: 'man', ko: '복도 끝에 초록색 표지 보이시죠? 그 문이에요.' }],
    scriptEn: 'Woman: Where is the emergency exit? Man: Do you see the green sign at the end of the hallway? It’s that door.',
    choices: ['엘리베이터 옆', '일 층 입구', '복도 끝', '화장실 안'], correctChoiceId: 'c',
    explanation: '복도 끝에 초록색 표지: the end of the hallway.',
  }),
]
