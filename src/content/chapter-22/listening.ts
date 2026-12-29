import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 22 (Pharmacy). Original scripts using only grammar taught through
 * Chapter 22; none reuse the book's dialogues or its p.269 listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch22')

export const chapter22Listening: ListeningItem[] = [
  l({
    id: 'ch22-l001', conceptId: 'vocabulary.pharmacy-symptoms',
    promptEn: 'Listen. What symptoms does the man have?',
    script: [{ speaker: 'man', ko: '콧물이 나고 기침을 해요. 열은 없어요.' }],
    scriptEn: 'I have a runny nose and a cough. I don’t have a fever.',
    choices: ['A fever and a cough', 'A runny nose and a fever', 'A runny nose and a cough', 'A sore throat and a cough'], correctChoiceId: 'c',
    explanation: '콧물이 나다 is to have a runny nose and 기침을 하다 is to cough. 열은 없어요 rules out a fever.',
  }),
  l({
    id: 'ch22-l002', conceptId: 'grammar.eu-nikka-reason',
    promptEn: 'Listen. Why should the man not drive?',
    script: [{ speaker: 'woman', ko: '이 약을 먹으면 졸리니까 운전하지 마세요.' }],
    scriptEn: 'This medicine makes you drowsy, so don’t drive.',
    choices: ['The medicine makes him drowsy.', 'The medicine upsets his stomach.', 'He feels dizzy now.', 'He has a fever.'], correctChoiceId: 'a',
    explanation: '졸리니까 gives the reason: 졸리다 is to feel drowsy. 어지럽다 would be to feel dizzy.',
  }),
  l({
    id: 'ch22-l003', conceptId: 'vocabulary.medicines-and-treatments',
    promptEn: 'Listen. What did the man do after disinfecting his hand?',
    script: [{ speaker: 'man', ko: '손을 베였어요. 소독을 하고 붕대를 감았어요.' }],
    scriptEn: 'I cut my hand. I disinfected it and wrapped it in a bandage.',
    choices: ['연고를 발랐어요.', '붕대를 감았어요.', '파스를 붙였어요.', '약을 먹었어요.'], correctChoiceId: 'b',
    explanation: '붕대를 감다 is to wrap a bandage, and -고 puts it after 소독을 하다.',
  }),
  l({
    id: 'ch22-l004', conceptId: 'grammar.eun-hue-after',
    promptEn: 'Listen. Where did the woman go right after work?',
    script: [{ speaker: 'woman', ko: '일이 끝난 후에 병원에 갔어요. 그리고 약국에 갔어요.' }],
    scriptEn: 'After work I went to the hospital. Then I went to the pharmacy.',
    choices: ['병원', '약국', '편의점', '집'], correctChoiceId: 'a',
    explanation: '끝난 후에 is after work ended, and 병원 comes right after it. 그리고 adds the pharmacy as the next stop.',
  }),
  l({
    id: 'ch22-l005', conceptId: 'grammar.eu-nikka-reason',
    promptEn: 'Listen. When will they go to the pharmacy?',
    script: [
      { speaker: 'man', ko: '지금 약국에 갈까요?' },
      { speaker: 'woman', ko: '오늘은 문을 닫았으니까 내일 가요.' },
    ],
    scriptEn: 'Man: Shall we go to the pharmacy now? Woman: It’s closed today, so let’s go tomorrow.',
    choices: ['지금', '오늘 저녁', '다음 주', '내일'], correctChoiceId: 'd',
    explanation: '닫았으니까 gives the reason not to go today, and 내일 가요 suggests tomorrow.',
  }),
  l({
    id: 'ch22-l006', conceptId: 'culture.buying-medicine',
    promptEn: 'Listen. Where should the woman go next to get her medicine?',
    script: [{ speaker: 'woman', ko: '병원에서 처방전을 받았어요.' }],
    scriptEn: 'I got a prescription at the hospital.',
    choices: ['A convenience store', 'A post office', 'A bank', 'A pharmacy'], correctChoiceId: 'd',
    explanation: '처방전 is a prescription. You take it to a pharmacy (약국) to get the medicine.',
  }),
  l({
    id: 'ch22-l007', conceptId: 'grammar.eun-hue-after',
    promptEn: 'Listen. What happened after the man ate?',
    script: [{ speaker: 'man', ko: '매운 음식을 먹은 후에 배탈이 났어요.' }],
    scriptEn: 'After I ate spicy food, I got an upset stomach.',
    choices: ['He got a rash.', 'He got a fever.', 'He got an upset stomach.', 'He cut his hand.'], correctChoiceId: 'c',
    explanation: '먹은 후에 is after eating, and 배탈이 나다 is to have an upset stomach.',
  }),
  l({
    id: 'ch22-l008', conceptId: 'vocabulary.medicines-and-treatments',
    promptEn: 'Listen. What should the man use?',
    script: [
      { speaker: 'man', ko: '팔이 가려워요.' },
      { speaker: 'woman', ko: '그럼 이 연고를 바르세요.' },
    ],
    scriptEn: 'Man: My arm is itchy. Woman: Then apply this ointment.',
    choices: ['파스', '연고', '붕대', '알약'], correctChoiceId: 'b',
    explanation: '연고 is ointment, and 바르다 is to apply it. 가렵다 is to feel itchy.',
  }),
]
