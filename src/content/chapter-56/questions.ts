import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch56')
const words1 = 'vocabulary.fire-safety-signs'
const grammar1 = 'grammar.eul-ppeonhada'
const words2 = 'vocabulary.emergency-response'
const grammar2 = 'grammar.jamaja'
const culture = 'culture.emergency-signs'

/** Original draft practice; pending teacher review. */
export const chapter56Questions: Question[] = [
  make({
    id: 'ch56-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“소화기”의 뜻을 고르십시오.',
    choices: ['fire extinguisher', 'fire door', 'fire alarm', 'fire ladder'], correctChoiceId: 'a',
    explanation: '소화기 is a fire extinguisher. You use it to put out a small fire.',
  }),
  make({
    id: 'ch56-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“감전”의 뜻을 고르십시오.',
    choices: ['suffocation', 'collapse', 'electric shock', 'sprain'], correctChoiceId: 'c',
    explanation: '감전 is an electric shock. 전 is the same as in 전기, electricity.',
  }),
  make({
    id: 'ch56-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“베이다”의 뜻을 고르십시오.',
    choices: ['to be trapped', 'to get cut', 'to get burned', 'to get wet'], correctChoiceId: 'b',
    explanation: '베이다 is to get cut by something sharp.',
  }),
  make({
    id: 'ch56-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '계단에서 넘어져서 발목을 (          ).' },
    choices: ['베였어요', '껐어요', '눌렀어요', '삐었어요'], correctChoiceId: 'd',
    explanation: 'You sprain an ankle when you fall: 발목을 삐다.',
  }),
  make({
    id: 'ch56-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '주방에서 연기가 나자 (          )가 크게 울렸어요.' },
    choices: ['방화문', '소화기', '화재 경보기', '소방 사다리'], correctChoiceId: 'c',
    explanation: 'A fire alarm makes a loud sound when there is smoke: 울리다.',
  }),
  make({
    id: 'ch56-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전기 때문에 사람이 쓰러졌어요!\n나: 만지지 마세요! (          )' },
    choices: ['전원부터 차단하세요.', '물을 뿌리세요.', '방화문을 여세요.', '빨리 손을 잡으세요.'], correctChoiceId: 'a',
    explanation: 'For an electric shock, cut the power before you touch the person.',
  }),
  make({
    id: 'ch56-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '방화문은 불과 연기가 퍼지는 것을 막는 문입니다. 그래서 항상 닫아 두어야 합니다. 덥다고 문을 열어 두거나 문 앞에 물건을 놓으면 안 됩니다. 불이 났을 때 큰 사고가 날 수 있기 때문입니다.' },
    choices: ['방화문은 더울 때 엽니다.', '방화문 앞에 소화기를 많이 쌓습니다.', '방화문은 도둑을 막는 문입니다.', '방화문은 평소에도 닫아 둡니다.'], correctChoiceId: 'd',
    explanation: '항상 닫아 두어야 합니다: keep it closed at all times.',
  }),
  make({
    id: 'ch56-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '늦잠을 자서 기차를 (          ) 했어요.' },
    choices: ['놓친 뻔', '놓칠 뻔', '놓치는 뻔', '놓쳐 뻔'], correctChoiceId: 'b',
    explanation: '놓치다 ends in a vowel, so add ㄹ 뻔: 놓칠 뻔했어요.',
  }),
  make({
    id: 'ch56-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '너무 슬퍼서 영화관에서 (          ) 했어요.' },
    choices: ['울을 뻔', '우는 뻔', '울 뻔', '운 뻔'], correctChoiceId: 'c',
    explanation: '울다 ends in ㄹ, so there is no extra 을: 울 뻔했어요.',
  }),
  make({
    id: 'ch56-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '얼음 위를 (          ) 넘어질 뻔했어요.' },
    choices: ['걷다가', '걸다가', '걸으다가', '걷자고'], correctChoiceId: 'a',
    explanation: '걷다가 (Chapter 50) shows what was going on when the person nearly fell.',
  }),
  make({
    id: 'ch56-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 컵이 깨졌어요?\n나: (          )' },
    choices: ['네, 깨질 뻔해서 새로 샀어요.', '아니요, 컵이 예뻐요.', '네, 안 깨졌어요.', '아니요, 깨질 뻔했는데 제가 잡았어요.'], correctChoiceId: 'd',
    explanation: '깨질 뻔했어요 means it nearly broke but didn’t.',
  }),
  make({
    id: 'ch56-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['길을 잃는 뻔했어요.', '약속을 잊을 뻔했어요.', '손을 다친 뻔했어요.', '내일 늦을 뻔할 거예요.'], correctChoiceId: 'b',
    explanation: '잊을 뻔했어요 is right. The others should be 잃을 and 다칠, and 뻔하다 can’t be used for the future.',
  }),
  make({
    id: 'ch56-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“현장 보존”의 뜻을 고르십시오.',
    choices: ['stop work', 'call for help', 'preserve the site', 'first aid'], correctChoiceId: 'c',
    explanation: '보존 is keeping something as it is, so leave the place of the accident as it was.',
  }),
  make({
    id: 'ch56-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“대피하기”의 뜻을 고르십시오.',
    choices: ['evacuate', 'report', 'press', 'shout'], correctChoiceId: 'a',
    explanation: '대피하다 is to leave a dangerous place and go somewhere safe.',
  }),
  make({
    id: 'ch56-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“응급 처치하기”의 뜻을 고르십시오.',
    choices: ['put out a fire', 'assess the situation', 'call the police', 'administer first aid'], correctChoiceId: 'd',
    explanation: '응급 처치 is first aid: the help you give before a doctor comes.',
  }),
  make({
    id: 'ch56-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '집에 도둑이 들어왔어요. 빨리 (          )에 신고하세요.' },
    choices: ['소방서', '경찰서', '도서관', '우체국'], correctChoiceId: 'b',
    explanation: 'Call the police about a thief: 경찰서, 112.',
  }),
  make({
    id: 'ch56-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '길을 모르면 옆 사람에게 도움을 (          ).' },
    choices: ['요청하세요', '대피하세요', '누르세요', '보존하세요'], correctChoiceId: 'a',
    explanation: '도움을 요청하다 is to ask for help.',
  }),
  make({
    id: 'ch56-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여보세요, 119죠? 여기 사람이 쓰러졌어요.\n나: 네, (          )' },
    choices: ['내일 다시 전화하세요.', '전화번호를 바꾸세요.', '집에서 쉬세요.', '주소가 어떻게 되세요?'], correctChoiceId: 'd',
    explanation: '119 needs the address first so that help can find you.',
  }),
  make({
    id: 'ch56-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '불을 발견하면 먼저 큰 소리로 “불이야!” 하고 외칩니다. 작은 불은 소화기로 끕니다. 하지만 불이 크면 끄려고 하지 말고 바로 밖으로 나가야 합니다. 안전한 곳에서 119에 전화합니다.' },
    choices: ['큰 불도 혼자 꺼야 합니다.', '불을 보면 조용히 나갑니다.', '불이 크면 바로 대피합니다.', '건물 안에서 119를 기다립니다.'], correctChoiceId: 'c',
    explanation: '불이 크면 끄려고 하지 말고 바로 밖으로 나가야 합니다: if the fire is big, get out.',
  }),
  make({
    id: 'ch56-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아침에 (          ) 물을 한 잔 마셔요.' },
    choices: ['일어났자마자', '일어나자마자', '일어난자마자', '일어나서자마자'], correctChoiceId: 'b',
    explanation: 'Add 자마자 straight to the stem: 일어나자마자.',
  }),
  make({
    id: 'ch56-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '그 소식을 (          ) 울었어요.' },
    choices: ['듣자마자', '들자마자', '들으자마자', '들었자마자'], correctChoiceId: 'a',
    explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣자마자.',
  }),
  make({
    id: 'ch56-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '빵을 (          ) 다 팔렸어요.' },
    choices: ['만드자마자', '만들으자마자', '만든자마자', '만들자마자'], correctChoiceId: 'd',
    explanation: 'Add 자마자 straight to the stem. ㄹ stays: 만들자마자.',
  }),
  make({
    id: 'ch56-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 숙소에 도착하면 연락해 주세요.\n나: (          )' },
    choices: ['네, 연락하자마자 도착해요.', '네, 어제 연락하자마자요.', '네, 도착하자마자 전화할게요.', '아니요, 숙소가 멀어요.'], correctChoiceId: 'c',
    explanation: 'The person arrives first and calls right after that: 도착하자마자.',
  }),
  make({
    id: 'ch56-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['집에 갔자마자 잤어요.', '밥을 먹자마자 배가 아팠어요.', '비가 온자마자 그쳤어요.', '버스에서 내려자마자 뛰었어요.'], correctChoiceId: 'b',
    explanation: '먹자마자 is right. The others should be 가자마자, 오자마자, and 내리자마자.',
  }),
  make({
    id: 'ch56-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 할아버지가 숨을 안 쉬세요! 119에 전화했어요.\n나: 잘했어요. 저기 (          )도 가져올게요.' },
    choices: ['구명 조끼', '자동 심장 박동기', '음료수', '비상 망치'], correctChoiceId: 'b',
    explanation: 'An AED can help when someone’s heart has stopped: 자동 심장 박동기.',
  }),
  make({
    id: 'ch56-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '외국인도 119에 전화할 수 있습니다. 한국어를 잘 못하면 천천히 말해도 됩니다. 먼저 있는 곳을 말하세요. 주소를 모르면 가까운 건물이나 가게 이름을 말하면 됩니다. 말이 끝나도 전화를 먼저 끊지 마세요.' },
    choices: ['주소를 모르면 가까운 건물을 말합니다.', '외국인은 119에 전화할 수 없습니다.', '먼저 이름과 나이를 말해야 합니다.', '말이 끝나면 바로 전화를 끊습니다.'], correctChoiceId: 'a',
    explanation: '주소를 모르면 가까운 건물이나 가게 이름을 말하면 됩니다: name a building or shop nearby.',
  }),
  make({
    id: 'ch56-q027', conceptId: 'culture.emergency-signs', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 사무실에 도둑이 들어온 것 같아요!\n나: (          )' },
    choices: ['빨리 112에 신고하세요.', '빨리 1345에 전화하세요.', '구명 부이를 던지세요.', '들것을 가져오세요.'], correctChoiceId: 'a',
    explanation: '112 is the police. 119 is for fires and medical emergencies, and 1345 is the immigration helpline.',
  }),
  make({
    id: 'ch56-q028', conceptId: 'culture.emergency-signs', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '강 옆에서 일하다가 동료가 물에 빠졌습니다. 저는 물에 들어가지 않고 구명 부이를 던졌습니다. 그리고 119에 전화해서 위치를 말했습니다. 동료는 다치지 않고 물에서 나왔습니다.' },
    choices: ['저도 물에 들어갔습니다.', '저는 구명 부이를 던졌습니다.', '저는 전화하지 않았습니다.', '동료가 많이 다쳤습니다.'], correctChoiceId: 'b',
    explanation: '구명 부이 is a lifebuoy. Throw it and call 119 instead of jumping in.',
  }),
]
