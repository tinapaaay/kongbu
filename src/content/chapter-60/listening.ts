import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 60 (insurance for workers, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch60')

export const chapter60Listening: ListeningItem[] = [
  l({
    id: 'ch60-l001', conceptId: 'grammar.neun-barame',
    promptEn: 'Listen. Why was the man late?',
    script: [{ speaker: 'woman', ko: '왜 이렇게 늦었어요?' }, { speaker: 'man', ko: '미안해요. 지갑을 놓고 나오는 바람에 집에 다시 갔다 왔어요.' }],
    scriptEn: 'Woman: Why are you so late? Man: Sorry. I left my wallet behind, so I had to go back home.',
    choices: ['지갑을 놓고 와서', '늦잠을 자서', '버스를 놓쳐서', '길을 잃어서'], correctChoiceId: 'a',
    explanation: '지갑을 놓고 나오는 바람에: he left his wallet at home.',
  }),
  l({
    id: 'ch60-l002', conceptId: 'grammar.euryeomyeon',
    promptEn: 'Listen. How can the woman get a discount?',
    script: [{ speaker: 'woman', ko: '표를 싸게 사려면 어떻게 해야 돼요?' }, { speaker: 'man', ko: '인터넷으로 일주일 전에 사면 돼요.' }],
    scriptEn: 'Woman: What do I have to do to buy a ticket cheaply? Man: Buy it online a week ahead.',
    choices: ['두 장을 사요.', '아침에 가요.', '회원이 돼요.', '인터넷으로 미리 사요.'], correctChoiceId: 'd',
    explanation: '인터넷으로 일주일 전에 사면 돼요: buy it online in advance.',
  }),
  l({
    id: 'ch60-l003', conceptId: 'vocabulary.insurance-benefits',
    promptEn: 'Listen. Where is the man’s friend?',
    script: [{ speaker: 'woman', ko: '친구가 어디 아파요?' }, { speaker: 'man', ko: '네, 어제 허리를 다쳐서 지금 입원해 있어요.' }],
    scriptEn: 'Woman: Is your friend unwell? Man: Yes, they hurt their back yesterday and are in the hospital now.',
    choices: ['회사', '집', '병원', '고향'], correctChoiceId: 'c',
    explanation: '입원해 있어요: staying in the hospital.',
  }),
  l({
    id: 'ch60-l004', conceptId: 'vocabulary.worker-insurance',
    promptEn: 'Listen. What does the woman still need?',
    script: [{ speaker: 'man', ko: '신청서하고 신분증은 있으시네요. 진단서는요?' }, { speaker: 'woman', ko: '아, 그건 아직 없어요. 내일 병원에서 받아 올게요.' }],
    scriptEn: 'Man: You have the application form and your ID. What about the medical certificate? Woman: Oh, I don’t have that yet. I’ll get it from the hospital tomorrow.',
    choices: ['신분증', '진단서', '신청서', '통장'], correctChoiceId: 'b',
    explanation: '진단서는요? 아직 없어요: she still needs the medical certificate.',
  }),
  l({
    id: 'ch60-l005', conceptId: 'grammar.euryeomyeon',
    promptEn: 'Listen to the man. Choose the best reply.',
    script: [{ speaker: 'man', ko: '시청에 가려면 어떻게 가야 돼요?' }],
    scriptEn: 'How do I get to City Hall?',
    choices: ['시청은 아주 커요.', '어제 시청에 갔어요.', '저 앞에서 2호선을 타세요.', '시청에서 일하는 바람에요.'], correctChoiceId: 'c',
    explanation: 'The man wants directions, so tell him which subway line to take.',
  }),
  l({
    id: 'ch60-l006', conceptId: 'grammar.neun-barame',
    promptEn: 'Listen. What happened to the picnic?',
    script: [{ speaker: 'man', ko: '주말에 소풍은 재미있었어요?' }, { speaker: 'woman', ko: '아니요, 비가 갑자기 쏟아지는 바람에 금방 돌아왔어요.' }],
    scriptEn: 'Man: Was the picnic fun last weekend? Woman: No, it suddenly started pouring, so we came back soon.',
    choices: ['비 때문에 일찍 끝났어요.', '아주 재미있었어요.', '다음 주에 가요.', '사람이 안 왔어요.'], correctChoiceId: 'a',
    explanation: '비가 갑자기 쏟아지는 바람에 금방 돌아왔어요: rain ended it early.',
  }),
  l({
    id: 'ch60-l007', conceptId: 'vocabulary.insurance-benefits',
    promptEn: 'Listen. How much is the insurance premium each month?',
    script: [{ speaker: 'woman', ko: '보험료가 한 달에 얼마예요?' }, { speaker: 'man', ko: '삼만 원이에요. 다치면 보험금을 백만 원까지 받을 수 있어요.' }],
    scriptEn: 'Woman: How much is the premium each month? Man: 30,000 won. If you’re hurt, you can get up to one million won.',
    choices: ['만 원', '백만 원', '십만 원', '삼만 원'], correctChoiceId: 'd',
    explanation: '보험료 is what you pay: 삼만 원. 보험금 (백만 원) is what you receive.',
  }),
  l({
    id: 'ch60-l008', conceptId: 'culture.insurance-for-workers',
    promptEn: 'Listen. What insurance does the man ask about?',
    script: [{ speaker: 'man', ko: '고향에 돌아갈 때 비행기 표를 사야 되는데 도와주는 보험이 있어요?' }, { speaker: 'woman', ko: '네, 귀국비용보험이요. 처음 오셨을 때 가입하셨을 거예요.' }],
    scriptEn: 'Man: I have to buy a plane ticket when I go back home. Is there insurance that helps with that? Woman: Yes, Return Cost Insurance. You probably joined when you first came.',
    choices: ['건강보험', '귀국비용보험', '국민연금', '상해보험'], correctChoiceId: 'b',
    explanation: '귀국비용보험이요: insurance for the cost of going home.',
  }),
]
