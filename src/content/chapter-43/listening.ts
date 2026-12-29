import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 43 (building construction, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch43')

export const chapter43Listening: ListeningItem[] = [
  l({
    id: 'ch43-l001', conceptId: 'grammar.eul-tende',
    promptEn: 'Listen. What does the woman tell the man to do?',
    script: [{ speaker: 'man', ko: '지금 산책하러 갈까요?' }, { speaker: 'woman', ko: '밖이 어두울 텐데 내일 아침에 가세요.' }],
    scriptEn: 'Man: Shall I go for a walk now? Woman: It’s probably dark outside, so go tomorrow morning.',
    choices: ['지금 산책해요.', '내일 아침에 가요.', '불을 켜요.', '집에 빨리 와요.'], correctChoiceId: 'b',
    explanation: '내일 아침에 가세요: go tomorrow morning, because it is dark now.',
  }),
  l({
    id: 'ch43-l002', conceptId: 'grammar.eulgeolyo',
    promptEn: 'Listen. When does the woman think the shop opens?',
    script: [{ speaker: 'man', ko: '빵집이 몇 시에 문을 열어요?' }, { speaker: 'woman', ko: '글쎄요, 아마 여덟 시에 열걸요.' }],
    scriptEn: 'Man: What time does the bakery open? Woman: Well, it probably opens at eight.',
    choices: ['일곱 시', '아홉 시', '열 시', '여덟 시'], correctChoiceId: 'd',
    explanation: '아마 여덟 시에 열걸요: probably at eight.',
  }),
  l({
    id: 'ch43-l003', conceptId: 'vocabulary.rebar-concrete',
    promptEn: 'Listen. What does the man need more of?',
    script: [{ speaker: 'woman', ko: '재료는 다 있어요?' }, { speaker: 'man', ko: '시멘트하고 모래는 충분히 있는데 자갈이 부족해요.' }],
    scriptEn: 'Woman: Do you have all the materials? Man: There’s enough cement and sand, but there isn’t enough gravel.',
    choices: ['자갈', '모래', '시멘트', '물'], correctChoiceId: 'a',
    explanation: '자갈이 부족해요: gravel.',
  }),
  l({
    id: 'ch43-l004', conceptId: 'vocabulary.formwork',
    promptEn: 'Listen. What will be built here?',
    script: [{ speaker: 'man', ko: '여기에 뭘 지어요?' }, { speaker: 'woman', ko: '어린이 도서관을 지어요. 내년 봄에 완료할 거예요.' }],
    scriptEn: 'Man: What are they building here? Woman: They’re building a children’s library. It will be finished next spring.',
    choices: ['어린이 병원', '초등학교', '어린이 도서관', '아파트'], correctChoiceId: 'c',
    explanation: '어린이 도서관을 지어요: a children’s library.',
  }),
  l({
    id: 'ch43-l005', conceptId: 'grammar.eulgeolyo',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '우리 택시를 탈까요?' }],
    scriptEn: 'Shall we take a taxi?',
    choices: ['네, 어제 택시를 탔을걸요.', '지금은 길이 막힐걸요. 지하철을 탑시다.', '택시가 노란색일걸요.', '아니요, 저는 택시를 탈걸요.'], correctChoiceId: 'b',
    explanation: 'The reply guesses that the roads are busy and suggests the subway.',
  }),
  l({
    id: 'ch43-l006', conceptId: 'vocabulary.rebar-concrete',
    promptEn: 'Listen. Where is the man going?',
    script: [{ speaker: 'woman', ko: '어디 가요?' }, { speaker: 'man', ko: '창고에 장갑을 가지러 가요. 금방 다녀올게요.' }],
    scriptEn: 'Woman: Where are you going? Man: I’m going to the warehouse to get some gloves. I’ll be right back.',
    choices: ['사무실', '식당', '공사장', '창고'], correctChoiceId: 'd',
    explanation: '창고에 장갑을 가지러 가요: to the warehouse.',
  }),
  l({
    id: 'ch43-l007', conceptId: 'grammar.eul-tende',
    promptEn: 'Listen. Why does the man offer his umbrella?',
    script: [{ speaker: 'man', ko: '저녁에 비가 올 텐데 이 우산을 가져가세요.' }, { speaker: 'woman', ko: '고마워요. 내일 돌려줄게요.' }],
    scriptEn: 'Man: It will probably rain this evening, so take this umbrella. Woman: Thank you. I’ll give it back tomorrow.',
    choices: ['여자가 우산을 샀으니까', '지금 비가 오니까', '비가 올 것 같으니까', '우산이 두 개 있으니까'], correctChoiceId: 'c',
    explanation: '비가 올 텐데: he expects rain this evening.',
  }),
  l({
    id: 'ch43-l008', conceptId: 'culture.heavy-machinery',
    promptEn: 'Listen. What is the truck carrying?',
    script: [{ speaker: 'woman', ko: '저 덤프트럭은 뭘 싣고 가요?' }, { speaker: 'man', ko: '공사장에서 나온 흙을 싣고 가요.' }],
    scriptEn: 'Woman: What is that dump truck carrying? Man: It’s carrying soil from the construction site.',
    choices: ['흙', '철근', '콘크리트', '사람'], correctChoiceId: 'a',
    explanation: '공사장에서 나온 흙을 싣고 가요: soil from the site.',
  }),
]
