import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch55')
const words1 = 'vocabulary.safety-equipment'
const grammar1 = 'grammar.neun-daero'
const words2 = 'vocabulary.hygiene-equipment'
const grammar2 = 'grammar.eul-tenikka'
const culture = 'culture.mandatory-signs'

/** Original draft practice; pending teacher review. */
export const chapter55Questions: Question[] = [
  make({
    id: 'ch55-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“안전화”의 뜻을 고르십시오.',
    choices: ['safety gloves', 'work clothes', 'earplugs', 'safety shoes'], correctChoiceId: 'd',
    explanation: '화 at the end means shoes, as in 운동화. 안전화 is safety shoes.',
  }),
  make({
    id: 'ch55-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“보안경”의 뜻을 고르십시오.',
    choices: ['gas mask', 'safety goggles', 'safety helmet', 'welding face shield'], correctChoiceId: 'b',
    explanation: '보안경 is safety goggles. 안경 is glasses.',
  }),
  make({
    id: 'ch55-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“방진 마스크”의 뜻을 고르십시오.',
    choices: ['dust mask', 'air supply mask', 'gas mask', 'face shield'], correctChoiceId: 'a',
    explanation: '진 means dust, so 방진 마스크 keeps out dust.',
  }),
  make({
    id: 'ch55-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '발을 다치지 않게 (          )를 신으세요.' },
    choices: ['안전모', '보안경', '안전화', '귀마개'], correctChoiceId: 'c',
    explanation: '신다 is used for shoes, and 안전화 is safety shoes.',
  }),
  make({
    id: 'ch55-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '회의는 계획대로 (          ).' },
    choices: ['진행됩니다', '신습니다', '씻습니다', '벗습니다'], correctChoiceId: 'a',
    explanation: 'A meeting proceeds as planned: 진행되다.',
  }),
  make({
    id: 'ch55-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 나무를 자르면 먼지가 눈에 들어가요.\n나: 그럼 (          )' },
    choices: ['귀덮개를 하세요.', '안전화를 신으세요.', '안전대를 매세요.', '보안경을 쓰세요.'], correctChoiceId: 'd',
    explanation: 'Goggles keep dust out of your eyes: 보안경을 쓰다.',
  }),
  make({
    id: 'ch55-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '보호구는 하는 일에 따라 다릅니다. 시끄러운 곳에서는 귀마개나 귀덮개를 합니다. 용접할 때는 얼굴과 눈을 보호하기 위해 용접면을 씁니다. 보호구가 낡으면 새것으로 바꿔야 합니다.' },
    choices: ['모든 일에 같은 보호구를 씁니다.', '낡은 보호구는 바꿔야 합니다.', '용접면은 귀를 보호합니다.', '시끄러운 곳에서 용접면을 씁니다.'], correctChoiceId: 'b',
    explanation: '보호구가 낡으면 새것으로 바꿔야 합니다: replace old gear.',
  }),
  make({
    id: 'ch55-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제가 (          ) 대로 따라 하세요.' },
    choices: ['해', '할', '하는', '했는'], correctChoiceId: 'c',
    explanation: 'The speaker is doing it now, so use 하는 대로.',
  }),
  make({
    id: 'ch55-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '뉴스에서 (          ) 대로 비가 왔어요.' },
    choices: ['들은', '듣은', '듣는은', '들'], correctChoiceId: 'a',
    explanation: 'ㄷ changes to ㄹ before 은: 들은 대로.',
  }),
  make({
    id: 'ch55-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          ) 만들었더니 아주 맛있었어요.' },
    choices: ['요리책은 대로', '요리책하는 대로', '요리책을 대로', '요리책대로'], correctChoiceId: 'd',
    explanation: '요리책 is a noun, so just add 대로 with no space: 요리책대로.',
  }),
  make({
    id: 'ch55-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 약은 어떻게 먹어야 해요?\n나: (          )' },
    choices: ['약국이 멀어요.', '의사 선생님이 말한 대로 드세요.', '약을 먹을 대로 하세요.', '약을 좋아하세요?'], correctChoiceId: 'b',
    explanation: '말한 대로 means exactly as the doctor said.',
  }),
  make({
    id: 'ch55-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['생각한 대로 시험이 어려웠어요.', '배우은 대로 했어요.', '선생님 말씀하고 대로 하세요.', '보는은 대로 그렸어요.'], correctChoiceId: 'a',
    explanation: '생각한 대로 is right. The others should be 배운 대로, 말씀하신 대로, and 본 대로.',
  }),
  make({
    id: 'ch55-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“구명조끼”의 뜻을 고르십시오.',
    choices: ['knee pad', 'sanitary hat', 'life jacket', 'waterproof apron'], correctChoiceId: 'c',
    explanation: '구명 means saving a life. 구명조끼 is a life jacket.',
  }),
  make({
    id: 'ch55-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“평소”의 뜻을 고르십시오.',
    choices: ['usual', 'heat', 'special', 'careful'], correctChoiceId: 'a',
    explanation: '평소 is the usual time or the way things usually are.',
  }),
  make({
    id: 'ch55-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“화상을 입다”의 뜻을 고르십시오.',
    choices: ['to get wet', 'to get cut', 'to fall down', 'to get burned'], correctChoiceId: 'd',
    explanation: '화상 is a burn, so 화상을 입다 is to get burned.',
  }),
  make({
    id: 'ch55-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오븐에서 빵을 꺼낼 때는 (          )을 끼세요.' },
    choices: ['위생모', '오븐 장갑', '방열두건', '무릎보호대'], correctChoiceId: 'b',
    explanation: 'Oven mitts keep your hands from getting burned: 오븐 장갑을 끼다.',
  }),
  make({
    id: 'ch55-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '설거지할 때 옷이 젖지 않게 (          )를 하세요.' },
    choices: ['절연 장화', '귀덮개', '방수 앞치마', 'LED 램프'], correctChoiceId: 'c',
    explanation: '방수 means waterproof. A waterproof apron keeps your clothes dry.',
  }),
  make({
    id: 'ch55-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 바닥에 앉아서 일했더니 무릎이 아파요.\n나: (          )' },
    choices: ['무릎보호대를 해 보세요.', '위생모를 쓰세요.', '방열상의를 입으세요.', '오븐 장갑을 끼세요.'], correctChoiceId: 'a',
    explanation: 'Knee pads protect your knees: 무릎보호대.',
  }),
  make({
    id: 'ch55-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 김밥 공장에서 일합니다. 작업장에 들어가기 전에 위생복을 입고 위생모를 씁니다. 손을 삼십 초 이상 씻은 후에 위생장갑을 낍니다. 반지와 시계는 모두 빼야 합니다.' },
    choices: ['반지를 껴도 됩니다.', '위생장갑을 끼고 손을 씻습니다.', '작업장 안에서 옷을 갈아입습니다.', '시계를 하고 일할 수 없습니다.'], correctChoiceId: 'd',
    explanation: '반지와 시계는 모두 빼야 합니다: rings and watches must come off.',
  }),
  make({
    id: 'ch55-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제가 설거지를 (          ) 좀 쉬세요.' },
    choices: ['해 테니까', '할 테니까', '한 테니까', '하는 테니까'], correctChoiceId: 'b',
    explanation: '하 ends in a vowel, so add ㄹ 테니까: 할 테니까.',
  }),
  make({
    id: 'ch55-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖이 (          ) 장갑을 끼고 나가세요.' },
    choices: ['추울 테니까', '춥을 테니까', '추운 테니까', '추워 테니까'], correctChoiceId: 'a',
    explanation: 'ㅂ changes to 우, and then add ㄹ: 추울 테니까.',
  }),
  make({
    id: 'ch55-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제가 케이크를 (          ) 민수 씨는 음료수를 준비하세요.' },
    choices: ['만들을 테니까', '만드는 테니까', '만들 테니까', '만든 테니까'], correctChoiceId: 'c',
    explanation: '만들다 ends in ㄹ, so there is no extra 을: 만들 테니까.',
  }),
  make({
    id: 'ch55-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 짐이 많아서 혼자 들고 갈 수 없어요.\n나: (          )' },
    choices: ['혼자 갈 테니까 무거워요.', '짐이 많을 테니까 좋아요.', '어제 도왔을 테니까요.', '제가 도와줄 테니까 걱정하지 마세요.'], correctChoiceId: 'd',
    explanation: '도와줄 테니까 offers help, and then the speaker says not to worry.',
  }),
  make({
    id: 'ch55-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['어제 아플 테니까 못 갔어요.', '제가 기다릴 테니까 천천히 오세요.', '비가 온 테니까 우산을 쓰세요.', '먹 테니까 주세요.'], correctChoiceId: 'b',
    explanation: '기다릴 테니까 is right. For a reason in the past, use 아파서, and the other two need 올 and 먹을.',
  }),
  make({
    id: 'ch55-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 문 앞에 파란색 표지가 있는데 무슨 뜻이에요?\n나: ‘손을 씻으시오’예요. (          )' },
    choices: ['손을 넣으면 안 돼요.', '손을 다칠 수 있어요.', '들어가기 전에 손을 씻으세요.', '손을 흔드세요.'], correctChoiceId: 'c',
    explanation: 'A blue sign tells you what you must do: wash your hands.',
  }),
  make({
    id: 'ch55-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '표지의 색깔은 중요합니다. 파란색은 꼭 해야 하는 일을 알려 줍니다. 빨간색은 하면 안 되는 일을 알려 줍니다. 노란색은 조심하라는 뜻입니다. 글자를 몰라도 색깔을 보면 뜻을 조금 알 수 있습니다.' },
    choices: ['색깔은 뜻이 없습니다.', '빨간색 표지는 조심하라는 뜻입니다.', '노란색 표지는 해도 되는 일입니다.', '파란색 표지는 해야 하는 일입니다.'], correctChoiceId: 'd',
    explanation: '파란색은 꼭 해야 하는 일을 알려 줍니다: blue signs show what you must do.',
  }),
  make({
    id: 'ch55-q027', conceptId: 'culture.mandatory-signs', format: 'vocabulary', difficulty: 1,
    prompt: '‘안전모를 착용하시오’와 뜻이 같은 것을 고르십시오.',
    choices: ['안전모를 벗으세요.', '안전모를 쓰지 마세요.', '안전모를 쓰세요.', '안전모를 사세요.'], correctChoiceId: 'c',
    explanation: '착용하다 is a formal word for wearing, and -(으)시오 is the order used on signs. In speech: 안전모를 쓰세요.',
  }),
  make({
    id: 'ch55-q028', conceptId: 'culture.mandatory-signs', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '계단 옆에 ‘손잡이를 사용하시오’라는 파란색 표지가 있습니다. 어제 한 동료가 손잡이를 잡지 않고 내려가다가 넘어졌습니다. 다행히 많이 다치지 않았습니다. 이제는 모두 손잡이를 잡습니다.' },
    choices: ['표지는 빨간색입니다.', '동료는 손잡이를 잡고 있었습니다.', '동료가 많이 다쳤습니다.', '지금은 모두 손잡이를 잡습니다.'], correctChoiceId: 'd',
    explanation: '이제는 모두 손잡이를 잡습니다: now everyone uses the handrail, as the blue sign says.',
  }),
]
