import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 52 (food preparation, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch52')

export const chapter52Listening: ListeningItem[] = [
  l({
    id: 'ch52-l001', conceptId: 'grammar.eun-ji',
    promptEn: 'Listen. How long has the woman lived in Korea?',
    script: [{ speaker: 'man', ko: '한국에 온 지 얼마나 됐어요?' }, { speaker: 'woman', ko: '이제 여덟 달 됐어요. 처음 왔을 때는 봄이었어요.' }],
    scriptEn: 'Man: How long has it been since you came to Korea? Woman: It’s been eight months now. It was spring when I first came.',
    choices: ['네 달', '일 년', '여덟 달', '팔 년'], correctChoiceId: 'c',
    explanation: '이제 여덟 달 됐어요: eight months.',
  }),
  l({
    id: 'ch52-l002', conceptId: 'grammar.asseoya-haetneunde',
    promptEn: 'Listen. What is the man sorry about?',
    script: [{ speaker: 'woman', ko: '길이 너무 막히네요.' }, { speaker: 'man', ko: '그러게요. 지하철을 탔어야 했는데…….' }],
    scriptEn: 'Woman: The traffic is terrible. Man: I know. We should have taken the subway…',
    choices: ['지하철을 안 탔어요.', '길을 잃어버렸어요.', '집에 늦게 왔어요.', '버스를 놓쳤어요.'], correctChoiceId: 'a',
    explanation: '지하철을 탔어야 했는데: they didn’t take the subway, and he regrets it.',
  }),
  l({
    id: 'ch52-l003', conceptId: 'vocabulary.managing-ingredients',
    promptEn: 'Listen. Where should the vegetables go?',
    script: [{ speaker: 'man', ko: '씻은 채소는 어디에 둘까요?' }, { speaker: 'woman', ko: '밀폐용기에 담아서 냉장고에 넣어 주세요.' }],
    scriptEn: 'Man: Where shall I put the washed vegetables? Woman: Put them in an airtight container and into the refrigerator.',
    choices: ['냉동실', '선반 위', '창고', '냉장고'], correctChoiceId: 'd',
    explanation: '냉장고에 넣어 주세요: into the refrigerator.',
  }),
  l({
    id: 'ch52-l004', conceptId: 'vocabulary.food-safety',
    promptEn: 'Listen. What does the woman need?',
    script: [{ speaker: 'woman', ko: '당근 껍질을 벗겨야 되는데 필러가 어디 있어요?' }, { speaker: 'man', ko: '서랍 안에 있어요.' }],
    scriptEn: 'Woman: I have to peel the carrots. Where is the peeler? Man: It’s in the drawer.',
    choices: ['국자', '깎기', '도마', '주걱'], correctChoiceId: 'b',
    explanation: '필러 is a peeler. It is also called 깎기.',
  }),
  l({
    id: 'ch52-l005', conceptId: 'grammar.eun-ji',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '이 우유 산 지 오래됐어요?' }],
    scriptEn: 'Has it been a long time since you bought this milk?',
    choices: ['우유를 좋아해요.', '네, 슈퍼에서 샀어요.', '아니요, 이틀밖에 안 됐어요.', '아니요, 우유가 비싸요.'], correctChoiceId: 'c',
    explanation: 'The question asks how much time has passed: only two days.',
  }),
  l({
    id: 'ch52-l006', conceptId: 'vocabulary.food-safety',
    promptEn: 'Listen. Why did the man throw the meat away?',
    script: [{ speaker: 'woman', ko: '고기를 왜 버렸어요?' }, { speaker: 'man', ko: '어제 냉장고에 안 넣어서 상했어요. 냄새가 많이 나요.' }],
    scriptEn: 'Woman: Why did you throw the meat away? Man: I didn’t put it in the refrigerator yesterday, so it spoiled. It smells really bad.',
    choices: ['맛이 없어서', '너무 많아서', '비싸서', '상해서'], correctChoiceId: 'd',
    explanation: '냉장고에 안 넣어서 상했어요: the meat spoiled.',
  }),
  l({
    id: 'ch52-l007', conceptId: 'grammar.asseoya-haetneunde',
    promptEn: 'Listen. What didn’t the woman do?',
    script: [{ speaker: 'man', ko: '오늘 회의가 세 시로 바뀐 거 몰랐어요?' }, { speaker: 'woman', ko: '네, 몰랐어요. 문자를 확인했어야 했는데 못 봤어요.' }],
    scriptEn: 'Man: Didn’t you know that today’s meeting was changed to three? Woman: No, I didn’t. I should have checked my messages, but I didn’t see it.',
    choices: ['문자를 확인하지 않았어요.', '문자를 보내지 않았어요.', '회의를 준비하지 않았어요.', '회의를 바꾸지 않았어요.'], correctChoiceId: 'a',
    explanation: '문자를 확인했어야 했는데 못 봤어요: she didn’t check her messages.',
  }),
  l({
    id: 'ch52-l008', conceptId: 'culture.k-food',
    promptEn: 'Listen. What will the man buy as presents?',
    script: [{ speaker: 'man', ko: '고향 친구들한테 줄 선물로 뭐가 좋을까요?' }, { speaker: 'woman', ko: '김 어때요? 가볍고 오래 보관할 수 있잖아요.' }, { speaker: 'man', ko: '좋네요. 그걸로 할게요.' }],
    scriptEn: 'Man: What would be a good present for my friends back home? Woman: How about dried seaweed? It’s light and keeps for a long time. Man: Good idea. I’ll get that.',
    choices: ['라면', '김', '만두', '김치'], correctChoiceId: 'b',
    explanation: '김 어때요? – 그걸로 할게요: he will buy dried seaweed.',
  }),
]
