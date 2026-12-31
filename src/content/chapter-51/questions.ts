import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch51')
const words1 = 'vocabulary.hotel-supplies'
const grammar1 = 'grammar.atdaga'
const words2 = 'vocabulary.room-cleaning'
const grammar2 = 'grammar.banmal'
const culture = 'culture.tourist-spots'

/** Original draft practice; pending teacher review. */
export const chapter51Questions: Question[] = [
  make({
    id: 'ch51-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“수건”의 뜻을 고르십시오.',
    choices: ['soap', 'towel', 'toothbrush', 'handle'], correctChoiceId: 'b',
    explanation: '수건 is a towel: you dry yourself with it.',
  }),
  make({
    id: 'ch51-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“치약”의 뜻을 고르십시오.',
    choices: ['shampoo', 'bottled water', 'body wash', 'toothpaste'], correctChoiceId: 'd',
    explanation: '치약 is toothpaste. 칫솔 is the toothbrush.',
  }),
  make({
    id: 'ch51-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“손잡이”의 뜻을 고르십시오.',
    choices: ['handle', 'curtain', 'plug', 'cart'], correctChoiceId: 'a',
    explanation: '손잡이 is the part of a door or bag that you hold with your hand.',
  }),
  make({
    id: 'ch51-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '햇빛이 너무 강하니까 (          ).' },
    choices: ['비누를 쓰세요', '플러그를 빼세요', '커튼을 치세요', '수건을 접으세요'], correctChoiceId: 'c',
    explanation: '커튼을 치다 is to draw the curtains, which keeps the sun out.',
  }),
  make({
    id: 'ch51-q005', conceptId: words1, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '선풍기를 다 쓴 후에는 (          )를 빼 주세요.' },
    choices: ['방향제', '플러그', '대걸레', '린스'], correctChoiceId: 'b',
    explanation: 'After using something electric, unplug it: 플러그를 빼다.',
  }),
  make({
    id: 'ch51-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 화장실에서 냄새가 좀 나요.\n나: 그럼 (          )를 놓을까요?' },
    choices: ['칫솔', '전화선', '손잡이', '방향제'], correctChoiceId: 'd',
    explanation: '방향제 is an air freshener. It makes a room smell better.',
  }),
  make({
    id: 'ch51-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저희 호텔은 환경을 위해서 칫솔과 치약을 드리지 않습니다. 필요하시면 일 층 편의점에서 사실 수 있습니다. 수건을 더 원하시면 0번으로 전화해 주세요. 생수는 매일 두 병씩 무료로 드립니다.' },
    choices: ['생수는 돈을 내지 않습니다.', '칫솔은 방에 있습니다.', '수건은 편의점에서 삽니다.', '치약은 무료입니다.'], correctChoiceId: 'a',
    explanation: '생수는 매일 두 병씩 무료로 드립니다: the water is free.',
  }),
  make({
    id: 'ch51-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '코트를 (          ) 더워서 벗었어요.' },
    choices: ['입는다가', '입으다가', '입었다가', '입겠다가'], correctChoiceId: 'c',
    explanation: 'The coat was on, and then it came off: 입었다가.',
  }),
  make({
    id: 'ch51-q009', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '호텔을 (          ) 취소했어요.' },
    choices: ['예약했다가', '예약핬다가', '예약하았다가', '예약한다가'], correctChoiceId: 'a',
    explanation: '하다 becomes 했다가: 예약했다가 취소했어요.',
  }),
  make({
    id: 'ch51-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '불을 (          ) 다시 켰어요.' },
    choices: ['끄었다가', '껐다가', '끘다가', '끄였다가'], correctChoiceId: 'b',
    explanation: 'In 끄다, ㅡ drops before 었: 껐다가.',
  }),
  make({
    id: 'ch51-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 부산에서 언제 돌아왔어요?\n나: (          )' },
    choices: ['부산에 가다가 돌아왔어요.', '부산에 갈게요.', '부산은 바다가 예뻐요.', '금요일에 갔다가 어제 왔어요.'], correctChoiceId: 'd',
    explanation: 'The person got to Busan and came back later, so use 갔다가.',
  }),
  make({
    id: 'ch51-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['책을 빌렸다가 돌려줬어요.', '문을 열았다가 닫았어요.', '의자에 앉었다가 일어났어요.', '편지를 썼는다가 버렸어요.'], correctChoiceId: 'a',
    explanation: '빌렸다가 is right. The others should be 열었다가, 앉았다가, and 썼다가.',
  }),
  make({
    id: 'ch51-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“옷걸이”의 뜻을 고르십시오.',
    choices: ['slippers', 'remote control', 'hanger', 'stain'], correctChoiceId: 'c',
    explanation: '옷걸이 is a hanger: you hang clothes on it.',
  }),
  make({
    id: 'ch51-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“얼룩”의 뜻을 고르십시오.',
    choices: ['snack', 'stain', 'light', 'duvet cover'], correctChoiceId: 'b',
    explanation: '얼룩 is a stain: a dirty mark on cloth or another surface.',
  }),
  make({
    id: 'ch51-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“객실”의 뜻을 고르십시오.',
    choices: ['kitchen', 'elevator', 'front desk', 'guest room'], correctChoiceId: 'd',
    explanation: '객실 is a guest room in a hotel.',
  }),
  make({
    id: 'ch51-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '텔레비전 채널을 바꾸고 싶은데 (          )이 안 보여요.' },
    choices: ['리모컨', '옷걸이', '스낵', '전등'], correctChoiceId: 'a',
    explanation: 'You change channels with the remote control: 리모컨.',
  }),
  make({
    id: 'ch51-q017', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '공원에 떨어진 (          ) 깨끗하게 만들었어요.' },
    choices: ['시트를 교체해서', '스위치를 꺼서', '쓰레기를 주워서', '커튼을 쳐서'], correctChoiceId: 'c',
    explanation: 'Picking up trash makes a park clean: 쓰레기를 줍다 → 주워서.',
  }),
  make({
    id: 'ch51-q018', conceptId: words2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 방이 너무 어두워요.\n나: 문 옆에 있는 (          )를 켜 보세요.' },
    choices: ['화장대', '슬리퍼', '이불보', '스위치'], correctChoiceId: 'd',
    explanation: 'You turn on the switch to get light: 스위치를 켜다.',
  }),
  make({
    id: 'ch51-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '객실에 들어가기 전에 먼저 문을 두드리세요. 문에 DND 카드가 있으면 들어가지 마세요. 청소할 때는 손님의 물건을 옮기지 마세요. 버릴 물건인지 모르면 꼭 물어보세요.' },
    choices: ['손님의 물건을 정리해서 옮깁니다.', 'DND 카드가 있으면 들어가지 않습니다.', '문을 두드리지 않아도 됩니다.', '모르는 물건은 바로 버립니다.'], correctChoiceId: 'b',
    explanation: 'DND 카드가 있으면 들어가지 마세요: don’t go in when the card is on the door.',
  }),
  make({
    id: 'ch51-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 숙제 다 했어?\n나: (          ), 다 했어.' },
    choices: ['네요', '아니', '안녕', '응'], correctChoiceId: 'd',
    explanation: '응 is the casual word for 네.',
  }),
  make({
    id: 'ch51-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '수지야, 우리 내일 같이 도서관에 (          ).' },
    choices: ['갑시다', '가자', '가십시오', '가시죠'], correctChoiceId: 'b',
    explanation: '수지야 shows they are close friends, so the casual suggestion is 가자.',
  }),
  make({
    id: 'ch51-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 사람은 내 (          ).' },
    choices: ['동생이야', '동생야', '동생이에', '동생이아'], correctChoiceId: 'a',
    explanation: '동생 ends in a consonant, so add 이야: 동생이야.',
  }),
  make({
    id: 'ch51-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 사장님, 지금 시간 있으세요?\n나: 네, 무슨 일이에요?\n가: (          )' },
    choices: ['나 좀 도와줘.', '빨리 와.', '여쭤볼 게 있어요.', '응, 있어.'], correctChoiceId: 'c',
    explanation: 'You are talking to your boss, so don’t use casual speech. Only 여쭤볼 게 있어요 is polite.',
  }),
  make({
    id: 'ch51-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['저는 학생이야.', '민수 씨, 밥 먹어라요.', '아버지, 뭐 하니?', '나는 지금 집에 가.'], correctChoiceId: 'd',
    explanation: '나는 지금 집에 가 is right. Don’t mix 저 with casual endings, 어라 can’t take 요, and 하니 is rude to your father.',
  }),
  make({
    id: 'ch51-q025', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지난 연휴에 전주에 갔다 왔습니다. 한옥 마을에서 한복을 입고 사진을 찍었습니다. 점심에는 비빔밥을 먹었는데 정말 맛있었습니다. 사람이 많아서 방을 구하기가 힘들었습니다. 다음에는 미리 예약할 겁니다.' },
    choices: ['사람이 없어서 조용했습니다.', '한복을 입어 보지 못했습니다.', '다음에는 일찍 예약하려고 합니다.', '비빔밥이 맛없었습니다.'], correctChoiceId: 'c',
    explanation: '다음에는 미리 예약할 겁니다: next time they will book early.',
  }),
  make({
    id: 'ch51-q026', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국에서 제일 높은 산을 보고 싶어요.\n나: (          )' },
    choices: ['그럼 제주도에 가 보세요.', '그럼 명동에 가 보세요.', '그럼 경복궁에 가 보세요.', '그럼 부산 바다에 가 보세요.'], correctChoiceId: 'a',
    explanation: 'Hallasan, the highest mountain in South Korea, is on Jeju Island.',
  }),
  make({
    id: 'ch51-q027', conceptId: 'culture.tourist-spots', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 도시의 지도가 필요한데 어디에서 받을 수 있어요?\n나: (          )' },
    choices: ['세탁소에 맡기면 돼요.', '저는 지도를 잘 못 봐요.', '관광 안내소에 가면 무료로 줘요.', '어제 사진을 많이 찍었어요.'], correctChoiceId: 'c',
    explanation: '어디에서 asks where. A tourist office (관광 안내소) often has free maps.',
  }),
  make({
    id: 'ch51-q028', conceptId: 'culture.tourist-spots', format: 'reading', difficulty: 3,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '지난 주말에 경주로 여행을 갔다 왔습니다. 불국사와 석굴암을 구경했는데 단풍이 들어서 정말 아름다웠습니다. 사람이 많을 것 같아서 기차표는 한 달 전에 예매했습니다.' },
    choices: ['경주에서 바다를 구경했습니다.', '기차표를 사지 못했습니다.', '여름에 여행을 했습니다.', '가을에 경주에 갔습니다.'], correctChoiceId: 'd',
    explanation: '단풍 is autumn leaves, so the trip was in fall.',
  }),
]
