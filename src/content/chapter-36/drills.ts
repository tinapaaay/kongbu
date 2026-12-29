import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch36')
const done = { conceptId: 'grammar.eun-past-modifier', ending: '-(으)ㄴ' }
const will = { conceptId: 'grammar.get-intention', ending: '-겠-' }

/** Original draft practice; pending teacher review. */
export const chapter36Drills: Drill[] = [
  make({ ...done, id: 'ch36-d001', base: '읽다', answer: '읽은 책', meaning: 'a book I read', wrong: ['읽ㄴ 책', '읽는 책', '읽을 책'], explanation: 'The stem ends in a consonant, so add 은: 읽은 책.' }),
  make({ ...done, id: 'ch36-d002', base: '사다', answer: '산 옷', meaning: 'clothes I bought', wrong: ['사은 옷', '사는 옷', '살 옷'], explanation: 'The stem ends in a vowel, so add ㄴ: 산 옷.' }),
  make({ ...done, id: 'ch36-d003', base: '만들다', answer: '만든 음식', meaning: 'food I made', wrong: ['만들은 음식', '만드는 음식', '만들 음식'], explanation: 'ㄹ drops and ㄴ is added: 만든 음식.' }),
  make({ ...done, id: 'ch36-d004', base: '듣다', answer: '들은 이야기', meaning: 'a story I heard', wrong: ['듣은 이야기', '듣는 이야기', '들을 이야기'], explanation: 'ㄷ changes to ㄹ before 은: 들은 이야기.' }),
  make({ ...done, id: 'ch36-d005', base: '굽다', answer: '구운 고기', meaning: 'meat I grilled', wrong: ['굽은 고기', '굽는 고기', '구울 고기'], explanation: 'ㅂ changes to 우 and ㄴ is added: 구운 고기.' }),
  make({ ...done, id: 'ch36-d006', base: '쓰다', answer: '쓴 편지', meaning: 'a letter I wrote', wrong: ['쓰은 편지', '쓰는 편지', '쓸 편지'], explanation: 'The stem ends in a vowel, so add ㄴ: 쓴 편지.' }),
  make({ ...done, id: 'ch36-d007', base: '씻다', answer: '씻은 과일', meaning: 'fruit I washed', wrong: ['씨은 과일', '씻는 과일', '씻을 과일'], explanation: '씻다 is regular, so ㅅ stays: 씻은 과일.' }),
  make({ ...done, id: 'ch36-d008', base: '주문하다', answer: '주문한 물건', meaning: 'the item I ordered', wrong: ['주문하은 물건', '주문하는 물건', '주문할 물건'], explanation: '하 ends in a vowel, so add ㄴ: 주문한 물건.' }),
  make({ ...will, id: 'ch36-d009', base: '열다', answer: '열겠습니다', meaning: 'I will open it', wrong: ['여겠습니다', '열어겠습니다', '열으겠습니다'], explanation: 'Add 겠습니다 straight to the stem. ㄹ stays: 열겠습니다.' }),
  make({ ...will, id: 'ch36-d010', base: '듣다', answer: '듣겠습니다', meaning: 'I will listen', wrong: ['들겠습니다', '들으겠습니다', '듣는겠습니다'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣겠습니다.' }),
  make({ ...will, id: 'ch36-d011', base: '돕다', answer: '돕겠습니다', meaning: 'I will help', wrong: ['도우겠습니다', '도와겠습니다', '돕으겠습니다'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕겠습니다.' }),
  make({ ...will, id: 'ch36-d012', base: '쓰다', answer: '쓰겠습니다', meaning: 'I will write it', wrong: ['써겠습니다', '쓸겠습니다', '쓰는겠습니다'], explanation: 'Add 겠습니다 straight to the stem 쓰.' }),
  make({ ...will, id: 'ch36-d013', base: '시작하다', answer: '시작하겠습니다', meaning: 'I will start', wrong: ['시작해겠습니다', '시작할겠습니다', '시작한겠습니다'], explanation: 'Add 겠습니다 to 하, not 해: 시작하겠습니다.' }),
  make({ ...will, id: 'ch36-d014', base: '찾다', answer: '찾겠습니다', meaning: 'I will find it', wrong: ['찾아겠습니다', '찾으겠습니다', '찾는겠습니다'], explanation: 'Add 겠습니다 straight to the stem 찾.' }),
  make({ ...will, id: 'ch36-d015', base: '기다리다', answer: '기다리겠습니다', meaning: 'I will wait', wrong: ['기다려겠습니다', '기다릴겠습니다', '기다리는겠습니다'], explanation: 'Add 겠습니다 straight to the stem 기다리.' }),
  make({ ...will, id: 'ch36-d016', base: '만들다', answer: '만들겠습니다', meaning: 'I will make it', wrong: ['만드겠습니다', '만들어겠습니다', '만들으겠습니다'], explanation: 'Add 겠습니다 straight to the stem. ㄹ stays: 만들겠습니다.' }),
]
