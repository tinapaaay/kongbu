import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 46 (livestock management, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch46')

export const chapter46Listening: ListeningItem[] = [
  l({
    id: 'ch46-l001', conceptId: 'grammar.eun-jeogi-itda',
    promptEn: 'Listen. What has the woman never done?',
    script: [{ speaker: 'man', ko: '한국에서 기차를 타 본 적이 있어요?' }, { speaker: 'woman', ko: '네, 기차는 타 봤어요. 하지만 배를 탄 적은 없어요.' }],
    scriptEn: 'Man: Have you ever taken a train in Korea? Woman: Yes, I’ve taken a train. But I’ve never been on a boat.',
    choices: ['기차를 탔어요.', '한국에 왔어요.', '버스를 탔어요.', '배를 탔어요.'], correctChoiceId: 'd',
    explanation: '배를 탄 적은 없어요: she has never been on a boat.',
  }),
  l({
    id: 'ch46-l002', conceptId: 'vocabulary.feeding-livestock',
    promptEn: 'Listen. What animals are on the farm?',
    script: [{ speaker: 'man', ko: '고향 집에 동물이 많아요?' }, { speaker: 'woman', ko: '네, 소하고 오리를 키워요. 전에는 말도 있었어요.' }],
    scriptEn: 'Man: Are there many animals at your family home? Woman: Yes, we raise cows and ducks. We used to have a horse, too.',
    choices: ['말과 소', '소와 오리', '오리와 토끼', '말과 오리'], correctChoiceId: 'b',
    explanation: '소하고 오리를 키워요: cows and ducks. The horse was in the past.',
  }),
  l({
    id: 'ch46-l003', conceptId: 'grammar.ge-hada',
    promptEn: 'Listen. What did the teacher have the children do?',
    script: [{ speaker: 'woman', ko: '오늘 수업에서 아이들이 뭐 했어요?' }, { speaker: 'man', ko: '노래를 부르게 했어요. 다들 좋아했어요.' }],
    scriptEn: 'Woman: What did the children do in class today? Man: I had them sing songs. They all liked it.',
    choices: ['그림을 그려요.', '책을 읽어요.', '노래를 불러요.', '밖에서 놀아요.'], correctChoiceId: 'c',
    explanation: '노래를 부르게 했어요: he had them sing.',
  }),
  l({
    id: 'ch46-l004', conceptId: 'vocabulary.barn-cleaning',
    promptEn: 'Listen. What will the man do first?',
    script: [{ speaker: 'man', ko: '청소를 시작할까요?' }, { speaker: 'woman', ko: '네, 먼저 창문을 열고 쓰레기를 치워 주세요. 물청소는 제가 할게요.' }],
    scriptEn: 'Man: Shall I start cleaning? Woman: Yes, first open the windows and clear away the trash, please. I’ll wash the floor.',
    choices: ['창문을 열어요.', '물청소를 해요.', '바닥을 말려요.', '소독약을 뿌려요.'], correctChoiceId: 'a',
    explanation: '먼저 창문을 열고 쓰레기를 치워 주세요: open the windows first.',
  }),
  l({
    id: 'ch46-l005', conceptId: 'grammar.eun-jeogi-itda',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '트랙터를 운전해 본 적이 있어요?' }],
    scriptEn: 'Have you ever driven a tractor?',
    choices: ['네, 트랙터가 비싸요.', '아니요, 내일 운전했어요.', '아니요, 저를 운전하게 했어요.', '네, 고향에서 몇 번 해 봤어요.'], correctChoiceId: 'd',
    explanation: 'The question asks about experience. The reply says yes and where.',
  }),
  l({
    id: 'ch46-l006', conceptId: 'vocabulary.barn-cleaning',
    promptEn: 'Listen. Why did they move the cows?',
    script: [{ speaker: 'woman', ko: '소들이 다 어디에 갔어요?' }, { speaker: 'man', ko: '축사를 소독해야 돼서 다른 곳으로 이동시켰어요.' }],
    scriptEn: 'Woman: Where did all the cows go? Man: We have to disinfect the barn, so we moved them somewhere else.',
    choices: ['소가 아파서', '축사를 소독하려고', '소를 팔려고', '사료가 없어서'], correctChoiceId: 'b',
    explanation: '축사를 소독해야 돼서: the barn has to be disinfected.',
  }),
  l({
    id: 'ch46-l007', conceptId: 'grammar.ge-hada',
    promptEn: 'Listen. What does the doctor not want the man to do?',
    script: [{ speaker: 'woman', ko: '의사 선생님이 뭐라고 하셨어요?' }, { speaker: 'man', ko: '일주일 동안 운동을 못 하게 하셨어요. 집에서 쉬어야 돼요.' }],
    scriptEn: 'Woman: What did the doctor say? Man: The doctor told me not to exercise for a week. I have to rest at home.',
    choices: ['운동하는 것', '집에서 쉬는 것', '약을 먹는 것', '병원에 오는 것'], correctChoiceId: 'a',
    explanation: '운동을 못 하게 하셨어요: no exercise for a week.',
  }),
  l({
    id: 'ch46-l008', conceptId: 'culture.meat-consumption',
    promptEn: 'Listen. What will they eat?',
    script: [{ speaker: 'man', ko: '저녁에 삼겹살 어때요?' }, { speaker: 'woman', ko: '저는 돼지고기를 안 먹어요. 닭갈비는 어때요?' }, { speaker: 'man', ko: '좋아요. 그걸로 해요.' }],
    scriptEn: 'Man: How about samgyeopsal for dinner? Woman: I don’t eat pork. How about dakgalbi? Man: Good. Let’s have that.',
    choices: ['삼겹살', '삼계탕', '닭갈비', '비빔밥'], correctChoiceId: 'c',
    explanation: 'The woman suggests 닭갈비 and the man agrees.',
  }),
]
