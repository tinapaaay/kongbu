import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch47')
const words1 = 'vocabulary.fishery-tools'
const grammar1 = 'grammar.neun-dongane'
const words2 = 'vocabulary.aquaculture'
const grammar2 = 'grammar.giro-hada'
const culture = 'culture.aquaculture-industry'

/** Original draft practice; pending teacher review. */
export const chapter47Questions: Question[] = [
  make({
    id: 'ch47-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“그물”의 뜻을 고르십시오.',
    choices: ['fishing net', 'rope', 'basket', 'anchor'], correctChoiceId: 'a',
    explanation: '그물 is a net for catching fish.',
  }),
  make({
    id: 'ch47-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“찢어지다”의 뜻을 고르십시오.',
    choices: ['to be shaken', 'to be dried', 'to be torn', 'to be pulled'], correctChoiceId: 'c',
    explanation: '찢어지다 is to be torn, like paper or cloth.',
  }),
  make({
    id: 'ch47-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“갑판”의 뜻을 고르십시오.',
    choices: ['buoy', 'deck', 'hook', 'fish trap'], correctChoiceId: 'b',
    explanation: '갑판 is the deck of a ship: the flat floor outside.',
  }),
  make({
    id: 'ch47-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '시장에서 과일을 사서 (          )에 담았어요.' },
    choices: ['닻', '부표', '바늘대', '바구니'], correctChoiceId: 'd',
    explanation: 'You carry fruit in a basket: 바구니.',
  }),
  make({
    id: 'ch47-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '버스가 갑자기 멈춰서 몸이 많이 (          ).' },
    choices: ['흔들렸어요', '수선했어요', '말렸어요', '찢어졌어요'], correctChoiceId: 'a',
    explanation: 'When a bus stops suddenly, your body shakes: 흔들리다.',
  }),
  make({
    id: 'ch47-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 바지가 너무 길어요.\n나: 그럼 옷 가게 옆 (          )에 맡기세요.' },
    choices: ['세탁기', '양식장', '수선집', '과수원'], correctChoiceId: 'c',
    explanation: '수선하다 is to mend or alter. A 수선집 is a shop that does it for clothes.',
  }),
  make({
    id: 'ch47-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '통발로 물고기를 잡는 방법은 쉽습니다. 통발 안에 먹이를 넣고 물속에 놓습니다. 물고기는 들어올 수 있지만 나갈 수 없습니다. 다음 날 아침에 통발을 끌어 올리면 됩니다.' },
    choices: ['통발에 먹이를 넣지 않습니다.', '다음 날 통발을 끌어 올립니다.', '물고기가 쉽게 나갑니다.', '통발은 배 위에 놓습니다.'], correctChoiceId: 'b',
    explanation: '다음 날 아침에 통발을 끌어 올리면 됩니다: pull it up the next morning.',
  }),
  make({
    id: 'ch47-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구를 (          ) 동안에 책을 읽었어요.' },
    choices: ['기다린', '기다리는', '기다릴', '기다려'], correctChoiceId: 'b',
    explanation: 'Add 는 to the stem before 동안에: 기다리는 동안에.',
  }),
  make({
    id: 'ch47-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '엄마가 케이크를 (          ) 동안에 저는 상을 차렸어요.' },
    choices: ['만들는', '만들', '만든는', '만드는'], correctChoiceId: 'd',
    explanation: '만들다 ends in ㄹ. ㄹ drops before 는: 만드는 동안에.',
  }),
  make({
    id: 'ch47-q010', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 동안에 고향에 다녀왔어요.' },
    choices: ['휴가', '휴가는', '휴가하는', '휴가인'], correctChoiceId: 'a',
    explanation: '휴가 is a noun, so just add 동안에: 휴가 동안에.',
  }),
  make({
    id: 'ch47-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저는 지금 채소를 썰어야 돼요.\n나: 그래요? (          )' },
    choices: ['채소를 썰면서 제가 고기를 구울게요.', '채소를 썬 동안에 먹었어요.', '그럼 채소를 써는 동안 저는 고기를 구울게요.', '그럼 동안에 고기를 구울게요.'], correctChoiceId: 'c',
    explanation: 'Two people do two things at the same time, so use -는 동안.',
  }),
  make({
    id: 'ch47-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['여행한 동안 사진을 찍었어요.', '제가 샤워하는 동안 전화가 왔어요.', '비가 오면서 우리는 집에 있었어요.', '공부하기 동안 음악을 들어요.'], correctChoiceId: 'b',
    explanation: '샤워하는 동안 is right. The others should be 여행하는 동안, 비가 오는 동안, and 공부하는 동안.',
  }),
  make({
    id: 'ch47-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“온도계”의 뜻을 고르십시오.',
    choices: ['pump', 'tank', 'basket', 'thermometer'], correctChoiceId: 'd',
    explanation: '온도계 shows the temperature. 온도 is temperature.',
  }),
  make({
    id: 'ch47-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“보고하다”의 뜻을 고르십시오.',
    choices: ['to report', 'to add', 'to sort', 'to feed'], correctChoiceId: 'a',
    explanation: '보고하다 is to report something, for example to a boss.',
  }),
  make({
    id: 'ch47-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“예비용”의 뜻을 고르십시오.',
    choices: ['broken', 'tangled', 'spare', 'folded'], correctChoiceId: 'c',
    explanation: '예비용 is something extra that you keep in case you need it.',
  }),
  make({
    id: 'ch47-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 우유는 (          )이 지났으니까 마시지 마세요.' },
    choices: ['수조', '유통기한', '산소', '양식장'], correctChoiceId: 'b',
    explanation: 'Old milk is past its expiration date: 유통기한이 지나다.',
  }),
  make({
    id: 'ch47-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이어폰 줄이 자꾸 (          ).\n나: 그럼 줄이 없는 것을 사세요.' },
    choices: ['추가해요', '대비해요', '보고해요', '꼬여요'], correctChoiceId: 'd',
    explanation: 'A long cord gets tangled: 꼬이다.',
  }),
  make({
    id: 'ch47-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 라면에 뭘 더 넣을까요?\n나: 치즈를 (          ). 더 맛있어요.' },
    choices: ['추가해 보세요', '선별해 보세요', '접혀 보세요', '측정해 보세요'], correctChoiceId: 'a',
    explanation: 'Putting in something more is 추가하다.',
  }),
  make({
    id: 'ch47-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '양식장에서는 매일 아침 온도계로 물의 온도를 확인합니다. 온도가 너무 높으면 물고기가 병에 걸릴 수 있습니다. 그다음에 사료를 줍니다. 문제가 있으면 사장님께 바로 보고해야 합니다.' },
    choices: ['일주일에 한 번 온도를 확인합니다.', '물이 뜨거우면 물고기에게 좋습니다.', '문제가 있으면 사장님께 말해야 합니다.', '사료를 준 후에 온도를 확인합니다.'], correctChoiceId: 'c',
    explanation: '문제가 있으면 사장님께 바로 보고해야 합니다: report problems to the boss right away.',
  }),
  make({
    id: 'ch47-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우리는 다음 달에 (          ) 했어요.' },
    choices: ['결혼하는 것', '결혼하기로', '결혼할로', '결혼해로'], correctChoiceId: 'b',
    explanation: 'Add 기로 to the stem: 결혼하기로 했어요.',
  }),
  make({
    id: 'ch47-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '건강 때문에 커피를 (          ) 했어요.' },
    choices: ['마시기로 안', '안 마신기로', '마시지 말기로는', '마시지 않기로'], correctChoiceId: 'd',
    explanation: 'A decision not to do something is -지 않기로 하다: 마시지 않기로 했어요.',
  }),
  make({
    id: 'ch47-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '동생하고 같이 음악을 (          ) 했어요.' },
    choices: ['듣기로', '들기로', '들으기로', '들으로'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣기로 했어요.',
  }),
  make({
    id: 'ch47-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회식 장소를 정했어요?\n나: (          )' },
    choices: ['네, 회식을 좋아하기로 해요.', '아니요, 어제 회식했어요.', '네, 회사 앞 고깃집에서 하기로 했어요.', '회식은 재미있어요.'], correctChoiceId: 'c',
    explanation: 'The question asks if the place is decided. -기로 했어요 gives the decision.',
  }),
  make({
    id: 'ch47-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['내일 비가 오기로 했어요.', '내일부터 일찍 일어나기로 했어요.', '친구가 보고 싶기로 했어요.', '어제 만났기로 했어요.'], correctChoiceId: 'b',
    explanation: '일어나기로 했어요 is right. You can’t decide the weather or a feeling, and the past goes only on 하다.',
  }),
  make({
    id: 'ch47-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 고향은 바다 근처입니다. 마을 사람들은 굴과 김을 양식합니다. 겨울에는 굴을 따야 해서 모두 바쁩니다. 요즘은 센서로 바닷물의 온도를 확인해서 일이 조금 편해졌습니다.' },
    choices: ['고향이 산에 있습니다.', '굴은 여름에 땁니다.', '마을에서 소를 키웁니다.', '센서로 바닷물 온도를 봅니다.'], correctChoiceId: 'd',
    explanation: '센서로 바닷물의 온도를 확인해서: sensors check the temperature of the sea.',
  }),
  make({
    id: 'ch47-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 배에서 일할 때 뭘 꼭 입어야 해요?\n나: (          )' },
    choices: ['구명조끼를 꼭 입어야 해요.', '수영복을 입어야 해요.', '한복을 입으면 돼요.', '아무것도 안 입어도 돼요.'], correctChoiceId: 'a',
    explanation: 'A life jacket keeps you safe if you fall into the water.',
  }),
  make({
    id: 'ch47-q027', conceptId: 'culture.aquaculture-industry', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국은 왜 양식업을 많이 해요?\n나: (          )' },
    choices: ['바다가 없어서 그래요.', '사람들이 해산물을 싫어해요.', '세 면이 바다라서 하기 좋아요.', '산에서만 할 수 있어요.'], correctChoiceId: 'c',
    explanation: 'Korea has sea on three sides (세 면이 바다), which suits raising fish, shellfish and seaweed.',
  }),
  make({
    id: 'ch47-q028', conceptId: 'culture.aquaculture-industry', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오늘 양식장에서 동료와 같이 새우의 상태를 확인했습니다. 갑자기 산소가 부족하다는 알림이 왔습니다. 저는 바로 반장님께 보고했습니다. 반장님이 산소 공급기를 고쳐서 새우는 괜찮습니다.' },
    choices: ['저는 혼자 일했습니다.', '산소가 너무 많았습니다.', '반장님께 말하지 않았습니다.', '새우는 괜찮습니다.'], correctChoiceId: 'd',
    explanation: 'The alert was about low oxygen (산소가 부족하다). It was reported and fixed quickly, so the shrimp are fine.',
  }),
]
