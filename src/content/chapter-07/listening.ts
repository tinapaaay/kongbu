import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 7 (Seasons and the Weather). Original scripts using only grammar taught through
 * Chapter 7; none reuse the book's dialogues or its p.119 listening items. Read aloud by the device's own Korean
 * voice. All draft.
 */
const l = listeningMaker('ch7')

export const chapter7Listening: ListeningItem[] = [
  l({
    id: 'ch7-l001', conceptId: 'vocabulary.seasons',
    promptEn: 'Listen. Which season does the man like?',
    script: [{ speaker: 'man', ko: '저는 겨울이 정말 좋아요. 눈이 많이 와요.' }],
    scriptEn: 'I really like winter. It snows a lot.',
    choices: ['Winter', 'Spring', 'Summer', 'Fall'], correctChoiceId: 'a',
    explanation: '겨울 is winter, and 눈이 많이 와요 (it snows a lot) fits it.',
  }),
  l({
    id: 'ch7-l002', conceptId: 'vocabulary.weather',
    promptEn: 'Listen. What is the weather like now?',
    script: [
      { speaker: 'man', ko: '지금 날씨가 어때요?' },
      { speaker: 'woman', ko: '눈이 많이 와요. 정말 추워요.' },
    ],
    scriptEn: 'Man: How is the weather now? Woman: It’s snowing a lot. It’s really cold.',
    choices: ['It’s raining', 'It’s snowing', 'It’s windy', 'It’s clear'], correctChoiceId: 'b',
    explanation: '눈이 와요 means it’s snowing. Rain would be 비가 와요.',
  }),
  l({
    id: 'ch7-l003', conceptId: 'grammar.an-negation',
    promptEn: 'Listen. What does the woman do on Sunday?',
    script: [{ speaker: 'woman', ko: '일요일에는 청소 안 해요. 친구를 만나요.' }],
    scriptEn: 'On Sundays I don’t clean. I meet a friend.',
    choices: ['She cleans', 'She works', 'She meets a friend', 'She studies'], correctChoiceId: 'c',
    explanation: '청소 안 해요 means she doesn’t clean; 친구를 만나요 is what she does.',
  }),
  l({
    id: 'ch7-l004', conceptId: 'grammar.b-irregular',
    promptEn: 'Listen. How was the weather yesterday?',
    script: [{ speaker: 'man', ko: '어제는 정말 더웠어요. 오늘은 시원해요.' }],
    scriptEn: 'Yesterday was really hot. Today it’s cool.',
    choices: ['Cool', 'Cold', 'Warm', 'Hot'], correctChoiceId: 'd',
    explanation: '더웠어요 is the past of 덥다 (to be hot). Cool is today: 시원해요.',
  }),
  l({
    id: 'ch7-l005', conceptId: 'vocabulary.weather',
    promptEn: 'Listen. What is the weather like in the afternoon?',
    script: [{ speaker: 'woman', ko: '아침에는 흐렸어요. 오후에는 날씨가 맑아요.' }],
    scriptEn: 'It was cloudy in the morning. In the afternoon the weather is clear.',
    choices: ['Cloudy', 'Clear', 'Rainy', 'Snowy'], correctChoiceId: 'b',
    explanation: '맑아요 is clear. Cloudy (흐렸어요) was the morning.',
  }),
  l({
    id: 'ch7-l006', conceptId: 'vocabulary.degree-words',
    promptEn: 'Listen. Is it cold today?',
    script: [
      { speaker: 'man', ko: '오늘 추워요?' },
      { speaker: 'woman', ko: '아니요, 별로 안 추워요.' },
    ],
    scriptEn: 'Man: Is it cold today? Woman: No, it isn’t really cold.',
    choices: ['Not really', 'Yes, very cold', 'Yes, a little', 'It’s too cold to go out'], correctChoiceId: 'a',
    explanation: '별로 안 추워요 means it isn’t really cold.',
  }),
  l({
    id: 'ch7-l007', conceptId: 'vocabulary.describing-words',
    promptEn: 'Listen. Why doesn’t the man drink the milk now?',
    script: [{ speaker: 'man', ko: '우유가 너무 차가워요. 지금 안 마셔요.' }],
    scriptEn: 'The milk is too cold. I won’t drink it now.',
    choices: ['It’s too hot', 'It isn’t his', 'He isn’t thirsty', 'It’s too cold'], correctChoiceId: 'd',
    explanation: '너무 차가워요 means it’s too cold. 차갑다 is cold for things, like drinks.',
  }),
  l({
    id: 'ch7-l008', conceptId: 'culture.korean-seasons',
    promptEn: 'Listen. In which season does Korea’s rainy season come?',
    script: [{ speaker: 'woman', ko: '한국은 여름에 장마가 와요. 비가 많이 와요.' }],
    scriptEn: 'In Korea the rainy season comes in summer. It rains a lot.',
    choices: ['In spring', 'In winter', 'In summer', 'In fall'], correctChoiceId: 'c',
    explanation: '장마 is the rainy season, and 여름에 says it comes in summer.',
  }),
]
