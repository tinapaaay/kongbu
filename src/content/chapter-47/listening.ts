import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 47 (fishing and aquaculture, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch47')

export const chapter47Listening: ListeningItem[] = [
  l({
    id: 'ch47-l001', conceptId: 'grammar.giro-hada',
    promptEn: 'Listen. Where are they going to meet?',
    script: [{ speaker: 'man', ko: '내일 어디에서 만나기로 했어요?' }, { speaker: 'woman', ko: '지하철역 앞에서 만나기로 했어요. 두 시까지 오세요.' }],
    scriptEn: 'Man: Where did we agree to meet tomorrow? Woman: We’re meeting in front of the subway station. Come by two.',
    choices: ['회사 앞', '버스 정류장', '지하철역 앞', '식당 안'], correctChoiceId: 'c',
    explanation: '지하철역 앞에서 만나기로 했어요: in front of the subway station.',
  }),
  l({
    id: 'ch47-l002', conceptId: 'grammar.neun-dongane',
    promptEn: 'Listen. What did the woman do while the man was sleeping?',
    script: [{ speaker: 'man', ko: '제가 자는 동안 뭐 했어요?' }, { speaker: 'woman', ko: '시장에 가서 생선을 사 왔어요.' }],
    scriptEn: 'Man: What did you do while I was sleeping? Woman: I went to the market and bought some fish.',
    choices: ['시장에 갔다 왔어요.', '생선을 구웠어요.', '청소를 했어요.', '같이 잤어요.'], correctChoiceId: 'a',
    explanation: '시장에 가서 생선을 사 왔어요: she went to the market.',
  }),
  l({
    id: 'ch47-l003', conceptId: 'vocabulary.fishery-tools',
    promptEn: 'Listen. What is wrong with the net?',
    script: [{ speaker: 'woman', ko: '그물에 무슨 문제가 있어요?' }, { speaker: 'man', ko: '두 군데가 찢어져서 수선해야 돼요.' }],
    scriptEn: 'Woman: What’s wrong with the net? Man: It’s torn in two places, so it has to be mended.',
    choices: ['너무 무거워요.', '젖었어요.', '짧아요.', '찢어졌어요.'], correctChoiceId: 'd',
    explanation: '두 군데가 찢어져서: it is torn in two places.',
  }),
  l({
    id: 'ch47-l004', conceptId: 'vocabulary.aquaculture',
    promptEn: 'Listen. What does the man need to check?',
    script: [{ speaker: 'man', ko: '사장님, 물고기들이 힘이 없어 보여요.' }, { speaker: 'woman', ko: '산소가 부족한가 봐요. 산소 공급기를 확인해 주세요.' }],
    scriptEn: 'Man: Boss, the fish look weak. Woman: Maybe there isn’t enough oxygen. Please check the oxygen supply system.',
    choices: ['온도계', '산소 공급기', '사료', '그물'], correctChoiceId: 'b',
    explanation: '산소 공급기를 확인해 주세요: the oxygen supply system.',
  }),
  l({
    id: 'ch47-l005', conceptId: 'grammar.giro-hada',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '오늘 저녁에 뭐 해요?' }],
    scriptEn: 'What are you doing this evening?',
    choices: ['가족하고 외식하기로 했어요.', '저녁이 되기로 했어요.', '어제 영화를 봤어요.', '저녁은 보통 추워요.'], correctChoiceId: 'a',
    explanation: 'The question asks about plans. -기로 했어요 tells a plan that is already set.',
  }),
  l({
    id: 'ch47-l006', conceptId: 'grammar.neun-dongane',
    promptEn: 'Listen. What does the woman ask the man to do?',
    script: [{ speaker: 'woman', ko: '제가 전화하는 동안 손님께 커피 좀 드리세요.' }, { speaker: 'man', ko: '네, 알겠습니다.' }],
    scriptEn: 'Woman: Please give the guest some coffee while I’m on the phone. Man: Sure.',
    choices: ['전화를 받아요.', '손님을 기다려요.', '손님께 커피를 드려요.', '커피를 마셔요.'], correctChoiceId: 'c',
    explanation: '손님께 커피 좀 드리세요: give the guest some coffee.',
  }),
  l({
    id: 'ch47-l007', conceptId: 'vocabulary.aquaculture',
    promptEn: 'Listen. When does the feed expire?',
    script: [{ speaker: 'man', ko: '이 사료는 유통기한이 언제까지예요?' }, { speaker: 'woman', ko: '시월 삼십일까지예요. 다음 주까지 다 써야 돼요.' }],
    scriptEn: 'Man: What’s the expiration date on this feed? Woman: October 30. We have to use it all by next week.',
    choices: ['9월 30일', '10월 13일', '11월 30일', '10월 30일'], correctChoiceId: 'd',
    explanation: '시월 삼십일까지예요: October 30. October is 시월, not 십월.',
  }),
  l({
    id: 'ch47-l008', conceptId: 'culture.aquaculture-industry',
    promptEn: 'Listen. What does the woman’s family raise?',
    script: [{ speaker: 'man', ko: '부모님께서 무슨 일을 하세요?' }, { speaker: 'woman', ko: '바다에서 굴을 양식하세요. 겨울에 제일 바쁘세요.' }],
    scriptEn: 'Man: What do your parents do? Woman: They farm oysters in the sea. They’re busiest in winter.',
    choices: ['새우', '굴', '물고기', '미역'], correctChoiceId: 'b',
    explanation: '굴을 양식하세요: oysters.',
  }),
]
