import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch32')
const words1 = 'vocabulary.dormitory'
const grammar1 = 'grammar.janayo'
const words2 = 'vocabulary.company-cafeteria'
const grammar2 = 'grammar.a-eo-nota'
const culture = 'culture.shared-facilities'

/** Original draft practice; pending teacher review. */
export const chapter32Questions: Question[] = [
  make({
    id: 'ch32-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“복도”의 뜻을 고르십시오.',
    choices: ['stairs', 'entrance', 'shower room', 'hallway'], correctChoiceId: 'd',
    explanation: '복도 is the hallway between the rooms of a building.',
  }),
  make({
    id: 'ch32-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“규칙을 어기다”의 뜻을 고르십시오.',
    choices: ['to break rules', 'to follow rules', 'to bring someone', 'to use together'], correctChoiceId: 'a',
    explanation: '규칙 is a rule. 어기다 is to break it, and 지키다 is to follow it.',
  }),
  make({
    id: 'ch32-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“관리인”의 뜻을 고르십시오.',
    choices: ['coworker', 'caretaker', 'team leader', 'cook'], correctChoiceId: 'b',
    explanation: '관리인 is the person who looks after a building.',
  }),
  make({
    id: 'ch32-q004', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '빨래가 많아요. 그래서 지금 (          )에 가요.' },
    choices: ['조리실', '샤워실', '세탁실', '복도'], correctChoiceId: 'c',
    explanation: '빨래 is laundry, so the person goes to the laundry room: 세탁실.',
  }),
  make({
    id: 'ch32-q005', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 엘리베이터에 사람이 너무 많아요.\n나: 그럼 (          ) 걸어서 올라가요.' },
    choices: ['출입문으로', '조리실로', '세탁실로', '계단으로'], correctChoiceId: 'd',
    explanation: 'If you walk up instead of taking the elevator, you use the stairs: 계단.',
  }),
  make({
    id: 'ch32-q006', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 다른 사람하고 방을 같이 써요?\n나: 아니요, (          ) 써요.' },
    choices: ['혼자', '서로', '모두', '같이'], correctChoiceId: 'a',
    explanation: '아니요 means the person does not share the room: 혼자, alone.',
  }),
  make({
    id: 'ch32-q007', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 기숙사 방은 작지만 깨끗합니다. 세탁실과 조리실은 공용입니다. 조리실에서 요리하고 나서 꼭 청소해야 합니다. 밤 열한 시에는 관리인이 출입문을 닫습니다.' },
    choices: ['기숙사 방이 아주 넓습니다.', '요리한 후에 조리실을 청소합니다.', '기숙사에 세탁실이 없습니다.', '밤 열두 시에 출입문을 닫습니다.'], correctChoiceId: 'b',
    explanation: '요리하고 나서 꼭 청소해야 합니다 says you must clean after cooking. The door closes at eleven.',
  }),
  make({
    id: 'ch32-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '택시를 타요. 여기에서 집까지 너무 (          ).' },
    choices: ['머잖아요', '멀으잖아요', '멀잖아요', '멀어잖아요'], correctChoiceId: 'c',
    explanation: 'Add 잖아요 straight to the stem 멀. ㄹ stays: 멀잖아요.',
  }),
  make({
    id: 'ch32-q009', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '조용히 해 주세요. 아기가 (          ).' },
    choices: ['자는잖아요', '잔잖아요', '자으잖아요', '자잖아요'], correctChoiceId: 'd',
    explanation: 'Add 잖아요 straight to the stem 자: 자잖아요.',
  }),
  make({
    id: 'ch32-q010', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '오늘은 회사에 안 가요. (          ).' },
    choices: ['휴일이잖아요', '휴일잖아요', '휴일하잖아요', '휴일인잖아요'], correctChoiceId: 'a',
    explanation: '휴일 is a noun ending in a consonant, so use 이잖아요.',
  }),
  make({
    id: 'ch32-q011', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 제 우산이 어디에 있어요?\n나: 아까 책상 옆에 (          ).' },
    choices: ['놓는잖아요', '놓았잖아요', '놓을잖아요', '놓은잖아요'], correctChoiceId: 'b',
    explanation: '아까 means a little while ago, so use the past: 놓았잖아요.',
  }),
  make({
    id: 'ch32-q012', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 옷이 예쁜데 왜 안 사요?\n나: (          )' },
    choices: ['아주 싸잖아요.', '돈이 많잖아요.', '너무 비싸잖아요.', '정말 예쁘잖아요.'], correctChoiceId: 'c',
    explanation: 'The answer must be a reason not to buy it: it is too expensive, as you know.',
  }),
  make({
    id: 'ch32-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“식권”의 뜻을 고르십시오.',
    choices: ['menu board', 'food tray', 'lunchbox', 'meal ticket'], correctChoiceId: 'd',
    explanation: '식권 is the ticket you give for a meal. 식판 is the tray.',
  }),
  make({
    id: 'ch32-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“미리”의 뜻을 고르십시오.',
    choices: ['in advance', 'together', 'alone', 'still'], correctChoiceId: 'a',
    explanation: '미리 means before something happens: 미리 준비하다 is to prepare in advance.',
  }),
  make({
    id: 'ch32-q015', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“퇴식구”의 뜻을 고르십시오.',
    choices: ['serving station', 'tray return area', 'water station', 'entrance'], correctChoiceId: 'b',
    explanation: 'You take your tray to the 퇴식구 when you finish eating. You get your food at the 배식대.',
  }),
  make({
    id: 'ch32-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '물을 마시고 싶으면 (          )로 가세요.' },
    choices: ['배식대', '퇴식구', '식수대', '식단표'], correctChoiceId: 'c',
    explanation: '식수대 is where you get drinking water.',
  }),
  make({
    id: 'ch32-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 내일 점심에는 뭐가 나와요?\n나: 저기 (          )를 보세요. 이번 주 메뉴가 있어요.' },
    choices: ['식수대', '배식대', '퇴식구', '식단표'], correctChoiceId: 'd',
    explanation: 'The menu for the week is on the 식단표.',
  }),
  make({
    id: 'ch32-q018', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 아침마다 집에서 (          )을 만들어서 회사에 가져가요.' },
    choices: ['도시락', '식권', '식판', '할인'], correctChoiceId: 'a',
    explanation: 'You make a lunchbox at home and take it to work: 도시락.',
  }),
  make({
    id: 'ch32-q019', conceptId: words2, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '우리 회사 구내식당 식권은 한 장에 오천 원입니다. 열 장을 사면 할인됩니다. 그래서 저는 월요일에 식권 열 장을 삽니다. 음식이 맛있어서 동료들도 구내식당을 좋아합니다.' },
    choices: ['동료들은 구내식당을 싫어합니다.', '식권을 열 장 사면 더 쌉니다.', '식권은 한 장에 만 원입니다.', '저는 매일 식권을 한 장 삽니다.'], correctChoiceId: 'b',
    explanation: '할인됩니다 means there is a discount, so ten tickets together cost less.',
  }),
  make({
    id: 'ch32-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '내일 고향에 가요. 그래서 짐을 벌써 (          ).' },
    choices: ['싸고 놓았어요', '싼 놓았어요', '싸 놓았어요', '싸어 놓았어요'], correctChoiceId: 'c',
    explanation: '싸 + 아 joins into 싸: 싸 놓았어요, packed and ready.',
  }),
  make({
    id: 'ch32-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '반장님 전화번호를 종이에 (          ). 나중에 보세요.' },
    choices: ['쓰 놓았어요', '쓰어 놓았어요', '쓴 놓았어요', '써 놓았어요'], correctChoiceId: 'd',
    explanation: 'In 쓰다, ㅡ drops before 어: 써 놓았어요.',
  }),
  make({
    id: 'ch32-q022', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저녁에 먹으려고 고기를 미리 (          ).' },
    choices: ['구워 놓았어요', '굽어 놓았어요', '구어 놓았어요', '구운 놓았어요'], correctChoiceId: 'a',
    explanation: 'In 굽다, ㅂ changes to 우: 구우 + 어 → 구워 놓았어요.',
  }),
  make({
    id: 'ch32-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 제가 영화표를 사야 돼요?\n나: 아니요, (          ) 그냥 오세요.' },
    choices: ['표가 없어요.', '제가 벌써 사 놓았어요.', '저는 못 샀어요.', '지금 사러 가세요.'], correctChoiceId: 'b',
    explanation: 'The tickets are already bought and ready, so the other person can just come.',
  }),
  make({
    id: 'ch32-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['창문을 닫어 놓았어요.', '빵을 만들아 놓았어요.', '이름을 크게 써 놓았어요.', '방을 정리하 놓았어요.'], correctChoiceId: 'c',
    explanation: '써 놓았어요 is right. The others should be 닫아, 만들어, and 정리해.',
  }),
  make({
    id: 'ch32-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 공용 조리실을 다 쓰면 어떻게 해야 돼요?\n나: (          )' },
    choices: ['그릇을 그냥 놓고 가세요.', '불을 켜고 가세요.', '음식을 복도에 버리세요.', '깨끗하게 치우고 가세요.'], correctChoiceId: 'd',
    explanation: 'Clean up shared places for the next person: 깨끗하게 치우고 가세요.',
  }),
  make({
    id: 'ch32-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '공용 냉장고에 음식을 넣을 때는 이름과 날짜를 써 주세요. 다른 사람의 음식을 먹으면 안 됩니다. 이름이 없는 음식은 금요일에 버립니다.' },
    choices: ['음식에 이름을 써야 합니다.', '다른 사람의 음식을 먹어도 됩니다.', '이름이 없는 음식은 매일 버립니다.', '냉장고에 음식을 넣으면 안 됩니다.'], correctChoiceId: 'a',
    explanation: '이름과 날짜를 써 주세요 asks you to write your name and the date on your food.',
  }),
  make({
    id: 'ch32-q027', conceptId: 'culture.shared-facilities', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 휴게실에서 영상을 봐도 돼요?\n나: 네, 하지만 (          )' },
    choices: ['이어폰을 끼고 보세요.', '소리를 크게 하세요.', '소파에 누워서 보세요.', '탁자에 발을 올리세요.'], correctChoiceId: 'a',
    explanation: 'Other people rest in the lounge too, so use earphones: 이어폰을 끼고 보세요.',
  }),
  make({
    id: 'ch32-q028', conceptId: 'culture.shared-facilities', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '기숙사 세탁실은 여러 사람이 같이 씁니다. 밤 열 시부터 아침 일곱 시까지는 세탁기를 돌리면 안 됩니다. 세탁이 끝나면 빨래를 바로 꺼내 주세요.' },
    choices: ['밤 열한 시에 세탁기를 돌려도 됩니다.', '저녁 여덟 시에는 세탁기를 쓸 수 있습니다.', '빨래는 세탁기 안에 두면 됩니다.', '세탁실은 한 사람만 씁니다.'], correctChoiceId: 'b',
    explanation: 'The machine is off limits from 10 PM to 7 AM, so 8 PM is fine.',
  }),
]
