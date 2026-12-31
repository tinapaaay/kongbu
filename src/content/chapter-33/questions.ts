import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch33')
const words1 = 'vocabulary.workplace-atmosphere'
const grammar1 = 'grammar.neun-pyeonida'
const words2 = 'vocabulary.colleague-relationships'
const grammar2 = 'grammar.geodeunyo'
const culture = 'culture.company-dinner'

/** Original draft practice; pending teacher review. */
export const chapter33Questions: Question[] = [
  make({
    id: 'ch33-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“동료”의 뜻을 고르십시오.',
    choices: ['colleague', 'boss', 'subordinate', 'department head'], correctChoiceId: 'a',
    explanation: '동료 is a person you work with. 상사 is someone above you.',
  }),
  make({
    id: 'ch33-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“격려하다”의 뜻을 고르십시오.',
    choices: ['to argue', 'to encourage', 'to tease', 'to follow'], correctChoiceId: 'b',
    explanation: '격려하다 is to give someone strength with kind words: to encourage.',
  }),
  make({
    id: 'ch33-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“규율이 엄격하다”의 뜻을 고르십시오.',
    choices: ['to be lenient', 'to be close', 'to have strict rules', 'to do well'], correctChoiceId: 'c',
    explanation: '규율 is a set of rules, and 엄격하다 is to be strict.',
  }),
  make({
    id: 'ch33-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '두 사람은 매일 싸워요. 서로 (          ).' },
    choices: ['사이가 좋아요', '친해요', '분위기가 좋아요', '사이가 나빠요'], correctChoiceId: 'd',
    explanation: '매일 싸워요 means they fight every day, so they have a bad relationship: 사이가 나빠요.',
  }),
  make({
    id: 'ch33-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 회사에서 머리 색을 바꿔도 돼요?\n나: 네, 우리 회사는 (          ) 괜찮아요.' },
    choices: ['자유로워서', '엄격해서', '나빠서', '무서워서'], correctChoiceId: 'a',
    explanation: 'You may change your hair color because the company is free and relaxed: 자유로워서.',
  }),
  make({
    id: 'ch33-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일 한국어 시험이 있어요. 너무 걱정돼요.\n나: 열심히 공부했잖아요. (          )!' },
    choices: ['놀리세요', '힘내세요', '싸우세요', '화내세요'], correctChoiceId: 'b',
    explanation: '힘내세요 is what you say to cheer someone up: stay strong.',
  }),
  make({
    id: 'ch33-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 팀은 모두 여섯 명입니다. 나이는 다르지만 아주 친합니다. 점심을 같이 먹고 주말에는 가끔 등산도 합니다. 일이 많을 때는 서로 도와줍니다.' },
    choices: ['팀 사람들은 나이가 같습니다.', '주말마다 등산을 합니다.', '일이 많으면 서로 도와줍니다.', '점심을 혼자 먹습니다.'], correctChoiceId: 'c',
    explanation: '일이 많을 때는 서로 도와줍니다 says they help each other. They hike 가끔, sometimes, not every weekend.',
  }),
  make({
    id: 'ch33-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 동생은 밥을 빨리 (          ).' },
    choices: ['먹은 편이에요', '먹을 편이에요', '먹어 편이에요', '먹는 편이에요'], correctChoiceId: 'd',
    explanation: '먹다 is a verb, so use -는 편이다: 먹는 편이에요.',
  }),
  make({
    id: 'ch33-q009', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 신발은 저한테 좀 (          ).' },
    choices: ['큰 편이에요', '크는 편이에요', '크은 편이에요', '커 편이에요'], correctChoiceId: 'a',
    explanation: '크다 is an adjective with no final consonant, so add ㄴ: 큰 편이에요.',
  }),
  make({
    id: 'ch33-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 치마는 (          ).' },
    choices: ['길은 편이에요', '긴 편이에요', '길는 편이에요', '길 편이에요'], correctChoiceId: 'b',
    explanation: '길다 is an adjective ending in ㄹ. ㄹ drops and ㄴ is added: 긴 편이에요.',
  }),
  make({
    id: 'ch33-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국 음식을 자주 만들어요?\n나: 네, (          )' },
    choices: ['거의 안 만드는 편이에요.', '요리를 싫어하는 편이에요.', '자주 만드는 편이에요.', '밖에서 자주 먹는 편이에요.'], correctChoiceId: 'c',
    explanation: 'After 네, the answer must agree that the person often cooks Korean food.',
  }),
  make({
    id: 'ch33-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['날씨가 춥는 편이에요.', '방이 넓는 편이에요.', '영화를 자주 본 편이에요.', '이 찌개는 매운 편이에요.'], correctChoiceId: 'd',
    explanation: '매운 편이에요 is right. The others should be 추운, 넓은, and 보는.',
  }),
  make({
    id: 'ch33-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“사과하다”의 뜻을 고르십시오.',
    choices: ['to apologize', 'to trust', 'to yell', 'to misunderstand'], correctChoiceId: 'a',
    explanation: '사과하다 is to say you are sorry.',
  }),
  make({
    id: 'ch33-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“오해하다”의 뜻을 고르십시오.',
    choices: ['to reconcile', 'to misunderstand', 'to rely on', 'to nag'], correctChoiceId: 'b',
    explanation: '오해하다 is to understand something the wrong way.',
  }),
  make({
    id: 'ch33-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“가끔”의 뜻을 고르십시오.',
    choices: ['always', 'everyone', 'sometimes', 'repeatedly'], correctChoiceId: 'c',
    explanation: '가끔 means sometimes. 항상 means always, and 자꾸 means again and again.',
  }),
  make({
    id: 'ch33-q016', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 아직도 민호 씨하고 싸우고 있어요?\n나: 아니요, 어제 (          ). 지금은 사이가 좋아요.' },
    choices: ['화를 냈어요', '오해했어요', '말다툼을 했어요', '화해했어요'], correctChoiceId: 'd',
    explanation: '지금은 사이가 좋아요 means they get along again, so they made up: 화해했어요.',
  }),
  make({
    id: 'ch33-q017', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '우리 팀장님은 약속을 꼭 지켜요. 그래서 저는 팀장님을 (          ).' },
    choices: ['믿어요', '놀려요', '오해해요', '무시해요'], correctChoiceId: 'a',
    explanation: 'You trust someone who always keeps promises: 믿어요.',
  }),
  make({
    id: 'ch33-q018', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '기계 옆에서는 항상 조심하세요. (          )가 날 수 있어요.' },
    choices: ['잔소리', '사고', '오해', '사과'], correctChoiceId: 'b',
    explanation: '사고가 나다 is to have an accident.',
  }),
  make({
    id: 'ch33-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 회의 시간에 늦어서 부장님이 화를 내셨습니다. 저는 바로 부장님께 사과했습니다. 부장님은 괜찮다고 하시고 커피를 사 주셨습니다. 앞으로는 십 분 일찍 가려고 합니다.' },
    choices: ['부장님이 회의에 늦었습니다.', '저는 오늘 사과할 겁니다.', '저는 앞으로 일찍 갈 겁니다.', '저는 부장님께 커피를 사 드렸습니다.'], correctChoiceId: 'c',
    explanation: '앞으로는 십 분 일찍 가려고 합니다 says the writer plans to go early from now on.',
  }),
  make({
    id: 'ch33-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 지금 못 나가요. 일이 아직 (          ).' },
    choices: ['많는거든요', '많아거든요', '많은거든요', '많거든요'], correctChoiceId: 'd',
    explanation: 'Add 거든요 straight to the stem 많: 많거든요.',
  }),
  make({
    id: 'ch33-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '배가 안 고파요. 조금 전에 빵을 (          ).' },
    choices: ['먹었거든요', '먹는거든요', '먹을거든요', '먹은거든요'], correctChoiceId: 'a',
    explanation: '조금 전에 means a little while ago, so use the past: 먹었거든요.',
  }),
  make({
    id: 'ch33-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '케이크를 살 거예요. 오늘이 친구 (          ).' },
    choices: ['생일거든요', '생일이거든요', '생일하거든요', '생일인거든요'], correctChoiceId: 'b',
    explanation: '생일 is a noun ending in a consonant, so use 이거든요.',
  }),
  make({
    id: 'ch33-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 왜 이렇게 일찍 왔어요?\n나: (          )' },
    choices: ['늦게 일어났거든요.', '버스가 안 왔거든요.', '길이 안 막혔거든요.', '집이 아주 멀거든요.'], correctChoiceId: 'c',
    explanation: 'Light traffic explains arriving early. The other reasons would make someone late or don’t fit.',
  }),
  make({
    id: 'ch33-q024', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 오늘 왜 도시락을 가져왔어요?\n나: (          )' },
    choices: ['구내식당이 아주 싸거든요.', '저는 요리를 못하거든요.', '어제 점심을 먹었거든요.', '오늘은 구내식당이 쉬거든요.'], correctChoiceId: 'd',
    explanation: 'If the cafeteria is closed today, that is a good reason to bring a lunchbox.',
  }),
  make({
    id: 'ch33-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한잔 하세요.\n나: (          ) 저는 물을 마실게요.' },
    choices: ['죄송하지만 저는 술을 못 마셔요.', '술이 정말 맛있네요.', '한 잔 더 주세요.', '제가 술을 살게요.'], correctChoiceId: 'a',
    explanation: 'You can decline a drink politely: say sorry, explain that you don’t drink, and choose something else.',
  }),
  make({
    id: 'ch33-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '다음 주 금요일에 우리 팀 회식이 있습니다. 이번에는 저녁이 아니라 점심에 합니다. 회사 앞 고깃집에서 열두 시에 만납니다. 못 오는 사람은 수요일까지 이야기해 주세요.' },
    choices: ['회식은 수요일에 합니다.', '회식은 점심시간에 합니다.', '회식은 회사 안에서 합니다.', '모든 사람이 꼭 와야 합니다.'], correctChoiceId: 'b',
    explanation: '저녁이 아니라 점심에 합니다 says this dinner is a lunch instead.',
  }),
  make({
    id: 'ch33-q027', conceptId: 'culture.company-dinner', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 금요일 회식에 못 갈 것 같아요.\n나: 그럼 (          )' },
    choices: ['아무 말도 하지 마세요.', '회식이 끝난 후에 말하세요.', '팀장님께 미리 말씀드리세요.', '술을 많이 드세요.'], correctChoiceId: 'c',
    explanation: 'If you can’t go, tell your team early: 미리 말씀드리세요.',
  }),
  make({
    id: 'ch33-q028', conceptId: 'culture.company-dinner', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 회식에서 고기를 먹고 볼링을 쳤습니다. 저는 술을 안 마셔서 주스를 마셨습니다. 동료들과 고향 음식과 취미에 대해서 이야기했습니다. 이제 동료들과 아주 친합니다.' },
    choices: ['저는 술을 마셨습니다.', '일에 대해서만 이야기했습니다.', '밥만 먹고 집에 갔습니다.', '동료들과 사이가 좋습니다.'], correctChoiceId: 'd',
    explanation: '친하다 means to be close, so they get along well: 사이가 좋습니다.',
  }),
]
