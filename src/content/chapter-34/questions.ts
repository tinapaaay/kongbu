import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch34')
const words1 = 'vocabulary.sexual-harassment'
const grammar1 = 'grammar.deondeyo'
const words2 = 'vocabulary.harassment-response'
const grammar2 = 'grammar.dago-hada'
const culture = 'culture.workplace-harassment'

/** Original draft practice; pending teacher review. */
export const chapter34Questions: Question[] = [
  make({
    id: 'ch34-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“상대방”의 뜻을 고르십시오.',
    choices: ['witness', 'department head', 'the other person', 'caretaker'], correctChoiceId: 'c',
    explanation: '상대방 is the person you are talking to or dealing with.',
  }),
  make({
    id: 'ch34-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“조심하다”의 뜻을 고르십시오.',
    choices: ['to be shocked', 'to feel', 'to act', 'to be careful'], correctChoiceId: 'd',
    explanation: '조심하다 is to be careful.',
  }),
  make({
    id: 'ch34-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“불쾌감”의 뜻을 고르십시오.',
    choices: ['discomfort', 'intention', 'evidence', 'equality'], correctChoiceId: 'a',
    explanation: '불쾌감 is the unpleasant feeling you get when something upsets you.',
  }),
  make({
    id: 'ch34-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '갑자기 큰 소리가 나서 깜짝 (          ).' },
    choices: ['조심했어요', '놀랐어요', '이해했어요', '신고했어요'], correctChoiceId: 'b',
    explanation: '깜짝 is used with 놀라다: 깜짝 놀랐어요, was startled.',
  }),
  make({
    id: 'ch34-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 수진 씨가 왜 화가 났어요?\n나: 민호 씨가 수진 씨 몸에 대해서 농담을 했어요.\n가: 그런 말은 (          )이에요. 하면 안 돼요.' },
    choices: ['존중', '칭찬', '성희롱', '의견'], correctChoiceId: 'c',
    explanation: 'A joke about someone’s body at work is sexual harassment: 성희롱.',
  }),
  make({
    id: 'ch34-q006', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그런 (          )는 없었지만 제 말 때문에 기분이 나빴으면 미안해요.' },
    choices: ['표정', '문제', '상대방', '의도'], correctChoiceId: 'd',
    explanation: '의도 is what you meant to do. The speaker didn’t mean to upset the listener.',
  }),
  make({
    id: 'ch34-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 회사는 일 년에 한 번 성희롱 예방 교육을 합니다. 올해는 5월 10일 오후 두 시에 회의실에서 합니다. 모든 직원이 들어야 합니다. 교육 시간은 한 시간입니다.' },
    choices: ['모든 직원이 교육을 들어야 합니다.', '교육은 오전에 합니다.', '교육은 한 달에 한 번 합니다.', '교육은 식당에서 합니다.'], correctChoiceId: 'a',
    explanation: '모든 직원이 들어야 합니다 says every employee must attend.',
  }),
  make({
    id: 'ch34-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제 그 식당에 가 봤어요. 음식이 정말 (          ).' },
    choices: ['맛있는던데요', '맛있던데요', '맛있어던데요', '맛있은던데요'], correctChoiceId: 'b',
    explanation: 'Add 던데요 straight to the stem 맛있: 맛있던데요.',
  }),
  make({
    id: 'ch34-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아까 밖에 나갔는데 바람이 많이 (          ).' },
    choices: ['부던데요', '분던데요', '불던데요', '불어던데요'], correctChoiceId: 'c',
    explanation: 'Add 던데요 straight to the stem 불. ㄹ stays: 불던데요.',
  }),
  make({
    id: 'ch34-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진 씨 자리에 가 봤는데 벌써 집에 (          ).' },
    choices: ['가는던데요', '갈던데요', '간던데요', '갔던데요'], correctChoiceId: 'd',
    explanation: '벌써 shows that Sujin had already left, so use the past: 갔던데요.',
  }),
  make({
    id: 'ch34-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 새로 온 직원을 만나 봤어요?\n나: 네, (          )' },
    choices: ['아주 친절하던데요.', '아직 못 만났어요.', '내일 만날 거예요.', '누구를 만났어요?'], correctChoiceId: 'a',
    explanation: '네 means the person met the new employee. -던데요 tells what they noticed.',
  }),
  make({
    id: 'ch34-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['시장에 사람이 많는던데요.', '그 영화가 재미있던데요.', '커피가 너무 써던데요.', '학교가 생각보다 머던데요.'], correctChoiceId: 'b',
    explanation: '재미있던데요 is right. The others should be 많던데요, 쓰던데요, and 멀던데요.',
  }),
  make({
    id: 'ch34-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“신고하다”의 뜻을 고르십시오.',
    choices: ['to understand', 'to occur', 'to report', 'to realize'], correctChoiceId: 'c',
    explanation: '신고하다 is to report something to the police, the company, or an office.',
  }),
  make({
    id: 'ch34-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“피해자”의 뜻을 고르십시오.',
    choices: ['witness', 'perpetrator', 'department head', 'victim'], correctChoiceId: 'd',
    explanation: '피해자 is the person who was harmed. 가해자 is the person who did it.',
  }),
  make({
    id: 'ch34-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“증거”의 뜻을 고르십시오.',
    choices: ['evidence', 'situation', 'gender equality', 'difference'], correctChoiceId: 'a',
    explanation: '증거 is evidence, such as messages or photos that show what happened.',
  }),
  make({
    id: 'ch34-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '교통사고를 보면 바로 112에 (          ).' },
    choices: ['이해하세요', '신고하세요', '느끼세요', '당하세요'], correctChoiceId: 'b',
    explanation: '112 is the police number. You report an accident: 신고하세요.',
  }),
  make({
    id: 'ch34-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 어제 그 일을 본 사람이 있어요?\n나: 네, 동료가 옆에서 다 봤어요. 그 동료가 (          )이 되어 줄 거예요.' },
    choices: ['부장', '성별', '증인', '상황'], correctChoiceId: 'c',
    explanation: 'A person who saw what happened is a witness: 증인.',
  }),
  make({
    id: 'ch34-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 팀장님이 자꾸 제 어깨를 만지세요. 기분이 안 좋아요.\n나: (          )' },
    choices: ['그냥 웃으세요.', '팀장님께 고맙다고 하세요.', '아무한테도 말하지 마세요.', '싫다고 분명하게 말하세요. 저도 도와줄게요.'], correctChoiceId: 'd',
    explanation: 'The helpful reply is to say clearly that you don’t like it, and to offer support.',
  }),
  make({
    id: 'ch34-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '회사에서 불쾌한 일을 당하면 혼자 걱정하지 마세요. 먼저 날짜와 장소를 써 놓으세요. 문자 메시지도 지우면 안 됩니다. 그리고 상담실에 이야기하세요. 상담실은 1층에 있습니다.' },
    choices: ['날짜와 장소를 써야 합니다.', '문자 메시지를 지워야 합니다.', '혼자 해결해야 합니다.', '상담실은 2층에 있습니다.'], correctChoiceId: 'a',
    explanation: '날짜와 장소를 써 놓으세요 asks you to write down the date and place.',
  }),
  make({
    id: 'ch34-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '민호 씨는 매일 아침 신문을 (          ).' },
    choices: ['읽다고 해요', '읽는다고 해요', '읽은다고 해요', '읽ㄴ다고 해요'], correctChoiceId: 'b',
    explanation: '읽다 is a verb ending in a consonant, so add 는다고: 읽는다고 해요.',
  }),
  make({
    id: 'ch34-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진 씨는 부산에 (          ).' },
    choices: ['살다고 해요', '살는다고 해요', '산다고 해요', '살은다고 해요'], correctChoiceId: 'c',
    explanation: '살다 ends in ㄹ. ㄹ drops and ㄴ다고 is added: 산다고 해요.',
  }),
  make({
    id: 'ch34-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '민호: “오늘은 좀 추워요.”\n→ 민호 씨가 오늘은 좀 (          ).' },
    choices: ['춥는다고 해요', '추운다고 해요', '추워다고 해요', '춥다고 해요'], correctChoiceId: 'd',
    explanation: '춥다 is an adjective, so add 다고 to the stem: 춥다고 해요.',
  }),
  make({
    id: 'ch34-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 반장님이 뭐라고 하셨어요?\n나: (          )' },
    choices: ['내일 회의를 할까요?', '내일 회의가 있다고 하셨어요.', '반장님은 친절하세요.', '반장님을 만나고 싶어요.'], correctChoiceId: 'b',
    explanation: 'The question asks what the group leader said. -다고 하셨어요 passes on the message.',
  }),
  make({
    id: 'ch34-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['동생이 학생이라고 해요.', '친구가 바쁜다고 해요.', '누나가 빵을 만들는다고 해요.', '형이 어제 자다고 해요.'], correctChoiceId: 'a',
    explanation: '학생이라고 해요 is right. The others should be 바쁘다고, 만든다고, and 잤다고.',
  }),
  make({
    id: 'ch34-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 농담이었는데 수진 씨가 불쾌하다고 해요. 어떻게 해야 돼요?\n나: (          )' },
    choices: ['계속 농담하세요.', '수진 씨한테 화를 내세요.', '바로 사과하고 다시는 하지 마세요.', '못 들은 척하세요.'], correctChoiceId: 'c',
    explanation: 'If your words made someone uncomfortable, apologize right away and don’t do it again.',
  }),
  make({
    id: 'ch34-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '회식 때 싫어하는 사람에게 계속 술을 주면 안 됩니다. 다른 사람의 몸이나 옷에 대해서 농담을 하는 것도 안 됩니다. 이런 일이 있으면 회사에 신고할 수 있습니다.' },
    choices: ['회식 때 모두 술을 마셔야 합니다.', '옷에 대한 농담은 괜찮습니다.', '회사에는 신고할 수 없습니다.', '다른 사람의 몸에 대해 농담하면 안 됩니다.'], correctChoiceId: 'd',
    explanation: 'The text says that jokes about another person’s body or clothes are not allowed.',
  }),
  make({
    id: 'ch34-q027', conceptId: 'culture.workplace-harassment', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 동료가 자꾸 제 몸에 대해서 농담해요. 싫다고 했는데 계속해요.\n나: (          )' },
    choices: ['회사에 신고하세요. 제가 도와줄게요.', '농담이니까 그냥 참으세요.', '같이 농담하세요.', '아무에게도 말하지 마세요.'], correctChoiceId: 'a',
    explanation: 'Comments about your body that you don’t want are harassment. You can report it, and it is not your fault.',
  }),
  make({
    id: 'ch34-q028', conceptId: 'culture.workplace-harassment', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '직장에서 불쾌한 일이 있으면 날짜와 장소를 써 두세요. 메시지도 지우지 마세요. 신고할 때 필요합니다. 외국인도 한국인과 똑같이 신고할 수 있습니다.' },
    choices: ['메시지는 바로 지워야 합니다.', '메시지는 지우지 않는 것이 좋습니다.', '외국인은 신고할 수 없습니다.', '날짜는 쓰지 않아도 됩니다.'], correctChoiceId: 'b',
    explanation: '메시지도 지우지 마세요: keep the messages, because they help when you report it.',
  }),
]
