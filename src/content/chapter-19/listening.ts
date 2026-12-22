import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 19 (Cooking, issue #21). Original scripts using only grammar taught through Chapter 19;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch19')

export const chapter19Listening: ListeningItem[] = [
  l({
    id: 'ch19-l001', conceptId: 'vocabulary.food-tastes',
    promptEn: 'Listen. How does the coffee taste to the woman?',
    script: [{ speaker: 'woman', ko: '이 커피는 너무 써요. 설탕을 좀 넣고 싶어요.' }],
    scriptEn: 'This coffee is too bitter. I want to add some sugar.',
    choices: ['써요.', '달아요.', '짜요.', '셔요.'], correctChoiceId: 'a',
    explanation: '쓰다 is to be bitter: 써요. She wants sugar because the coffee isn’t sweet.',
  }),
  l({
    id: 'ch19-l002', conceptId: 'grammar.a-eo-boda-try',
    promptEn: 'Listen. How does the woman suggest cooking the potatoes today?',
    script: [{ speaker: 'man', ko: '지난주에는 감자를 삶았어요. 오늘은 어떻게 요리할까요?' }, { speaker: 'woman', ko: '오늘은 마늘을 넣고 볶아 보세요.' }],
    scriptEn: 'Man: Last week I boiled the potatoes. How shall I cook them today? Woman: Today, try stir-frying them with garlic.',
    choices: ['삶아요.', '볶아요.', '튀겨요.', '쪄요.'], correctChoiceId: 'b',
    explanation: '볶아 보세요 means “try stir-frying.” 삶다 (to boil) is what he did last week.',
  }),
  l({
    id: 'ch19-l003', conceptId: 'vocabulary.cooking-methods',
    promptEn: 'Listen. Which ingredient does the man still need?',
    script: [{ speaker: 'man', ko: '볶음밥을 만들려고 해요. 당근하고 계란은 있지만 양파가 없어요. 그래서 시장에 갈 거예요.' }],
    scriptEn: 'I’m going to make fried rice. I have carrots and eggs, but no onions. So I’m going to the market.',
    choices: ['당근', '계란', '양파', '소금'], correctChoiceId: 'c',
    explanation: '양파가 없어요: he has no onions. He already has 당근 (carrots) and 계란 (eggs).',
  }),
  l({
    id: 'ch19-l004', conceptId: 'grammar.a-eoseo-sequence',
    promptEn: 'Listen. What did the woman do with the bread she baked?',
    script: [{ speaker: 'woman', ko: '저는 토요일에 빵을 구워서 동생한테 줬어요.' }],
    scriptEn: 'On Saturday I baked bread and gave it to my younger sibling.',
    choices: ['가게에서 팔았어요.', '친구하고 먹었어요.', '회사에 가져갔어요.', '동생한테 줬어요.'], correctChoiceId: 'd',
    explanation: '구워서 links the two actions: she baked the bread, then gave that bread to her sibling.',
  }),
  l({
    id: 'ch19-l005', conceptId: 'grammar.a-eo-boda-try',
    promptEn: 'Listen to the suggestion. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '이 노래가 정말 좋아요. 한번 들어 보세요.' }],
    scriptEn: 'This song is really good. Give it a listen.',
    choices: ['네, 노래를 불렀어요.', '네, 들어 볼게요.', '아니요, 가수가 아니에요.', '아니요, 노래방에 없어요.'], correctChoiceId: 'b',
    explanation: '들어 보세요 (from 듣다) suggests trying the song, so 들어 볼게요, “I’ll give it a listen,” accepts it.',
  }),
  l({
    id: 'ch19-l006', conceptId: 'grammar.a-eoseo-sequence',
    promptEn: 'Listen. What does the man suggest for lunch?',
    script: [{ speaker: 'woman', ko: '점심을 어디에서 먹을까요?' }, { speaker: 'man', ko: '날씨가 좋아요. 김밥을 사서 공원에서 먹을까요?' }],
    scriptEn: 'Woman: Where shall we eat lunch? Man: The weather is nice. Shall we buy gimbap and eat it in the park?',
    choices: ['김밥을 사서 공원에서 먹어요.', '김밥을 만들어서 집에서 먹어요.', '식당에 가서 김밥을 먹어요.', '공원에 가서 운동해요.'], correctChoiceId: 'a',
    explanation: '사서 links buying the gimbap to eating it. He says to buy it, not make it, and to eat in the park.',
  }),
  l({
    id: 'ch19-l007', conceptId: 'culture.special-occasion-food',
    promptEn: 'Listen. What will the woman make for the holiday?',
    script: [{ speaker: 'woman', ko: '내일은 설날이에요. 그래서 시장에서 떡하고 소고기를 샀어요. 내일 아침에 떡국을 끓일 거예요.' }],
    scriptEn: 'Tomorrow is Lunar New Year. So I bought rice cakes and beef at the market. Tomorrow morning I’m going to make rice cake soup.',
    choices: ['미역국', '삼계탕', '된장찌개', '떡국'], correctChoiceId: 'd',
    explanation: '떡국, rice cake soup, is commonly shared at 설날, the Lunar New Year.',
  }),
  l({
    id: 'ch19-l008', conceptId: 'vocabulary.food-tastes',
    promptEn: 'Listen. What kind of food can’t the man eat?',
    script: [{ speaker: 'man', ko: '저는 매운 음식을 못 먹어요. 그래서 비빔밥에 고추장을 안 넣고 간장을 넣어요.' }],
    scriptEn: 'I can’t eat spicy food. So I put soy sauce in my bibimbap instead of red pepper paste.',
    choices: ['단 음식', '짠 음식', '매운 음식', '신 음식'], correctChoiceId: 'c',
    explanation: '맵다 becomes 매운 before a noun: 매운 음식 is spicy food. That is why he skips the red pepper paste.',
  }),
]
