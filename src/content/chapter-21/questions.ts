import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const q = questionMaker('ch21')

/** Original draft practice; pending teacher review. */
export const chapter21Questions: Question[] = [
  /* ---------- Hospital registration and consultations ---------- */
  q({
    id: 'ch21-q001', conceptId: 'vocabulary.hospital-visit', format: 'vocabulary', difficulty: 1,
    prompt: '“접수를 하다”의 뜻을 고르십시오.',
    choices: ['to register', 'to wait', 'to take one’s temperature', 'to call'], correctChoiceId: 'a',
    explanation: '접수를 하다 means to register, usually the first step at the front desk. 기다리다 is to wait.',
  }),
  q({
    id: 'ch21-q002', conceptId: 'vocabulary.hospital-visit', format: 'vocabulary', difficulty: 1,
    prompt: '“주사를 맞다”의 뜻을 고르십시오.',
    choices: ['to give an injection', 'to get an injection', 'to undergo surgery', 'to take an x-ray'], correctChoiceId: 'b',
    explanation: 'The patient 주사를 맞다 (gets an injection). The person giving it 주사를 놓다.',
  }),
  q({
    id: 'ch21-q003', conceptId: 'vocabulary.hospital-visit', format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '간호사가 환자에게 주사를 (          ).' },
    choices: ['맞았어요', '받았어요', '놓았어요', '찍었어요'], correctChoiceId: 'c',
    explanation: 'The nurse gives the injection to the patient, so use 놓다. 맞다 describes the patient’s side.',
  }),
  q({
    id: 'ch21-q004', conceptId: 'vocabulary.hospital-visit', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '열이 나요. 그래서 간호사가 체온을 (          ).' },
    choices: ['찍었어요', '놓았어요', '불렀어요', '쟀어요'], correctChoiceId: 'd',
    explanation: '체온 (body temperature) goes with 재다, to measure: 체온을 쟀어요.',
  }),
  q({
    id: 'ch21-q005', conceptId: 'vocabulary.hospital-visit', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 (          )에 약 이름이 있어요. 약국에 가서 보여 주세요.' },
    choices: ['처방전', '신분증', '진료실', '전화번호'], correctChoiceId: 'a',
    explanation: 'A 처방전 (prescription) lists the medicine, and you show it at the pharmacy. 신분증 is an identification card.',
  }),
  q({
    id: 'ch21-q006', conceptId: 'vocabulary.hospital-visit', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '수미 씨는 어제 병원에 갔습니다. 접수를 하고 삼십 분 기다렸습니다. 진료를 받고 엑스레이도 찍었습니다. 주사는 안 맞았습니다.' },
    choices: ['수미 씨는 주사를 맞았습니다.', '수미 씨는 엑스레이를 찍었습니다.', '수미 씨는 접수를 안 했습니다.', '수미 씨는 안 기다렸습니다.'], correctChoiceId: 'b',
    explanation: '엑스레이도 찍었습니다 says she also had an x-ray. She registered, waited thirty minutes, and got no injection.',
  }),

  /* ---------- -(으)면 ---------- */
  q({
    id: 'ch21-q007', conceptId: 'grammar.eu-myeon-condition', format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '지하철을 (          ) 회사까지 이십 분 걸려요.' },
    choices: ['타으면', '타아면', '타면', '탈면'], correctChoiceId: 'c',
    explanation: '타 ends in a vowel, so add 면 directly: 타면.',
  }),
  q({
    id: 'ch21-q008', conceptId: 'grammar.eu-myeon-condition', format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 책을 다 (          ) 저한테 주세요.' },
    choices: ['읽면', '읽어면', '읽우면', '읽으면'], correctChoiceId: 'd',
    explanation: '읽 ends in a consonant other than ㄹ, so add 으면: 읽으면.',
  }),
  q({
    id: 'ch21-q009', conceptId: 'grammar.eu-myeon-condition', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아침에 창문을 (          ) 방이 시원해요.' },
    choices: ['열면', '열으면', '여면', '열어면'], correctChoiceId: 'a',
    explanation: '열 ends in ㄹ. Keep the ㄹ and add 면 without 으: 열면.',
  }),
  q({
    id: 'ch21-q010', conceptId: 'grammar.eu-myeon-condition', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖이 (          ) 이 코트를 입으세요.' },
    choices: ['춥으면', '추우면', '춥면', '추면'], correctChoiceId: 'b',
    explanation: 'In 춥다, ㅂ changes to 우 before 으면, giving 추우면.',
  }),
  q({
    id: 'ch21-q011', conceptId: 'grammar.eu-myeon-condition', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 한국어 시험이 끝나면 뭘 하고 싶어요?\n나: (          )' },
    choices: ['시험이 어려웠어요.', '교실에서 시험을 봤어요.', '친구하고 여행을 가고 싶어요.', '시험이 아직 안 끝났어요.'], correctChoiceId: 'c',
    explanation: 'The question asks what you want to do once the test is over, so answer with a plan: 여행을 가고 싶어요.',
  }),
  q({
    id: 'ch21-q012', conceptId: 'grammar.eu-myeon-condition', format: 'grammar', difficulty: 3,
    prompt: PROMPTS.correctSentence,
    choices: ['노래를 듣으면 기분이 좋아요.', '케이크를 만들으면 같이 먹어요.', '문제가 어렵으면 물어보세요.', '길이 막히면 지하철을 타세요.'], correctChoiceId: 'd',
    explanation: '막히다 → 막히면 is right. The others should be 들으면, 만들면 and 어려우면.',
  }),

  /* ---------- Body parts and symptoms ---------- */
  q({
    id: 'ch21-q013', conceptId: 'vocabulary.body-symptoms', format: 'vocabulary', difficulty: 1,
    prompt: '“무릎”의 뜻을 고르십시오.',
    choices: ['knee', 'ankle', 'wrist', 'shoulder'], correctChoiceId: 'a',
    explanation: '무릎 is the knee. 발목 is the ankle, 손목 the wrist and 어깨 the shoulder.',
  }),
  q({
    id: 'ch21-q014', conceptId: 'vocabulary.body-symptoms', format: 'vocabulary', difficulty: 1,
    prompt: '“허리”의 뜻을 고르십시오.',
    choices: ['chest', 'waist', 'stomach', 'finger'], correctChoiceId: 'b',
    explanation: '허리 is the waist. 가슴 is the chest and 배 is the stomach.',
  }),
  q({
    id: 'ch21-q015', conceptId: 'vocabulary.body-symptoms', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '(          )가 아파서 치과에 갔어요.' },
    choices: ['귀', '다리', '이', '머리'], correctChoiceId: 'c',
    explanation: '치과 is a dental clinic, so the problem is 이, a tooth.',
  }),
  q({
    id: 'ch21-q016', conceptId: 'vocabulary.body-symptoms', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제 비를 맞아서 감기에 (          ).' },
    choices: ['다쳤어요', '났어요', '아팠어요', '걸렸어요'], correctChoiceId: 'd',
    explanation: 'To catch a cold is 감기에 걸리다. The particle 에 goes with 걸리다.',
  }),
  q({
    id: 'ch21-q017', conceptId: 'vocabulary.body-symptoms', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '축구를 할 때 발목을 (          ).' },
    choices: ['다쳤어요', '걸렸어요', '났어요', '쟀어요'], correctChoiceId: 'a',
    explanation: 'Use 을/를 다치다 for injuring a part of the body: 발목을 다쳤어요.',
  }),
  q({
    id: 'ch21-q018', conceptId: 'vocabulary.body-symptoms', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 어제저녁부터 배가 아파요. 그래서 아침을 못 먹었어요. 머리는 안 아파요. 점심시간에 병원에 갈 거예요.' },
    choices: ['저는 머리가 아파요.', '저는 배가 아파요.', '저는 아침을 많이 먹었어요.', '저는 어제 병원에 갔어요.'], correctChoiceId: 'b',
    explanation: '배가 아파요 says the stomach hurts. The writer’s head is fine, and the hospital visit is still to come.',
  }),

  /* ---------- -지 마세요 ---------- */
  q({
    id: 'ch21-q019', conceptId: 'grammar.ji-maseyo-prohibition', format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '아기가 자고 있어요. 크게 (          ).' },
    choices: ['이야기해지 마세요', '이야기하으지 마세요', '이야기하지 마세요', '이야기할지 마세요'], correctChoiceId: 'c',
    explanation: 'Remove 다 from 이야기하다 and add 지 마세요: 이야기하지 마세요.',
  }),
  q({
    id: 'ch21-q020', conceptId: 'grammar.ji-maseyo-prohibition', format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 기계는 아주 뜨거워요. 손으로 (          ).' },
    choices: ['만져지 마세요', '만지 마세요', '만지으지 마세요', '만지지 마세요'], correctChoiceId: 'd',
    explanation: 'The stem of 만지다 is 만지. Keep all of it and add 지 마세요: 만지지 마세요.',
  }),
  q({
    id: 'ch21-q021', conceptId: 'grammar.ji-maseyo-prohibition', format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '밖이 시끄러워요. 창문을 (          ).' },
    choices: ['열지 마세요', '열으지 마세요', '여지 마세요', '열어지 마세요'], correctChoiceId: 'a',
    explanation: 'The stem 열 stays the same before 지: 열지 마세요. Don’t drop the ㄹ or add 으.',
  }),
  q({
    id: 'ch21-q022', conceptId: 'grammar.ji-maseyo-prohibition', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 여기에서 사진을 찍고 싶어요.\n나: 죄송하지만 박물관 안에서는 (          )' },
    choices: ['사진을 찍으세요.', '사진을 찍지 마세요.', '사진을 찍을게요.', '사진을 찍고 있어요.'], correctChoiceId: 'b',
    explanation: '죄송하지만 signals a refusal, so the staff member forbids it: 찍지 마세요.',
  }),
  q({
    id: 'ch21-q023', conceptId: 'grammar.ji-maseyo-prohibition', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 우유는 지난달에 샀어요. 냄새가 안 좋아요.\n나: 그럼 (          )' },
    choices: ['많이 드세요.', '동생한테 주세요.', '마시지 마세요.', '컵에 넣으세요.'], correctChoiceId: 'c',
    explanation: 'The milk is old and smells bad, so the advice is not to drink it: 마시지 마세요.',
  }),
  q({
    id: 'ch21-q024', conceptId: 'grammar.ji-maseyo-prohibition', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '수영장 안내\n먼저 샤워를 하세요.\n물 옆에서 뛰지 마세요.\n음식은 밖에서 드세요.' },
    choices: ['샤워를 하지 마세요.', '수영장 안에서 식사하세요.', '물 옆에서 빨리 뛰세요.', '수영장 안에서 음식을 먹지 마세요.'], correctChoiceId: 'd',
    explanation: 'The sign says to eat outside (밖에서 드세요), which means not eating inside the pool area.',
  }),

  /* ---------- The Korean medical system ---------- */
  q({
    id: 'ch21-q025', conceptId: 'culture.medical-system', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 감기에 걸려서 집 근처 의원에 갔어요. 의원은 작지만 의사 선생님이 아주 친절했어요. 예약을 안 했지만 십 분만 기다렸어요.' },
    choices: ['저는 동네 의원에 갔어요.', '저는 큰 병원에서 수술을 받았어요.', '저는 예약을 하고 갔어요.', '저는 한 시간 기다렸어요.'], correctChoiceId: 'a',
    explanation: '집 근처 의원 is a neighborhood clinic, the usual first stop. The writer had no reservation and waited ten minutes.',
  }),
  q({
    id: 'ch21-q026', conceptId: 'culture.medical-system', format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 눈병이 났어요. 어디에 가야 돼요?\n나: (          )에 가 보세요.' },
    choices: ['치과', '안과', '정형외과', '피부과'], correctChoiceId: 'b',
    explanation: '안과 is the eye clinic (ophthalmology). 치과 is for teeth, 정형외과 for bones and joints, and 피부과 for skin.',
  }),
  q({
    id: 'ch21-q027', conceptId: 'culture.medical-system', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이가 너무 아파요.\n나: 그럼 (          )에 가세요.' },
    choices: ['안과', '소아청소년과', '치과', '피부과'], correctChoiceId: 'c',
    explanation: '이 is tooth, so you need a dentist: 치과. 안과 is for eyes and 피부과 for skin.',
  }),
  q({
    id: 'ch21-q028', conceptId: 'culture.medical-system', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 배가 아파서 내과에 갔어요. 그런데 신분증이 없어서 집에 다시 갔다 왔어요. 그 후에 의사 선생님을 만나고 약도 받았어요.' },
    choices: ['처음부터 신분증이 있었어요.', '눈이 아파서 병원에 갔어요.', '의사 선생님을 못 만났어요.', '병원에서 신분증이 필요했어요.'], correctChoiceId: 'd',
    explanation: 'The writer went home to get an ID card, so the clinic needed it. Bring your ID or health insurance card.',
  }),
]
