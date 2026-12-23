import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 29 (Korean etiquette, issue #21). Original scripts using only grammar taught
 * through Chapter 29; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch29')

export const chapter29Listening: ListeningItem[] = [
  l({
    id: 'ch29-l001', conceptId: 'grammar.eul-su-itda',
    promptEn: 'Listen. Why can’t the woman come tomorrow?',
    script: [{ speaker: 'man', ko: '내일 회식에 올 수 있어요?' }, { speaker: 'woman', ko: '미안해요. 내일은 병원에 가야 돼서 갈 수 없어요.' }],
    scriptEn: 'Man: Can you come to the company dinner tomorrow? Woman: Sorry. I have to go to the hospital tomorrow, so I can’t go.',
    choices: ['고향에 가야 돼요.', '일이 많아요.', '병원에 가야 돼요.', '시험이 있어요.'], correctChoiceId: 'c',
    explanation: '병원에 가야 돼서 gives the reason: she has to go to the hospital.',
  }),
  l({
    id: 'ch29-l002', conceptId: 'vocabulary.public-place-etiquette',
    promptEn: 'Listen. What did the man do?',
    script: [{ speaker: 'woman', ko: '저기요, 새치기하지 마세요. 저 뒤에서 기다리세요.' }, { speaker: 'man', ko: '죄송합니다. 몰랐어요.' }],
    scriptEn: 'Woman: Excuse me, please don’t cut in line. Wait at the back over there. Man: I’m sorry. I didn’t know.',
    choices: ['담배를 피웠어요.', '새치기했어요.', '침을 뱉었어요.', '떠들었어요.'], correctChoiceId: 'b',
    explanation: '새치기하지 마세요 means “please don’t cut in line.”',
  }),
  l({
    id: 'ch29-l003', conceptId: 'grammar.eumyeon-an-doeda',
    promptEn: 'Listen. What is the water for?',
    script: [{ speaker: 'man', ko: '이 물을 마셔도 돼요?' }, { speaker: 'woman', ko: '아니요, 마시면 안 돼요. 이건 손을 씻는 물이에요.' }],
    scriptEn: 'Man: May I drink this water? Woman: No, you mustn’t drink it. This water is for washing your hands.',
    choices: ['손을 씻어요.', '물을 마셔요.', '요리를 해요.', '빨래를 해요.'], correctChoiceId: 'a',
    explanation: '손을 씻는 물 is water for washing hands. 마시면 안 돼요 means you must not drink it.',
  }),
  l({
    id: 'ch29-l004', conceptId: 'vocabulary.disrespectful-actions',
    promptEn: 'Listen. What mistake did the man make?',
    script: [{ speaker: 'woman', ko: '사장님께 인사했어요?' }, { speaker: 'man', ko: '네, 그런데 실수했어요. 사장님께 손을 흔들었어요.' }],
    scriptEn: 'Woman: Did you greet the boss? Man: Yes, but I made a mistake. I waved my hand at the boss.',
    choices: ['반말을 했어요.', '이름을 불렀어요.', '늦게 왔어요.', '손을 흔들었어요.'], correctChoiceId: 'd',
    explanation: '사장님께 손을 흔들었어요: he waved, which is not a polite way to greet a boss.',
  }),
  l({
    id: 'ch29-l005', conceptId: 'grammar.eumyeon-an-doeda',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '더워요. 창문을 좀 열면 안 돼요?' }],
    scriptEn: 'It’s hot. Could I open the window?',
    choices: ['네, 어제 추웠어요.', '네, 여세요.', '아니요, 창문이 있어요.', '네, 문을 샀어요.'], correctChoiceId: 'b',
    explanation: '창문을 열면 안 돼요? asks for permission. 여세요 means “go ahead and open it.”',
  }),
  l({
    id: 'ch29-l006', conceptId: 'vocabulary.public-place-etiquette',
    promptEn: 'Listen. Where should the man park?',
    script: [{ speaker: 'man', ko: '여기에 주차해도 돼요?' }, { speaker: 'woman', ko: '아니요, 여기는 주차 금지 구역이에요. 은행 뒤에 주차하세요.' }],
    scriptEn: 'Man: May I park here? Woman: No, this is a no-parking zone. Please park behind the bank.',
    choices: ['은행 앞', '은행 옆', '은행 뒤', '회사 앞'], correctChoiceId: 'c',
    explanation: '은행 뒤에 주차하세요 means “please park behind the bank.”',
  }),
  l({
    id: 'ch29-l007', conceptId: 'grammar.eul-su-itda',
    promptEn: 'Listen. What does the man want?',
    script: [{ speaker: 'woman', ko: '이 상자를 혼자 들 수 있어요?' }, { speaker: 'man', ko: '아니요, 너무 무거워서 혼자 들 수 없어요. 좀 도와주세요.' }],
    scriptEn: 'Woman: Can you lift this box by yourself? Man: No, it’s too heavy for me to lift alone. Please help me.',
    choices: ['상자를 파는 것', '상자를 여는 것', '상자를 혼자 드는 것', '상자를 같이 드는 것'], correctChoiceId: 'd',
    explanation: '혼자 들 수 없어요. 좀 도와주세요: he can’t lift it alone and asks for help, so they would lift it together.',
  }),
  l({
    id: 'ch29-l008', conceptId: 'culture.public-life-etiquette',
    promptEn: 'Listen. What is the problem?',
    script: [{ speaker: 'woman', ko: '지금 밤 열한 시예요. 아이들이 집에서 뛰면 안 돼요.' }, { speaker: 'man', ko: '네, 정말 죄송합니다.' }],
    scriptEn: 'Woman: It’s eleven at night. Children mustn’t run around at home. Man: Yes, I’m really sorry.',
    choices: ['아이들이 집에서 뛰었어요.', '음악 소리가 컸어요.', '남자가 담배를 피웠어요.', '남자가 문을 안 닫았어요.'], correctChoiceId: 'a',
    explanation: '아이들이 집에서 뛰면 안 돼요: the children were running at home late at night.',
  }),
]
