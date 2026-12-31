import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch42')
const words1 = 'vocabulary.furniture-preparation'
const grammar1 = 'grammar.eulkka-bwa'
const words2 = 'vocabulary.sanding-painting'
const grammar2 = 'grammar.neunyago-hada'
const culture = 'culture.built-in-furniture'

/** Original draft practice; pending teacher review. */
export const chapter42Questions: Question[] = [
  make({
    id: 'ch42-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“두께”의 뜻을 고르십시오.',
    choices: ['width', 'thickness', 'length', 'inch'], correctChoiceId: 'b',
    explanation: '두께 is thickness: how thick something is.',
  }),
  make({
    id: 'ch42-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“메모하다”의 뜻을 고르십시오.',
    choices: ['to sand', 'to measure', 'to dry', 'to take notes'], correctChoiceId: 'd',
    explanation: '메모하다 is to write a short note so that you don’t forget.',
  }),
  make({
    id: 'ch42-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“클램프”의 뜻을 고르십시오.',
    choices: ['clamp', 'chisel', 'plane', 'table saw'], correctChoiceId: 'a',
    explanation: '클램프 is a clamp. It holds wood still while you work.',
  }),
  make({
    id: 'ch42-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 길은 (          )이 좁아서 차가 한 대만 지나갈 수 있어요.' },
    choices: ['길이', '무게', '폭', '두께'], correctChoiceId: 'c',
    explanation: 'How wide a road is from side to side is its width: 폭.',
  }),
  make({
    id: 'ch42-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 우표 주세요.\n나: 얼마(          ) 드릴까요?\n가: 천 원짜리로 주세요.' },
    choices: ['까지', '짜리', '마다', '부터'], correctChoiceId: 'b',
    explanation: '-짜리 comes after a price to show how much something is worth: 얼마짜리.',
  }),
  make({
    id: 'ch42-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전화번호를 자꾸 잊어버려요.\n나: 그럼 수첩에 (          ).' },
    choices: ['고정하세요', '자르세요', '말리세요', '메모하세요'], correctChoiceId: 'd',
    explanation: 'Writing something down helps you remember: 메모하다.',
  }),
  make({
    id: 'ch42-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '책장을 만들 목재를 주문하려고 합니다. 길이는 120cm, 폭은 30cm, 두께는 2cm입니다. 이런 목재가 여섯 개 필요합니다. 다음 주 월요일까지 받고 싶습니다.' },
    choices: ['책장을 주문했습니다.', '목재의 폭은 120cm입니다.', '목재 여섯 개가 필요합니다.', '오늘 목재를 받아야 합니다.'], correctChoiceId: 'c',
    explanation: '이런 목재가 여섯 개 필요합니다: six pieces of wood.',
  }),
  make({
    id: 'ch42-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '기차를 (          ) 일찍 출발했어요.' },
    choices: ['놓칠까 봐', '놓치을까 봐', '놓치까 봐', '놓쳐까 봐'], correctChoiceId: 'a',
    explanation: '놓치다 ends in a vowel, so add ㄹ까 봐: 놓칠까 봐.',
  }),
  make({
    id: 'ch42-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '날씨가 (          ) 두꺼운 옷을 가져왔어요.' },
    choices: ['춥을까 봐', '추울까 봐', '추을까 봐', '추워까 봐'], correctChoiceId: 'b',
    explanation: 'ㅂ changes to 우 before 으: 추울까 봐.',
  }),
  make({
    id: 'ch42-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '음악 소리가 너무 커서 이웃집에서 싫어(          ) 소리를 줄였어요.' },
    choices: ['하을까 봐', '하까 봐', '해까 봐', '할까 봐'], correctChoiceId: 'd',
    explanation: '싫어하다 ends in a vowel, so add ㄹ까 봐: 싫어할까 봐.',
  }),
  make({
    id: 'ch42-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 음식을 이렇게 많이 했어요?\n나: (          )' },
    choices: ['음식이 맛있을까 봐 많이 했어요.', '어제 많이 먹었어요.', '손님이 많이 오는데 부족할까 봐서요.', '저는 요리를 못해요.'], correctChoiceId: 'c',
    explanation: 'The worry is that there won’t be enough food for the guests: 부족할까 봐.',
  }),
  make({
    id: 'ch42-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['잊어버릴까 봐 달력에 썼어요.', '합격할까 봐 기뻐요.', '늦으까 봐 뛰어갔어요.', '비가 올까 봐 우산을 가져가세요.'], correctChoiceId: 'a',
    explanation: '잊어버릴까 봐 is right. Passing a test is not a worry, 늦다 becomes 늦을까 봐, and this pattern doesn’t go with an order.',
  }),
  make({
    id: 'ch42-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“붓”의 뜻을 고르십시오.',
    choices: ['roller', 'paint', 'sandpaper', 'brush'], correctChoiceId: 'd',
    explanation: '붓 is a brush for painting or writing.',
  }),
  make({
    id: 'ch42-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“사포”의 뜻을 고르십시오.',
    choices: ['sandpaper', 'putty', 'groove', 'varnish'], correctChoiceId: 'a',
    explanation: '사포 is sandpaper. You rub wood with it to make it smooth.',
  }),
  make({
    id: 'ch42-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“도색”의 뜻을 고르십시오.',
    choices: ['drying', 'cutting', 'painting', 'measuring'], correctChoiceId: 'c',
    explanation: '도색 is painting: putting color on something.',
  }),
  make({
    id: 'ch42-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '꽃이 말랐네요. 분무기로 물을 좀 (          ).' },
    choices: ['메워 주세요', '뿌려 주세요', '칠해 주세요', '섞어 주세요'], correctChoiceId: 'b',
    explanation: 'You sprinkle water with a sprayer: 물을 뿌리다.',
  }),
  make({
    id: 'ch42-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 의자에 앉아도 돼요?\n나: 안 돼요. 방금 (          ).' },
    choices: ['페인트를 칠했어요', '사포를 샀어요', '청소를 안 했어요', '메모를 했어요'], correctChoiceId: 'a',
    explanation: 'You can’t sit on a chair that was just painted, because the paint is still wet.',
  }),
  make({
    id: 'ch42-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 벽에 작은 구멍이 있어요.\n나: 그럼 페인트를 칠하기 전에 퍼티로 (          ).' },
    choices: ['뿌리세요', '말리세요', '뚫으세요', '메우세요'], correctChoiceId: 'd',
    explanation: 'Putty fills holes and grooves: 메우다.',
  }),
  make({
    id: 'ch42-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '오래된 책상을 새것처럼 만들었습니다. 먼저 사포질을 해서 표면을 부드럽게 했습니다. 그다음에 하얀색 페인트를 두 번 칠했습니다. 페인트가 마르는 데 하루가 걸렸습니다.' },
    choices: ['책상을 새로 샀습니다.', '사포질을 하지 않았습니다.', '페인트를 두 번 칠했습니다.', '페인트가 한 시간 만에 말랐습니다.'], correctChoiceId: 'c',
    explanation: '하얀색 페인트를 두 번 칠했습니다: two coats of white paint.',
  }),
  make({
    id: 'ch42-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구: “지금 뭐 해요?”\n→ 친구가 지금 뭐 (          ) 물었어요.' },
    choices: ['하자고', '하느냐고', '하라고', '한다고'], correctChoiceId: 'b',
    explanation: '하다 is a verb and this is a question, so use 하느냐고.',
  }),
  make({
    id: 'ch42-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '언니: “방이 커요?”\n→ 언니가 방이 (          ) 물었어요.' },
    choices: ['크냐고', '크으냐고', '커냐고', '크라고'], correctChoiceId: 'a',
    explanation: '크다 is an adjective ending in a vowel, so add 냐고: 크냐고.',
  }),
  make({
    id: 'ch42-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '사장님: “제주도는 여기에서 멀어요?”\n→ 사장님이 제주도가 여기에서 (          ) 하셨어요.' },
    choices: ['멀으냐고', '멀자고', '머냐고', '멀으라고'], correctChoiceId: 'c',
    explanation: '멀다 ends in ㄹ. ㄹ drops before 냐고: 머냐고.',
  }),
  make({
    id: 'ch42-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 수진 씨가 뭐라고 했어요?\n나: (          )' },
    choices: ['저한테 수진 씨가 물었어요.', '수진 씨는 주말에 바빠요.', '수진 씨가 누구냐고 했어요?', '저한테 주말에 시간이 있느냐고 했어요.'], correctChoiceId: 'd',
    explanation: 'The question asks what Sujin said. The reply passes on Sujin’s question.',
  }),
  make({
    id: 'ch42-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['동생이 왜 우으냐고 했어요.', '형이 언제 도착했느냐고 물었어요.', '친구가 날씨가 좋자고 물었어요.', '누나가 이게 뭐느냐고 했어요.'], correctChoiceId: 'b',
    explanation: '도착했느냐고 is right. The others should be 우느냐고, 좋으냐고, and 뭐냐고.',
  }),
  make({
    id: 'ch42-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '새로 이사한 아파트에는 옷장과 신발장이 빌트인으로 되어 있습니다. 그래서 가구를 많이 사지 않아도 됩니다. 방도 더 넓어 보입니다. 하지만 옷장의 위치를 바꿀 수 없어서 조금 불편합니다.' },
    choices: ['옷장을 옮길 수 없습니다.', '가구를 많이 사야 합니다.', '방이 좁아 보입니다.', '신발장이 없습니다.'], correctChoiceId: 'a',
    explanation: '옷장의 위치를 바꿀 수 없어서: a built-in closet can’t be moved.',
  }),
  make({
    id: 'ch42-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 빌트인 가구는 뭐가 좋아요?\n나: (          )' },
    choices: ['이사할 때 가져가기 쉬워요.', '설치하는 데 돈이 안 들어요.', '공간에 딱 맞아서 넓게 쓸 수 있어요.', '언제든지 쉽게 바꿀 수 있어요.'], correctChoiceId: 'c',
    explanation: 'Built-in furniture fits the space, so you can use the room well.',
  }),
  make({
    id: 'ch42-q027', conceptId: 'culture.built-in-furniture', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 냉장고는 원래 있는 거예요?\n나: 네, 빌트인이에요. 그러니까 (          )' },
    choices: ['새로 안 사도 돼요.', '이사할 때 가져가세요.', '하나 사 와야 돼요.', '다른 방으로 옮기세요.'], correctChoiceId: 'a',
    explanation: 'A built-in fridge belongs to the home, so you don’t need to buy one, and you can’t take it with you.',
  }),
  make({
    id: 'ch42-q028', conceptId: 'culture.built-in-furniture', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '거실에 빌트인 책장을 설치했습니다. 벽에 고정해서 넘어지지 않습니다. 설치하는 데 돈이 많이 들었습니다. 나중에 이사하면 책장은 두고 가야 합니다.' },
    choices: ['책장이 자주 넘어집니다.', '책장은 벽에 고정되어 있습니다.', '책장을 싸게 설치했습니다.', '이사할 때 책장을 가져갈 겁니다.'], correctChoiceId: 'b',
    explanation: '벽에 고정해서 넘어지지 않습니다: it is fixed to the wall, so it doesn’t fall over.',
  }),
]
