import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch53')
const words1 = 'vocabulary.warning-signs'
const grammar1 = 'grammar.atdeoni'
const words2 = 'vocabulary.prohibition-signs'
const grammar2 = 'grammar.a-eo-itda'
const culture = 'culture.more-prohibition-signs'

/** Original draft practice; pending teacher review. */
export const chapter53Questions: Question[] = [
  make({
    id: 'ch53-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“미끄럽다”의 뜻을 고르십시오.',
    choices: ['to be hot', 'to be slippery', 'to be heavy', 'to be dark'], correctChoiceId: 'b',
    explanation: '미끄럽다 is to be slippery, like a wet floor or ice.',
  }),
  make({
    id: 'ch53-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“경고: 전기”의 뜻을 고르십시오.',
    choices: ['warning: electricity', 'warning: hot surface', 'warning: fall', 'warning: toxic substances'], correctChoiceId: 'a',
    explanation: '전기 is electricity. This sign tells you that you could get a shock.',
  }),
  make({
    id: 'ch53-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“경고: 독성 물질”의 뜻을 고르십시오.',
    choices: ['warning: falling objects', 'warning: obstacle on floor', 'warning: electricity', 'warning: toxic substances'], correctChoiceId: 'd',
    explanation: '독 is poison, so 독성 물질 is a toxic substance.',
  }),
  make({
    id: 'ch53-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '냄비가 아주 뜨거우니까 손을 (          ) 않게 조심하세요.' },
    choices: ['알리지', '취급하지', '데지', '미끄럽지'], correctChoiceId: 'c',
    explanation: '데다 is to get burned by something hot.',
  }),
  make({
    id: 'ch53-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '유리컵은 깨지기 쉬우니까 조심해서 (          ).' },
    choices: ['취급하세요', '미끄러우세요', '떨어지세요', '데세요'], correctChoiceId: 'a',
    explanation: '취급하다 is to handle something. Glass has to be handled with care.',
  }),
  make({
    id: 'ch53-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 저 표지는 무슨 뜻이에요?\n나: ‘경고: 낙하물’이에요. (          )' },
    choices: ['바닥에 물이 있어요.', '담배를 피우면 안 돼요.', '전기를 조심하세요.', '위에서 물건이 떨어질 수 있어요.'], correctChoiceId: 'd',
    explanation: '낙하물 is a falling object, so watch out for things from above.',
  }),
  make({
    id: 'ch53-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 창고에는 노란색 표지가 많습니다. 문 앞에는 지게차를 조심하라는 표지가 있습니다. 안쪽에는 불이 붙기 쉬운 물건이 있어서 인화 물질 표지가 있습니다. 새로 온 사람은 먼저 표지의 뜻을 배워야 합니다.' },
    choices: ['창고에는 표지가 없습니다.', '창고 안쪽에 불이 붙기 쉬운 것이 있습니다.', '문 앞에 인화 물질이 있습니다.', '새로 온 사람은 표지를 만듭니다.'], correctChoiceId: 'b',
    explanation: '안쪽에는 불이 붙기 쉬운 물건이 있어서: there are flammable things inside.',
  }),
  make({
    id: 'ch53-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '커피를 많이 (          ) 잠이 안 와요.' },
    choices: ['마시았더니', '마시자고', '마셨더니', '마실더니'], correctChoiceId: 'c',
    explanation: '마시 and 었 join, and then add 더니: 마셨더니.',
  }),
  make({
    id: 'ch53-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구에게 (          ) 바로 답장이 왔어요.' },
    choices: ['문자를 보냈더니', '문자를 보내었는더니', '문자를 보내겠더니', '문자를 보내면'], correctChoiceId: 'a',
    explanation: 'You sent the message, and then you got a result: 보냈더니.',
  }),
  make({
    id: 'ch53-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '라디오를 (          ) 제가 좋아하는 노래가 나왔어요.' },
    choices: ['듣었더니', '들었더니', '들았더니', '듣았더니'], correctChoiceId: 'b',
    explanation: 'ㄷ changes to ㄹ before 었: 들었더니.',
  }),
  make({
    id: 'ch53-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 그렇게 피곤해 보여요?\n나: (          )' },
    choices: ['피곤했더니 자세요.', '일찍 잤더니 피곤합시다.', '내일 갔더니 괜찮아요.', '어제 늦게까지 일했더니 피곤하네요.'], correctChoiceId: 'd',
    explanation: 'The person worked late, and the result is being tired: 일했더니.',
  }),
  make({
    id: 'ch53-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['운동했더니 같이 갑시다.', '집에 가았더니 아무도 없었어요.', '창문을 열었더니 시원해졌어요.', '밥을 먹었더니 드세요.'], correctChoiceId: 'c',
    explanation: '열었더니 시원해졌어요 is right: an action, and then a result. Don’t end with an order or a suggestion.',
  }),
  make({
    id: 'ch53-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“기대지 마시오”의 뜻을 고르십시오.',
    choices: ['no leaning', 'no smoking', 'do not touch', 'do not insert hand'], correctChoiceId: 'a',
    explanation: '기대다 is to lean on something, such as a door or a wall.',
  }),
  make({
    id: 'ch53-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“통로”의 뜻을 고르십시오.',
    choices: ['switch', 'passage', 'glove', 'lift'], correctChoiceId: 'b',
    explanation: '통로 is a passage: a place that people walk through.',
  }),
  make({
    id: 'ch53-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“만지지 마시오”의 뜻을 고르십시오.',
    choices: ['no thoroughfare', 'do not wear gloves', 'do not move the switch', 'do not touch'], correctChoiceId: 'd',
    explanation: '만지다 is to touch with your hand.',
  }),
  make({
    id: 'ch53-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '여기는 (          ) 구역이니까 담배는 밖에서 피우세요.' },
    choices: ['금연', '통로', '승객', '접근'], correctChoiceId: 'a',
    explanation: '금연 means no smoking.',
  }),
  make({
    id: 'ch53-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '공사 때문에 이 길로 (          ) 수 없어요. 다른 길로 가세요.' },
    choices: ['기댈', '착용할', '지나갈', '만질'], correctChoiceId: 'c',
    explanation: 'You can’t go through this road, so take another one: 지나가다.',
  }),
  make({
    id: 'ch53-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 짐이 무거운데 저 승강기를 타도 돼요?\n나: 아니요, 저건 (          )' },
    choices: ['사람이 타는 승강기예요.', '짐만 싣는 승강기예요. 사람은 타면 안 돼요.', '담배를 피우는 곳이에요.', '아주 빠르고 편해요.'], correctChoiceId: 'b',
    explanation: 'Some lifts carry only goods. The answer explains why people can’t ride.',
  }),
  make({
    id: 'ch53-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이 기계를 사용할 때는 장갑을 끼지 마세요. 장갑이 기계에 끼이면 손을 크게 다칠 수 있습니다. 기계가 움직일 때 안에 손을 넣지 마세요. 청소는 반드시 전원을 끈 후에 하세요.' },
    choices: ['장갑을 꼭 껴야 합니다.', '기계가 움직일 때 청소합니다.', '손을 넣어서 확인합니다.', '전원을 끈 후에 청소합니다.'], correctChoiceId: 'd',
    explanation: '청소는 반드시 전원을 끈 후에 하세요: clean only after turning off the power.',
  }),
  make({
    id: 'ch53-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '가게 문이 (          ) 있어서 들어갔어요.' },
    choices: ['열려', '열어', '열고', '열러'], correctChoiceId: 'a',
    explanation: '열리다 has no object, so use 열려 있다: the door is open.',
  }),
  make({
    id: 'ch53-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '학생들이 의자에 (          ) 있어요. 벌써 다 자리를 잡았어요.' },
    choices: ['앉어', '앉고', '앉아', '앉은'], correctChoiceId: 'c',
    explanation: 'They have already sat down and are seated now: 앉아 있어요.',
  }),
  make({
    id: 'ch53-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '동생이 다리를 다쳐서 병원에 (          ) 있어요.' },
    choices: ['입원하고', '입원해', '입원한', '입원하러'], correctChoiceId: 'b',
    explanation: '하다 becomes 해: 입원해 있어요 means being in the hospital now.',
  }),
  make({
    id: 'ch53-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 제 우산 못 봤어요?\n나: (          )' },
    choices: ['우산을 쓰세요.', '비가 와 있어요.', '우산이 떨어지고 싶어요.', '저기 의자 밑에 떨어져 있어요.'], correctChoiceId: 'd',
    explanation: '떨어져 있어요 describes where the umbrella is after it fell.',
  }),
  make({
    id: 'ch53-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['불이 켜져 있어요.', '창문을 열어 있어요.', '밥을 먹어 있어요.', '벽에 시계가 걸어 있어요.'], correctChoiceId: 'a',
    explanation: '켜져 있어요 is right. Verbs with an object can’t be used, so say 창문이 열려 있어요 and 시계가 걸려 있어요.',
  }),
  make({
    id: 'ch53-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기서 사진을 찍어도 될까요?\n나: 저기 표지를 보세요. (          )' },
    choices: ['달리기 금지예요.', '수영 금지예요.', '사진 촬영 금지예요.', '식음료 금지예요.'], correctChoiceId: 'c',
    explanation: '사진 촬영 금지 means no photos.',
  }),
  make({
    id: 'ch53-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '박물관에서는 지켜야 할 것이 많습니다. 음식을 먹거나 음료수를 마시면 안 됩니다. 전시된 물건은 만지지 마세요. 사진은 찍어도 되지만 플래시는 끄세요. 아이들이 뛰지 않게 해 주세요.' },
    choices: ['음료수는 마셔도 됩니다.', '사진을 찍을 수 있습니다.', '물건을 만져 볼 수 있습니다.', '아이들은 뛰어도 됩니다.'], correctChoiceId: 'b',
    explanation: '사진은 찍어도 되지만 플래시는 끄세요: photos are okay without a flash.',
  }),
  make({
    id: 'ch53-q027', conceptId: 'culture.more-prohibition-signs', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 노란색 삼각형 표지는 무슨 뜻이에요?\n나: (          )' },
    choices: ['들어가라는 뜻이에요.', '뛰어가라는 뜻이에요.', '조심하라는 뜻이에요.', '사진을 찍으라는 뜻이에요.'], correctChoiceId: 'c',
    explanation: 'A yellow triangle means be careful. A red circle with a line means don’t.',
  }),
  make({
    id: 'ch53-q028', conceptId: 'culture.more-prohibition-signs', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '공원 입구에 표지가 두 개 있습니다. 하나는 ‘수영 금지’이고 다른 하나는 ‘애견 금지’입니다. 저는 강아지와 산책하고 싶어서 다른 공원으로 갔습니다.' },
    choices: ['이 공원에서 수영할 수 있습니다.', '입구에 표지가 없습니다.', '저는 강아지와 이 공원에 들어갔습니다.', '이 공원에는 개를 데리고 갈 수 없습니다.'], correctChoiceId: 'd',
    explanation: '애견 금지 means no dogs, so the writer went to a different park.',
  }),
]
