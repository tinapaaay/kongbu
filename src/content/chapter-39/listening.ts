import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 39 (metal processing, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch39')

export const chapter39Listening: ListeningItem[] = [
  l({
    id: 'ch39-l001', conceptId: 'grammar.eurago-hada',
    promptEn: 'Listen. What did the group leader tell the woman to do?',
    script: [{ speaker: 'man', ko: '반장님이 뭐라고 하셨어요?' }, { speaker: 'woman', ko: '창고에서 장갑을 가져오라고 하셨어요.' }],
    scriptEn: 'Man: What did the group leader say? Woman: They told me to bring gloves from the warehouse.',
    choices: ['창고를 청소해요.', '장갑을 사요.', '장갑을 가져와요.', '창고 문을 닫아요.'], correctChoiceId: 'c',
    explanation: '장갑을 가져오라고 하셨어요: bring the gloves.',
  }),
  l({
    id: 'ch39-l002', conceptId: 'grammar.gi-jeone',
    promptEn: 'Listen. What does the woman do before work?',
    script: [{ speaker: 'man', ko: '출근하기 전에 뭐 해요?' }, { speaker: 'woman', ko: '집 근처 공원에서 삼십 분 동안 걸어요.' }],
    scriptEn: 'Man: What do you do before you go to work? Woman: I walk for 30 minutes in the park near my home.',
    choices: ['공원에서 걸어요.', '집을 청소해요.', '한국어를 공부해요.', '수영장에 가요.'], correctChoiceId: 'a',
    explanation: '공원에서 삼십 분 동안 걸어요: she walks in the park.',
  }),
  l({
    id: 'ch39-l003', conceptId: 'vocabulary.metalwork-tools',
    promptEn: 'Listen. What does the man need?',
    script: [{ speaker: 'woman', ko: '뭐 찾아요?' }, { speaker: 'man', ko: '못을 박아야 되는데 망치가 안 보여요.' }],
    scriptEn: 'Woman: What are you looking for? Man: I have to hammer in a nail, but I can’t find the hammer.',
    choices: ['못', '쇠톱', '전기 드릴', '망치'], correctChoiceId: 'd',
    explanation: '망치가 안 보여요: he is looking for the hammer.',
  }),
  l({
    id: 'ch39-l004', conceptId: 'vocabulary.cutting-welding',
    promptEn: 'Listen. How thick is the metal plate?',
    script: [{ speaker: 'woman', ko: '철판 두께가 얼마예요?' }, { speaker: 'man', ko: '삼 밀리미터예요. 아주 얇아요.' }],
    scriptEn: 'Woman: How thick is the metal plate? Man: It’s 3 millimeters. It’s very thin.',
    choices: ['2mm', '3mm', '13mm', '30mm'], correctChoiceId: 'b',
    explanation: '삼 밀리미터예요: three millimeters.',
  }),
  l({
    id: 'ch39-l005', conceptId: 'vocabulary.cutting-welding',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '용접할 때 불꽃이 튀니까 조심하세요.' }],
    scriptEn: 'Sparks fly when you weld, so be careful.',
    choices: ['네, 보호 안경을 쓰겠습니다.', '아니요, 불꽃이 예뻐요.', '네, 가스를 켜 놓겠습니다.', '아니요, 저는 배가 불러요.'], correctChoiceId: 'a',
    explanation: 'The best reply accepts the warning and says how the person will stay safe.',
  }),
  l({
    id: 'ch39-l006', conceptId: 'grammar.gi-jeone',
    promptEn: 'Listen. When will they have the meeting?',
    script: [{ speaker: 'man', ko: '회의는 점심 먹은 후에 해요?' }, { speaker: 'woman', ko: '아니요, 점심 먹기 전에 해요. 열한 시예요.' }],
    scriptEn: 'Man: Is the meeting after lunch? Woman: No, it’s before lunch. It’s at 11.',
    choices: ['점심시간에', '퇴근한 후에', '점심 먹은 후에', '점심 먹기 전에'], correctChoiceId: 'd',
    explanation: '점심 먹기 전에 해요: before lunch, at eleven.',
  }),
  l({
    id: 'ch39-l007', conceptId: 'grammar.eurago-hada',
    promptEn: 'Listen. What should the man not do?',
    script: [{ speaker: 'man', ko: '여기서 사진을 찍어도 돼요?' }, { speaker: 'woman', ko: '안 돼요. 공장장님이 공장 안에서는 찍지 말라고 하셨어요.' }],
    scriptEn: 'Man: Can I take photos here? Woman: No. The factory manager told us not to take any inside the factory.',
    choices: ['공장에 들어가요.', '공장에서 사진을 찍어요.', '공장장님을 만나요.', '공장에서 전화해요.'], correctChoiceId: 'b',
    explanation: '찍지 말라고 하셨어요: no photos inside the factory.',
  }),
  l({
    id: 'ch39-l008', conceptId: 'culture.grinder-safety',
    promptEn: 'Listen. Why did the woman turn off the power?',
    script: [{ speaker: 'man', ko: '왜 전원을 껐어요?' }, { speaker: 'woman', ko: '그라인더 날을 바꾸려고요. 켜 놓고 바꾸면 위험해요.' }],
    scriptEn: 'Man: Why did you turn off the power? Woman: To change the grinder disc. It’s dangerous to change it with the power on.',
    choices: ['일이 끝나서', '소리가 커서', '날을 바꾸려고', '그라인더가 고장 나서'], correctChoiceId: 'c',
    explanation: '그라인더 날을 바꾸려고요: she wants to change the disc safely.',
  }),
]
