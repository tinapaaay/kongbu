import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'

const make = questionMaker('ch28')
const words1 = 'vocabulary.lunar-new-year'
const grammar1 = 'grammar.go-naseo'
const words2 = 'vocabulary.chuseok'
const grammar2 = 'grammar.eul-jul-alda'
const culture = 'culture.korean-traditional-holidays'

/** Original draft practice; pending teacher review. */
export const chapter28Questions: Question[] = [
  make({
    id: 'ch28-q001', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“세배하다”의 뜻을 고르십시오.',
    choices: ['to do the New Year’s bow', 'to make a wish', 'to visit ancestral graves', 'to gather'], correctChoiceId: 'a',
    explanation: '세배하다 is the deep bow made to older people at the New Year. Bowing in general is 절하다.',
  }),
  make({
    id: 'ch28-q002', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“연휴”의 뜻을 고르십시오.',
    choices: ['tradition', 'long holiday', 'the day before', 'full moon'], correctChoiceId: 'b',
    explanation: '연휴 is several days off in a row.',
  }),
  make({
    id: 'ch28-q003', conceptId: words1, format: 'vocabulary', difficulty: 1,
    prompt: '“덕담을 듣다”의 뜻을 고르십시오.',
    choices: ['to give well-wishing remarks', 'to receive new year’s cash gift', 'to receive well-wishing remarks', 'to hold a memorial service for ancestors'], correctChoiceId: 'c',
    explanation: '덕담 is a kind wish for someone. 듣다 means you hear it; the person saying it 덕담을 하다.',
  }),
  make({
    id: 'ch28-q004', conceptId: words1, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 할머니께 세배했어요?\n나: 네. 할머니께서 저에게 (          )을 주셨어요.' },
    choices: ['축의금', '월급', '조의금', '세뱃돈'], correctChoiceId: 'd',
    explanation: 'After 세배, older people often give 세뱃돈. 축의금 is for a wedding and 조의금 for a funeral.',
  }),
  make({
    id: 'ch28-q005', conceptId: words1, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '하늘에 연이 많아요. 아이들이 공원에서 (          )를 해요.' },
    choices: ['연날리기', '윷놀이', '제기차기', '줄다리기'], correctChoiceId: 'a',
    explanation: '연 is a kite, so the children are flying kites: 연날리기.',
  }),
  make({
    id: 'ch28-q006', conceptId: words1, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '이번 설날에 저는 한국 친구 집에 갔습니다. 먼저 친구 부모님께 세배를 했습니다. 부모님께서 저에게 세뱃돈을 주셨습니다. 오후에는 다 같이 윷놀이를 했습니다.' },
    choices: ['설날에 고향에 갔습니다.', '친구 부모님께 세배했습니다.', '세뱃돈을 못 받았습니다.', '혼자 윷놀이를 했습니다.'], correctChoiceId: 'b',
    explanation: '친구 부모님께 세배를 했습니다 means the writer bowed to the friend’s parents, who then gave 세뱃돈. Everyone played 윷놀이 together.',
  }),
  make({
    id: 'ch28-q007', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 이를 (          ) 잠을 자요.' },
    choices: ['닦으고 나서', '닦아고 나서', '닦고 나서', '닦았고 나서'], correctChoiceId: 'c',
    explanation: 'Add 고 나서 straight to the stem 닦.',
  }),
  make({
    id: 'ch28-q008', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '어제 숙제를 (          ) 친구를 만났어요.' },
    choices: ['했고 나서', '해고 나서', '하으고 나서', '하고 나서'], correctChoiceId: 'd',
    explanation: 'Add 고 나서 to 하. Only the last verb, 만났어요, shows the past.',
  }),
  make({
    id: 'ch28-q009', conceptId: grammar1, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '소설을 다 (          ) 친구에게 줬어요.' },
    choices: ['읽고 나서', '읽으고 나서', '읽어고 나서', '읽었고 나서'], correctChoiceId: 'a',
    explanation: 'Add 고 나서 straight to the stem 읽. 줬어요 already shows the past.',
  }),
  make({
    id: 'ch28-q010', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 보통 언제 커피를 마셔요?\n나: (          )' },
    choices: ['점심을 먹으러 가요.', '점심을 먹고 나서 마셔요.', '점심을 먹고 싶어요.', '커피를 사 주세요.'], correctChoiceId: 'b',
    explanation: '언제 asks when: after eating lunch, 점심을 먹고 나서.',
  }),
  make({
    id: 'ch28-q011', conceptId: grammar1, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 청소를 먼저 할까요?\n나: 아니요. (          )' },
    choices: ['청소를 하고 나서 빨래해요.', '청소를 하고 나서 쉬어요.', '빨래를 하고 나서 청소해요.', '지금 청소해요.'], correctChoiceId: 'c',
    explanation: '아니요 means cleaning is not first. 빨래를 하고 나서 청소해요 puts the laundry first.',
  }),
  make({
    id: 'ch28-q012', conceptId: grammar1, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['옷을 입으고 나서 나갔어요.', '일을 끝냈고 나서 쉬었어요.', '편지를 써고 나서 우체국에 갔어요.', '약을 먹고 나서 잤어요.'], correctChoiceId: 'd',
    explanation: '먹고 나서 is right. The others should be 입고, 끝내고, and 쓰고.',
  }),
  make({
    id: 'ch28-q013', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“성묘하다”의 뜻을 고르십시오.',
    choices: ['to visit ancestral graves', 'to set up the memorial table', 'to do the New Year’s bow', 'to visit parents'], correctChoiceId: 'a',
    explanation: '성묘하다 is to visit and care for family graves. Many families do it around 추석.',
  }),
  make({
    id: 'ch28-q014', conceptId: words2, format: 'vocabulary', difficulty: 1,
    prompt: '“모이다”의 뜻을 고르십시오.',
    choices: ['to see/visit (honorific)', 'to gather', 'to bow', 'to make a wish'], correctChoiceId: 'b',
    explanation: '모이다 is for people coming together: 가족들이 모여요.',
  }),
  make({
    id: 'ch28-q015', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '추석에 먹는 떡의 이름은 (          )이에요.' },
    choices: ['떡국', '비빔밥', '송편', '삼겹살'], correctChoiceId: 'c',
    explanation: '송편 is the rice cake (떡) for 추석. 떡국 is a soup made with rice cakes.',
  }),
  make({
    id: 'ch28-q016', conceptId: words2, format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '추석은 9월 25일이에요. 추석 (          )은 9월 24일이에요.' },
    choices: ['다음 날', '주말', '오늘', '전날'], correctChoiceId: 'd',
    explanation: 'The 24th comes one day before the 25th, so it is 전날, the day before.',
  }),
  make({
    id: 'ch28-q017', conceptId: words2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 추석에 뭐 할 거예요?\n나: 부모님을 만나러 고향에 (          ).' },
    choices: ['내려갈 거예요', '장만할 거예요', '빌 거예요', '차릴 거예요'], correctChoiceId: 'a',
    explanation: '고향에 내려가다 is to go back to your hometown.',
  }),
  make({
    id: 'ch28-q018', conceptId: words2, format: 'sentence-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이번 주말에 할아버지를 (          ) 싶어요.' },
    choices: ['빌고', '뵙고', '차리고', '장만하고'], correctChoiceId: 'b',
    explanation: '뵙다 is the respectful word for seeing someone older: 할아버지를 뵙고 싶어요.',
  }),
  make({
    id: 'ch28-q019', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 한글을 (          ).' },
    choices: ['읽 줄 알아요', '읽으 줄 알아요', '읽을 줄 알아요', '읽었 줄 알아요'], correctChoiceId: 'c',
    explanation: 'The stem 읽 ends in a consonant, so add 을: 읽을 줄 알아요.',
  }),
  make({
    id: 'ch28-q020', conceptId: grammar2, format: 'grammar', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '제 동생은 피아노를 (          ).' },
    choices: ['치을 줄 알아요', '치 줄 알아요', '쳐 줄 알아요', '칠 줄 알아요'], correctChoiceId: 'd',
    explanation: 'The stem 치 ends in a vowel, so add ㄹ: 칠 줄 알아요.',
  }),
  make({
    id: 'ch28-q021', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '저는 이 창문을 (          ). 좀 도와주세요.' },
    choices: ['열 줄 몰라요', '열을 줄 몰라요', '여을 줄 몰라요', '열으 줄 몰라요'], correctChoiceId: 'a',
    explanation: 'The stem 열 already ends in ㄹ, so nothing is added: 열 줄 몰라요.',
  }),
  make({
    id: 'ch28-q022', conceptId: grammar2, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 운전할 줄 알아요?\n나: 아니요, (          )' },
    choices: ['운전할 줄 알아요.', '운전할 줄 몰라요.', '어제 운전했어요.', '천천히 운전하세요.'], correctChoiceId: 'b',
    explanation: '아니요 goes with not knowing how: 운전할 줄 몰라요.',
  }),
  make({
    id: 'ch28-q023', conceptId: grammar2, format: 'dialogue-completion', difficulty: 2,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 이 기계를 쓸 줄 알아요?\n나: (          )\n가: 그럼 제가 가르쳐 줄게요.' },
    choices: ['네, 쓸 줄 알아요.', '네, 어제도 썼어요.', '아니요, 쓸 줄 몰라요.', '아니요, 안 바빠요.'], correctChoiceId: 'c',
    explanation: 'The first person then offers to teach, so the answer was “No, I don’t know how to use it.”',
  }),
  make({
    id: 'ch28-q024', conceptId: grammar2, format: 'grammar', difficulty: 2,
    prompt: PROMPTS.correctSentence,
    choices: ['기타를 치을 줄 알아요.', '생선을 굽을 줄 알아요.', '한국 노래를 부르을 줄 몰라요.', '컴퓨터를 고칠 줄 몰라요.'], correctChoiceId: 'd',
    explanation: '고칠 줄 몰라요 is right. The others should be 칠, 구울, and 부를.',
  }),
  make({
    id: 'ch28-q025', conceptId: culture, format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 설날에 한국 사람들은 어떻게 인사해요?\n나: “(          )” 이렇게 말해요.' },
    choices: ['새해 복 많이 받으세요.', '생일 축하해요.', '안녕히 주무세요.', '맛있게 드세요.'], correctChoiceId: 'a',
    explanation: '새해 복 많이 받으세요 is the New Year greeting. 새해 means “new year.”',
  }),
  make({
    id: 'ch28-q026', conceptId: culture, format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '음력 1월 15일은 정월대보름입니다. 이날 저녁에 사람들은 보름달을 보러 나갑니다. 그리고 땅콩과 호두도 먹습니다.' },
    choices: ['정월대보름은 음력 8월에 있습니다.', '사람들은 저녁에 달을 보러 갑니다.', '사람들은 땅콩을 안 먹습니다.', '정월대보름은 여름에 있습니다.'], correctChoiceId: 'b',
    explanation: '보름달을 보러 나갑니다 means people go out to see the full moon. The day is in the first lunar month, in winter.',
  }),
  make({
    id: 'ch28-q027', conceptId: 'culture.korean-traditional-holidays', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '추석에는 가족들이 모여서 (          )을 만들어 먹어요.' },
    choices: ['송편', '떡국', '삼계탕', '미역국'], correctChoiceId: 'a',
    explanation: '송편 are rice cakes for Chuseok. 떡국 is for Seollal and 미역국 for birthdays.',
  }),
  make({
    id: 'ch28-q028', conceptId: 'culture.korean-traditional-holidays', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '추석 밤에 룸메이트와 같이 공원에 갔습니다. 크고 둥근 보름달을 봤습니다. 룸메이트는 달을 보고 소원을 빌었습니다. 저도 가족의 건강을 빌었습니다.' },
    choices: ['저는 혼자 공원에 갔습니다.', '두 사람 모두 소원을 빌었습니다.', '룸메이트만 소원을 빌었습니다.', '달을 볼 수 없었습니다.'], correctChoiceId: 'b',
    explanation: '저도 가족의 건강을 빌었습니다: the writer made a wish too. 소원을 빌다 is to make a wish.',
  }),
]
