import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch38')
const words1 = 'vocabulary.assembly-tools'
const grammar1 = 'grammar.eumyeonseo'
const words2 = 'vocabulary.assembly-disassembly'
const grammar2 = 'grammar.neun-jungida'
const culture = 'culture.automobile-industry'

/** Original draft practice; pending teacher review. */
export const chapter38Questions: Question[] = [
  make({
    id: 'ch38-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“조이다”의 뜻을 고르십시오.',
    choices: ['to loosen', 'to disassemble', 'to bring', 'to tighten'], correctChoiceId: 'd',
    explanation: '조이다 is to tighten something, such as a bolt. 풀다 is to loosen it.',
  }),
  make({
    id: 'ch38-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“느슨하다”의 뜻을 고르십시오.',
    choices: ['to be solid', 'to be flat', 'to be loose', 'to be damaged'], correctChoiceId: 'c',
    explanation: '느슨하다 is to be loose. The opposite is 단단하다.',
  }),
  make({
    id: 'ch38-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“철사”의 뜻을 고르십시오.',
    choices: ['bolt', 'wire', 'screw', 'strength'], correctChoiceId: 'b',
    explanation: '철사 is thin metal wire.',
  }),
  make({
    id: 'ch38-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '의자를 샀는데 상자 안에 부품이 따로 있어요. 집에서 직접 (          ) 돼요.' },
    choices: ['조립해야', '파손되어야', '분해해야', '풀어야'], correctChoiceId: 'a',
    explanation: 'The parts come separately, so you have to put the chair together: 조립하다.',
  }),
  make({
    id: 'ch38-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 자전거 의자가 자꾸 움직여요.\n나: 볼트가 (          ) 것 같아요. 스패너로 조여 보세요.' },
    choices: ['단단한', '평평한', '비싼', '느슨한'], correctChoiceId: 'd',
    explanation: 'The seat moves because the bolt is loose, so it needs tightening.',
  }),
  make({
    id: 'ch38-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 에어컨 온도가 너무 낮아요.\n나: 그럼 온도를 좀 (          ). 26도가 어때요?' },
    choices: ['분해할게요', '확인했어요', '조절할게요', '고정했어요'], correctChoiceId: 'c',
    explanation: 'Changing the temperature to a better level is 조절하다.',
  }),
  make({
    id: 'ch38-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '공구를 사용한 후에는 다음과 같이 하세요. 먼저 공구에 이물질이 있는지 확인하고 깨끗하게 닦으세요. 파손된 공구는 반장님께 말씀드리세요. 그리고 공구함에 넣으세요.' },
    choices: ['공구를 작업대에 놓고 갑니다.', '공구를 닦은 후에 공구함에 넣습니다.', '파손된 공구는 바로 버립니다.', '공구를 사용하기 전에만 닦습니다.'], correctChoiceId: 'b',
    explanation: 'You check and wipe the tools first, then put them in the toolbox.',
  }),
  make({
    id: 'ch38-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 보통 텔레비전을 (          ) 저녁을 먹어요.' },
    choices: ['보면서', '보으면서', '봐면서', '볼면서'], correctChoiceId: 'a',
    explanation: '보다 ends in a vowel, so add 면서: 보면서.',
  }),
  make({
    id: 'ch38-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '친구하고 공원을 (          ) 이야기했어요.' },
    choices: ['걷으면서', '걷면서', '걸면서', '걸으면서'], correctChoiceId: 'd',
    explanation: 'In 걷다, ㄷ changes to ㄹ before 으: 걸으면서.',
  }),
  make({
    id: 'ch38-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '동생이 노래를 (          ) 설거지를 해요.' },
    choices: ['부르으면서', '불러면서', '부르면서', '불으면서'], correctChoiceId: 'c',
    explanation: '부르다 ends in a vowel, so add 면서: 부르면서.',
  }),
  make({
    id: 'ch38-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 운전하면서 휴대폰을 봐도 돼요?\n나: 아니요, (          )' },
    choices: ['휴대폰이 비싸요.', '아주 위험해요.', '운전을 배우고 싶어요.', '휴대폰을 샀어요.'], correctChoiceId: 'b',
    explanation: '아니요 needs a reason not to use a phone while driving: it is very dangerous.',
  }),
  make({
    id: 'ch38-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['커피를 마시면서 신문을 읽어요.', '빵을 만들으면서 음악을 들어요.', '어제 밥을 먹었으면서 이야기했어요.', '일을 돕면서 많이 배웠어요.'], correctChoiceId: 'a',
    explanation: '마시면서 is right. The others should be 만들면서, 먹으면서, and 도우면서.',
  }),
  make({
    id: 'ch38-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“평평하다”의 뜻을 고르십시오.',
    choices: ['to rotate', 'to be worn down', 'to disappear', 'to be flat'], correctChoiceId: 'd',
    explanation: '평평하다 is to be flat and even, like a table.',
  }),
  make({
    id: 'ch38-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“교체하다”의 뜻을 고르십시오.',
    choices: ['to bring', 'to assemble', 'to substitute', 'to tighten'], correctChoiceId: 'c',
    explanation: '교체하다 is to take out the old thing and put in a new one.',
  }),
  make({
    id: 'ch38-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“자석”의 뜻을 고르십시오.',
    choices: ['gear', 'magnet', 'shaft', 'circle'], correctChoiceId: 'b',
    explanation: '자석 is a magnet. It pulls iron.',
  }),
  make({
    id: 'ch38-q016', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 신발은 오 년 동안 신어서 바닥이 많이 (          ).' },
    choices: ['마모되었어요', '생겼어요', '조립했어요', '평평했어요'], correctChoiceId: 'a',
    explanation: 'After five years of use, the soles are worn down: 마모되다.',
  }),
  make({
    id: 'ch38-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 의자를 어디에 놓을까요?\n나: 여기는 (          )가 있어서 의자가 움직여요. 저기 평평한 곳에 놓으세요.' },
    choices: ['기어', '너트', '철사', '경사'], correctChoiceId: 'd',
    explanation: 'The chair moves because the ground slopes: 경사. The other place is flat.',
  }),
  make({
    id: 'ch38-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전등이 또 안 켜져요.\n나: 오래돼서 그래요. 새것으로 (          ).' },
    choices: ['없어지세요', '생기세요', '교체하세요', '돌아가세요'], correctChoiceId: 'c',
    explanation: 'An old light that doesn’t work should be replaced with a new one: 교체하세요.',
  }),
  make({
    id: 'ch38-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '기계에서 이상한 소리가 나서 분해해 봤습니다. 기어는 괜찮았지만 베어링이 많이 마모되어 있었습니다. 새 베어링으로 교체하고 다시 조립했습니다. 지금은 소리가 없어졌습니다.' },
    choices: ['기어를 교체했습니다.', '베어링에 문제가 있었습니다.', '아직도 소리가 납니다.', '기계를 새로 샀습니다.'], correctChoiceId: 'b',
    explanation: '베어링이 많이 마모되어 있었습니다: the bearing was worn, so it was replaced.',
  }),
  make({
    id: 'ch38-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지금 밥을 (          ) 중이에요. 십 분 후에 갈게요.' },
    choices: ['먹는', '먹은', '먹을', '먹'], correctChoiceId: 'a',
    explanation: 'An action happening now takes -는 중이다: 먹는 중이에요.',
  }),
  make({
    id: 'ch38-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수진 씨는 지금 케이크를 (          ) 중이에요.' },
    choices: ['만들는', '만든', '만들', '만드는'], correctChoiceId: 'd',
    explanation: '만들다 ends in ㄹ. ㄹ drops before 는: 만드는 중이에요.',
  }),
  make({
    id: 'ch38-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지금은 회의 (          ). 조금 기다려 주세요.' },
    choices: ['하고 중이에요', '는 중이에요', '중이에요', '인 중이에요'], correctChoiceId: 'c',
    explanation: '회의 is a noun, so just add 중이에요: 회의 중이에요.',
  }),
  make({
    id: 'ch38-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 지금 잠깐 이야기할 수 있어요?\n나: 미안해요. (          )' },
    choices: ['어제 이야기했어요.', '지금 손님하고 통화하는 중이에요.', '내일은 한가해요.', '이야기가 재미있네요.'], correctChoiceId: 'b',
    explanation: '미안해요 needs a reason: the person is in the middle of a phone call.',
  }),
  make({
    id: 'ch38-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 지금 책을 읽는 중이에요.', '오늘 날씨가 추운 중이에요.', '어제 친구를 만나는 중이에요.', '동생은 학생하는 중이에요.'], correctChoiceId: 'a',
    explanation: '읽는 중이에요 is right. You can’t use it with an adjective, a finished time like 어제, or 학생, which is not an action.',
  }),
  make({
    id: 'ch38-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '제 친구는 자동차 공장에서 일합니다. 전에는 문을 조립했지만 지난달부터 의자를 조립합니다. 공장에서 하루에 자동차를 천 대쯤 만듭니다. 만든 자동차는 배로 여러 나라에 보냅니다.' },
    choices: ['친구는 지금 문을 조립합니다.', '친구는 배를 만듭니다.', '하루에 백 대쯤 만듭니다.', '자동차를 다른 나라에도 보냅니다.'], correctChoiceId: 'd',
    explanation: '배로 여러 나라에 보냅니다: the cars are sent to other countries by ship.',
  }),
  make({
    id: 'ch38-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 요즘 한국에서 전기차를 많이 타요?\n나: 네, (          )' },
    choices: ['저는 운전을 못해요.', '자동차가 고장 났어요.', '길에서 자주 볼 수 있어요.', '기름값이 비싸요.'], correctChoiceId: 'c',
    explanation: 'After 네, the reply should support that many people drive electric cars: you often see them on the road.',
  }),
  make({
    id: 'ch38-q027', conceptId: 'culture.automobile-industry', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 전기차는 뭐가 좋아요?\n나: (          )' },
    choices: ['매연이 안 나와요.', '기름을 많이 넣어야 해요.', '소리가 아주 커요.', '길에서 탈 수 없어요.'], correctChoiceId: 'a',
    explanation: '매연 is exhaust smoke. An electric car runs on a battery, so it has none.',
  }),
  make({
    id: 'ch38-q028', conceptId: 'culture.automobile-industry', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 회사는 자동차에 들어가는 볼트와 스프링을 만듭니다. 작은 부품이지만 하나라도 없으면 자동차를 만들 수 없습니다. 그래서 검사를 꼼꼼하게 합니다.' },
    choices: ['이 회사는 자동차를 팝니다.', '이 회사는 자동차 부품을 만듭니다.', '부품을 검사하지 않습니다.', '작은 부품은 없어도 됩니다.'], correctChoiceId: 'b',
    explanation: '볼트와 스프링 are car parts (부품). Many smaller companies make parts for the car makers.',
  }),
]
