import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 53 (safety signs, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch53')

export const chapter53Listening: ListeningItem[] = [
  l({
    id: 'ch53-l001', conceptId: 'grammar.atdeoni',
    promptEn: 'Listen. Why does the woman’s stomach hurt?',
    script: [{ speaker: 'man', ko: '어디 아파요?' }, { speaker: 'woman', ko: '아이스크림을 세 개나 먹었더니 배가 아프네요.' }],
    scriptEn: 'Man: Are you sick? Woman: I ate three ice creams, and now my stomach hurts.',
    choices: ['아이스크림을 많이 먹어서', '아침을 안 먹어서', '매운 음식을 먹어서', '물을 많이 마셔서'], correctChoiceId: 'a',
    explanation: '아이스크림을 세 개나 먹었더니: she ate three ice creams.',
  }),
  l({
    id: 'ch53-l002', conceptId: 'grammar.a-eo-itda',
    promptEn: 'Listen. Where is the notice?',
    script: [{ speaker: 'man', ko: '휴가 안내문이 어디에 있어요?' }, { speaker: 'woman', ko: '사무실 문에 붙어 있어요.' }],
    scriptEn: 'Man: Where is the notice about the vacation? Woman: It’s posted on the office door.',
    choices: ['책상 위', '식당 벽', '창고 안', '사무실 문'], correctChoiceId: 'd',
    explanation: '사무실 문에 붙어 있어요: on the office door.',
  }),
  l({
    id: 'ch53-l003', conceptId: 'vocabulary.warning-signs',
    promptEn: 'Listen. What should the man be careful about?',
    script: [{ speaker: 'woman', ko: '조심하세요! 방금 청소해서 바닥이 미끄러워요.' }, { speaker: 'man', ko: '아, 고마워요.' }],
    scriptEn: 'Woman: Watch out! I just cleaned, so the floor is slippery. Man: Oh, thank you.',
    choices: ['뜨거운 물', '전기', '미끄러운 바닥', '떨어지는 물건'], correctChoiceId: 'c',
    explanation: '바닥이 미끄러워요: the floor is slippery.',
  }),
  l({
    id: 'ch53-l004', conceptId: 'vocabulary.prohibition-signs',
    promptEn: 'Listen. What can’t people do here?',
    script: [{ speaker: 'man', ko: '저, 여기 앉아서 담배를 피워도 돼요?' }, { speaker: 'woman', ko: '앉으셔도 되는데 담배는 안 돼요.' }],
    scriptEn: 'Man: Excuse me, may I sit here and smoke? Woman: You may sit, but you can’t smoke.',
    choices: ['앉기', '담배 피우기', '물 마시기', '이야기하기'], correctChoiceId: 'b',
    explanation: '담배는 안 돼요: no smoking. Sitting is fine.',
  }),
  l({
    id: 'ch53-l005', conceptId: 'grammar.a-eo-itda',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '사무실에 아직 사람이 있어요?' }],
    scriptEn: 'Is anyone still in the office?',
    choices: ['아니요, 문이 닫혀 있고 불도 꺼져 있어요.', '네, 사무실은 이 층이에요.', '아니요, 사람을 좋아해요.', '네, 내일 출근하세요.'], correctChoiceId: 'a',
    explanation: 'The closed door and the lights that are off show that nobody is there.',
  }),
  l({
    id: 'ch53-l006', conceptId: 'grammar.atdeoni',
    promptEn: 'Listen. What did the man find out at the bank?',
    script: [{ speaker: 'woman', ko: '은행에 갔다 왔어요?' }, { speaker: 'man', ko: '네, 그런데 갔더니 문이 닫혀 있었어요. 오늘 쉬는 날이래요.' }],
    scriptEn: 'Woman: Did you go to the bank? Man: Yes, but when I got there, it was closed. They say it’s a holiday today.',
    choices: ['사람이 많았어요.', '돈이 없었어요.', '길이 막혔어요.', '은행이 쉬는 날이었어요.'], correctChoiceId: 'd',
    explanation: '갔더니 문이 닫혀 있었어요: the bank was closed for the day.',
  }),
  l({
    id: 'ch53-l007', conceptId: 'vocabulary.prohibition-signs',
    promptEn: 'Listen. What does the woman tell the man to do?',
    script: [{ speaker: 'woman', ko: '그 스위치 만지지 마세요. 지금 기계를 수리하고 있어요.' }, { speaker: 'man', ko: '아, 몰랐어요. 그대로 둘게요.' }],
    scriptEn: 'Woman: Don’t touch that switch. The machine is being repaired now. Man: Oh, I didn’t know. I’ll leave it as it is.',
    choices: ['스위치를 켜라고 해요.', '기계를 고치라고 해요.', '스위치를 만지지 말라고 해요.', '밖으로 나가라고 해요.'], correctChoiceId: 'c',
    explanation: '그 스위치 만지지 마세요: don’t touch the switch.',
  }),
  l({
    id: 'ch53-l008', conceptId: 'culture.more-prohibition-signs',
    promptEn: 'Listen. Where are the two people?',
    script: [{ speaker: 'man', ko: '저기 수영 금지 표지가 있네요.' }, { speaker: 'woman', ko: '네, 파도가 높아서 위험하대요. 그냥 모래 위에서 놀아요.' }],
    scriptEn: 'Man: There’s a “no swimming” sign over there. Woman: Yes, they say the waves are high and it’s dangerous. Let’s just play on the sand.',
    choices: ['수영장', '바닷가', '박물관', '공장'], correctChoiceId: 'b',
    explanation: '수영 금지, 파도, and 모래 show that they are at the beach.',
  }),
]
