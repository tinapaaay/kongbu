import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 37 (operating machines, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch37')

export const chapter37Listening: ListeningItem[] = [
  l({
    id: 'ch37-l001', conceptId: 'vocabulary.operating-machines',
    promptEn: 'Listen. How do you start the machine?',
    script: [{ speaker: 'man', ko: '이 기계는 어떻게 켜요?' }, { speaker: 'woman', ko: '왼쪽 레버를 당기세요. 그럼 바로 작동해요.' }],
    scriptEn: 'Man: How do I turn on this machine? Woman: Pull the lever on the left. Then it starts right away.',
    choices: ['왼쪽 레버를 당겨요.', '왼쪽 레버를 밀어요.', '오른쪽 버튼을 눌러요.', '핸들을 돌려요.'], correctChoiceId: 'a',
    explanation: '왼쪽 레버를 당기세요: pull the lever on the left.',
  }),
  l({
    id: 'ch37-l002', conceptId: 'grammar.jago-hada',
    promptEn: 'Listen. What did Minho suggest?',
    script: [{ speaker: 'woman', ko: '민호 씨가 뭐라고 했어요?' }, { speaker: 'man', ko: '토요일에 같이 낚시하러 가자고 했어요.' }],
    scriptEn: 'Woman: What did Minho say? Man: Minho suggested going fishing together on Saturday.',
    choices: ['등산하러 가요.', '영화를 봐요.', '낚시하러 가요.', '집에서 쉬어요.'], correctChoiceId: 'c',
    explanation: '낚시하러 가자고 했어요: Minho suggested going fishing.',
  }),
  l({
    id: 'ch37-l003', conceptId: 'vocabulary.operating-machines',
    promptEn: 'Listen. Why did the machine stop?',
    script: [{ speaker: 'woman', ko: '기계가 왜 멈췄어요?' }, { speaker: 'man', ko: '안에 종이가 끼었어요. 전원을 끄고 뺄게요.' }],
    scriptEn: 'Woman: Why did the machine stop? Man: Paper got stuck inside. I’ll turn off the power and take it out.',
    choices: ['전원이 꺼져서', '버튼이 고장 나서', '부품이 없어서', '종이가 끼어서'], correctChoiceId: 'd',
    explanation: '안에 종이가 끼었어요: paper got stuck inside.',
  }),
  l({
    id: 'ch37-l004', conceptId: 'grammar.a-eo-do-concession',
    promptEn: 'Listen. What is the man’s problem?',
    script: [{ speaker: 'woman', ko: '왜 이렇게 피곤해 보여요?' }, { speaker: 'man', ko: '요즘 일찍 자도 아침에 일어나기가 힘들어요.' }],
    scriptEn: 'Woman: Why do you look so tired? Man: These days, even if I go to bed early, it’s hard to get up in the morning.',
    choices: ['밤에 일해요.', '아침에 일어나기 힘들어요.', '늦게 자요.', '일이 너무 많아요.'], correctChoiceId: 'b',
    explanation: '일찍 자도 아침에 일어나기가 힘들어요: getting up is hard even after an early night.',
  }),
  l({
    id: 'ch37-l005', conceptId: 'vocabulary.operating-machines',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '버튼을 눌러도 기계가 안 움직여요.' }],
    scriptEn: 'Even if I press the button, the machine doesn’t move.',
    choices: ['네, 버튼이 예뻐요.', '아니요, 저는 안 바빠요.', '먼저 전원을 확인해 보세요.', '네, 정말 빠르네요.'], correctChoiceId: 'c',
    explanation: 'When a machine doesn’t react, checking the power is a sensible first step.',
  }),
  l({
    id: 'ch37-l006', conceptId: 'vocabulary.tools-uses',
    promptEn: 'Listen. What does the woman need?',
    script: [{ speaker: 'woman', ko: '나무를 자르고 싶은데 뭘 써야 돼요?' }, { speaker: 'man', ko: '전동커터기를 쓰세요. 장갑도 꼭 끼세요.' }],
    scriptEn: 'Woman: I want to cut some wood. What should I use? Man: Use the electric cutter. Be sure to wear gloves too.',
    choices: ['전동커터기와 장갑', '드릴링머신과 장갑', '전동커터기와 도면', '프레스 기계와 장갑'], correctChoiceId: 'a',
    explanation: '전동커터기를 쓰세요. 장갑도 꼭 끼세요: the electric cutter and gloves.',
  }),
  l({
    id: 'ch37-l007', conceptId: 'vocabulary.tools-uses',
    promptEn: 'Listen. How many holes will the man drill?',
    script: [{ speaker: 'man', ko: '구멍을 몇 개 뚫을까요?' }, { speaker: 'woman', ko: '도면을 보세요. 위에 네 개, 아래에 두 개예요.' }],
    scriptEn: 'Man: How many holes should I drill? Woman: Look at the blueprint. It’s four on top and two on the bottom.',
    choices: ['두 개', '여섯 개', '네 개', '여덟 개'], correctChoiceId: 'b',
    explanation: '위에 네 개, 아래에 두 개: four and two make six.',
  }),
  l({
    id: 'ch37-l008', conceptId: 'culture.home-appliances',
    promptEn: 'Listen. Why does the man like the refrigerator?',
    script: [{ speaker: 'woman', ko: '새로 산 냉장고는 어때요?' }, { speaker: 'man', ko: '아주 좋아요. 휴대폰으로 안에 있는 음식을 볼 수 있어요.' }],
    scriptEn: 'Woman: How is your new refrigerator? Man: It’s great. I can see the food inside with my phone.',
    choices: ['아주 커서', '값이 싸서', '색깔이 예뻐서', '휴대폰으로 안을 볼 수 있어서'], correctChoiceId: 'd',
    explanation: '휴대폰으로 안에 있는 음식을 볼 수 있어요: he can look inside with his phone.',
  }),
]
