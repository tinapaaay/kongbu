import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'
const make = questionMaker('ch22')

/** Original draft practice; pending teacher review. */
export const chapter22Questions: Question[] = [
make({
  id: 'ch22-q001',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“콧물이 나다”의 뜻을 고르십시오.',
  choices: [
    'to have a runny nose',
    'to have a fever',
    'to cough',
    'to vomit'
  ],
  correctChoiceId: 'a',
  explanation: '콧물이 나다 means having a runny nose. Coughing is 기침을 하다.'
}),
make({
  id: 'ch22-q002',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“소화가 안 되다”의 뜻을 고르십시오.',
  choices: [
    'to feel dizzy',
    'to have indigestion',
    'to have a broken bone',
    'to feel drowsy'
  ],
  correctChoiceId: 'b',
  explanation: '소화가 안 되다 means having indigestion: food is not digesting well.'
}),
make({
  id: 'ch22-q003',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“가렵다”의 뜻을 고르십시오.',
  choices: [
    'to feel dizzy',
    'to feel drowsy',
    'to feel itchy',
    'to store'
  ],
  correctChoiceId: 'c',
  explanation: '가렵다 means feeling itchy. Feeling dizzy is 어지럽다.'
}),
make({
  id: 'ch22-q004',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'sentence-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '뼈가 부러졌어요',
    '손이 베였어요',
    '배탈이 났어요',
    '기침을 해요'
  ],
  correctChoiceId: 'd',
  explanation: 'Coughing (기침을 하다) is the cold symptom that explains wearing a mask.',
  context: {
    kind: 'sentence',
    text: '감기에 걸려서 (          ). 그래서 마스크를 썼어요.'
  }
}),
make({
  id: 'ch22-q005',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“비상약”의 뜻을 고르십시오.',
  choices: [
    'emergency medicine',
    'nutritional supplements',
    'disinfectant',
    'pain relief patch'
  ],
  correctChoiceId: 'a',
  explanation: '비상약 is emergency medicine kept ready for when someone needs it.'
}),
make({
  id: 'ch22-q006',
  conceptId: 'vocabulary.pharmacy-symptoms',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '수진 씨는 기침을 많이 했습니다.',
    '수진 씨는 열이 있었습니다.',
    '수진 씨는 회사에서 일했습니다.',
    '수진 씨는 배탈이 났습니다.'
  ],
  correctChoiceId: 'b',
  explanation: '열이 났습니다 and 열이 있었습니다 both mean Sujin had a fever. Sujin did not cough and stayed home.',
  context: {
    kind: 'passage',
    text: '수진 씨는 아침부터 머리가 아프고 열이 났습니다. 기침은 하지 않았습니다. 그래서 회사에 가지 않고 집에서 쉬었습니다.'
  }
}),
make({
  id: 'ch22-q007',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '춥으니까',
    '추으니까',
    '추우니까',
    '춥니까'
  ],
  correctChoiceId: 'c',
  explanation: 'In 춥다, ㅂ changes to 우 before 으니까, giving 추우니까.',
  context: {
    kind: 'sentence',
    text: '오늘은 날씨가 (          ) 두꺼운 옷을 입으세요.'
  }
}),
make({
  id: 'ch22-q008',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '많니까',
    '많아니까',
    '많은니까',
    '많으니까'
  ],
  correctChoiceId: 'd',
  explanation: 'The stem 많 ends in a consonant, so add 으니까: 많으니까.',
  context: {
    kind: 'sentence',
    text: '지금은 손님이 (          ) 한 시간 후에 오세요.'
  }
}),
make({
  id: 'ch22-q009',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '머니까',
    '멀니까',
    '멀으니까',
    '머으니까'
  ],
  correctChoiceId: 'a',
  explanation: 'The stem 멀 ends in ㄹ. Drop ㄹ and add 니까: 머니까.',
  context: {
    kind: 'sentence',
    text: '약국이 여기에서 (          ) 버스를 타세요.'
  }
}),
make({
  id: 'ch22-q010',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '아파서',
    '아프니까',
    '아프지만',
    '아프고'
  ],
  correctChoiceId: 'b',
  explanation: 'The sentence ends in a request, so the reason needs -(으)니까. -아서/어서 cannot come before a command or request.',
  context: {
    kind: 'sentence',
    text: '머리가 (          ) 조용히 해 주세요.'
  }
}),
make({
  id: 'ch22-q011',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 2,
  prompt: PROMPTS.correctSentence,
  choices: [
    '비가 와서 우산을 가져가세요.',
    '비가 오으니까 우산을 가져가세요.',
    '비가 오니까 우산을 가져가세요.',
    '비가 와니까 우산을 가져가세요.'
  ],
  correctChoiceId: 'c',
  explanation: '오다 becomes 오니까, and -(으)니까 can come before the command 가져가세요. 와서 cannot.'
}),
make({
  id: 'ch22-q012',
  conceptId: 'grammar.eu-nikka-reason',
  reviewStatus: 'draft',
  format: 'dialogue-completion',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '몸이 안 좋아서 내일 할까요?',
    '몸이 안 좋니까 내일 할까요?',
    '몸이 안 좋은 후에 내일 할까요?',
    '몸이 안 좋으니까 내일 할까요?'
  ],
  correctChoiceId: 'd',
  explanation: 'A reason before a suggestion with -(으)ㄹ까요? needs -(으)니까. The stem 좋 takes 으니까.',
  context: {
    kind: 'dialogue',
    text: '가: 지금 같이 산책할까요?\n나: 저는 지금 열이 나요. (          )'
  }
}),
make({
  id: 'ch22-q013',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“연고”의 뜻을 고르십시오.',
  choices: [
    'ointment',
    'pill',
    'gauze bandage',
    'mask'
  ],
  correctChoiceId: 'a',
  explanation: '연고 is ointment, which you apply to the skin: 연고를 바르다.'
}),
make({
  id: 'ch22-q014',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“붕대를 감다”의 뜻을 고르십시오.',
  choices: [
    'to apply ointment',
    'to wrap a bandage',
    'to spray medicine',
    'to take medicine'
  ],
  correctChoiceId: 'b',
  explanation: '감다 means to wrap around, so 붕대를 감다 means wrapping a bandage.'
}),
make({
  id: 'ch22-q015',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“소독약”의 뜻을 고르십시오.',
  choices: [
    'pill',
    'band-aid',
    'disinfectant',
    'nutritional supplements'
  ],
  correctChoiceId: 'c',
  explanation: '소독약 is disinfectant. The related action is 소독을 하다, to disinfect.'
}),
make({
  id: 'ch22-q016',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“영양제”의 뜻을 고르십시오.',
  choices: [
    'ointment',
    'adhesive plaster',
    'emergency medicine',
    'nutritional supplements'
  ],
  correctChoiceId: 'd',
  explanation: '영양제 means nutritional supplements, rather than medicine kept for emergencies.'
}),
make({
  id: 'ch22-q017',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'sentence-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '파스를 붙였어요',
    '알약을 먹었어요',
    '마스크를 썼어요',
    '영양제를 먹었어요'
  ],
  correctChoiceId: 'a',
  explanation: 'A pain relief patch (파스) goes on the sore place itself, shown by 아픈 곳에.',
  context: {
    kind: 'sentence',
    text: '어깨가 아파요. 그래서 아픈 곳에 (          ).'
  }
}),
make({
  id: 'ch22-q018',
  conceptId: 'vocabulary.medicines-and-treatments',
  reviewStatus: 'draft',
  format: 'sentence-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '마스크를 썼어요',
    '밴드를 붙였어요',
    '기침을 했어요',
    '열이 났어요'
  ],
  correctChoiceId: 'b',
  explanation: 'After disinfecting a small cut, a band-aid goes on the finger: 밴드를 붙이다.',
  context: {
    kind: 'sentence',
    text: '손가락이 조금 베였어요. 먼저 소독을 하고 손가락에 (          ).'
  }
}),
make({
  id: 'ch22-q019',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '바르은 후에',
    '발라 후에',
    '바른 후에',
    '바를 후에'
  ],
  correctChoiceId: 'c',
  explanation: 'The stem 바르 ends in a vowel, so add ㄴ 후에: 바른 후에.',
  context: {
    kind: 'sentence',
    text: '연고를 (          ) 손을 씻었어요.'
  }
}),
make({
  id: 'ch22-q020',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '읽는 후에',
    '읽을 후에',
    '읽어 후에',
    '읽은 후에'
  ],
  correctChoiceId: 'd',
  explanation: 'The stem 읽 ends in a consonant, so add 은 후에: 읽은 후에.',
  context: {
    kind: 'sentence',
    text: '설명을 (          ) 약을 드세요.'
  }
}),
make({
  id: 'ch22-q021',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '만든 후에',
    '만들은 후에',
    '만들 후에',
    '만드는 후에'
  ],
  correctChoiceId: 'a',
  explanation: 'The stem 만들 ends in ㄹ. Drop ㄹ and add ㄴ 후에: 만든 후에.',
  context: {
    kind: 'sentence',
    text: '음식을 (          ) 식탁을 닦았어요.'
  }
}),
make({
  id: 'ch22-q022',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '한 후에',
    '후에',
    '은 후에',
    '하는 후에'
  ],
  correctChoiceId: 'b',
  explanation: '삼십 분 is a noun phrase for an amount of time, so use 후에 by itself: thirty minutes later.',
  context: {
    kind: 'sentence',
    text: '약이 아직 안 나왔어요. 삼십 분 (          ) 다시 오세요.'
  }
}),
make({
  id: 'ch22-q023',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '저녁을 먹은 후에 운동을 합니다.',
    '샤워를 한 후에 운동을 합니다.',
    '샤워를 한 후에 저녁을 먹습니다.',
    '운동을 한 후에 퇴근합니다.'
  ],
  correctChoiceId: 'c',
  explanation: 'The order is work, exercise, shower, then dinner. Dinner comes after the shower.',
  context: {
    kind: 'passage',
    text: '저는 퇴근한 후에 운동을 합니다. 운동을 한 후에 샤워를 합니다. 그리고 저녁을 먹습니다.'
  }
}),
make({
  id: 'ch22-q024',
  conceptId: 'grammar.eun-hue-after',
  reviewStatus: 'draft',
  format: 'dialogue-completion',
  difficulty: 2,
  prompt: PROMPTS.blank,
  choices: [
    '회의가 끝난 후에 전화했어요.',
    '회의가 끝는 후에 전화해 주세요.',
    '회의가 끝나니까 전화했어요.',
    '회의가 끝난 후에 전화해 주세요.'
  ],
  correctChoiceId: 'd',
  explanation: 'The caller asks when to call, so request a call after the meeting ends. 끝나다 becomes 끝난 후에.',
  context: {
    kind: 'dialogue',
    text: '가: 언제 다시 전화할까요?\n나: 지금 회의를 하고 있어요. (          )'
  }
}),
make({
  id: 'ch22-q025',
  conceptId: 'culture.buying-medicine',
  reviewStatus: 'draft',
  format: 'dialogue-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '약국',
    '우체국',
    '은행',
    '도서관'
  ],
  correctChoiceId: 'a',
  explanation: 'A prescription (처방전) from a hospital is taken to a pharmacy, 약국, to get the medicine.',
  context: {
    kind: 'dialogue',
    text: '가: 병원에서 처방전을 받았어요. 약은 어디에서 사요?\n나: 처방전을 가지고 (          )에 가세요.'
  }
}),
make({
  id: 'ch22-q026',
  conceptId: 'culture.buying-medicine',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '약국에서 진통제를 샀습니다.',
    '편의점에서 약을 샀습니다.',
    '처방전을 받은 후에 약을 샀습니다.',
    '편의점에 약이 없었습니다.'
  ],
  correctChoiceId: 'b',
  explanation: 'The pharmacy was closed, so the writer bought a pain reliever at a convenience store without a prescription.',
  context: {
    kind: 'passage',
    text: '밤에 머리가 아팠습니다. 약국이 문을 닫아서 편의점에 갔습니다. 처방전은 없었지만 진통제를 샀습니다.'
  }
}),
  make({
    id: 'ch22-q027', conceptId: 'culture.buying-medicine', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 머리가 아파요. 그런데 약국이 문을 닫았어요.\n나: (          )에도 진통제가 있어요.' },
    choices: ['편의점', '은행', '우체국', '세탁소'], correctChoiceId: 'a',
    explanation: 'Convenience stores (편의점) sell a few basic medicines, such as pain relievers.',
  }),
  make({
    id: 'ch22-q028', conceptId: 'culture.buying-medicine', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '감기에 걸려서 병원에 갔습니다. 처방전을 받고 약국에서 약을 샀습니다. 약 봉투에 “하루 세 번, 식사 후에 드세요.”라고 쓰여 있습니다.' },
    choices: ['약을 하루에 한 번 먹습니다.', '밥을 먹은 후에 약을 먹어야 합니다.', '병원에서 약을 샀습니다.', '처방전을 받지 않았습니다.'], correctChoiceId: 'b',
    explanation: '식사 후에 드세요 means take it after meals, three times a day.',
  }),
]
