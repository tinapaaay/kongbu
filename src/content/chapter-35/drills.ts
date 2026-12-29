import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch35')
const suggest = { conceptId: 'grammar.eupsida', ending: '-(으)ㅂ시다' }
const coming = { conceptId: 'grammar.eul-modifier', ending: '-(으)ㄹ' }

/** Original draft practice; pending teacher review. */
export const chapter35Drills: Drill[] = [
  make({ ...suggest, id: 'ch35-d001', base: '앉다', answer: '앉읍시다', meaning: 'let’s sit down', wrong: ['앉습시다', '앉ㅂ시다', '앉아읍시다'], explanation: 'The stem ends in a consonant, so add 읍시다: 앉읍시다.' }),
  make({ ...suggest, id: 'ch35-d002', base: '가다', answer: '갑시다', meaning: 'let’s go', wrong: ['가읍시다', '가습시다', '갈읍시다'], explanation: 'The stem ends in a vowel, so add ㅂ시다: 갑시다.' }),
  make({ ...suggest, id: 'ch35-d003', base: '만들다', answer: '만듭시다', meaning: 'let’s make it', wrong: ['만들읍시다', '만들습시다', '만드읍시다'], explanation: 'ㄹ drops and ㅂ시다 is added: 만듭시다.' }),
  make({ ...suggest, id: 'ch35-d004', base: '듣다', answer: '들읍시다', meaning: 'let’s listen', wrong: ['듣읍시다', '듭시다', '듣습시다'], explanation: 'ㄷ changes to ㄹ before 읍: 들읍시다.' }),
  make({ ...suggest, id: 'ch35-d005', base: '쉬다', answer: '쉽시다', meaning: 'let’s rest', wrong: ['쉬읍시다', '쉬습시다', '쉬어읍시다'], explanation: 'The stem ends in a vowel, so add ㅂ시다: 쉽시다.' }),
  make({ ...suggest, id: 'ch35-d006', base: '청소하다', answer: '청소합시다', meaning: 'let’s clean', wrong: ['청소하읍시다', '청소해읍시다', '청소하습시다'], explanation: '하 ends in a vowel, so add ㅂ시다: 청소합시다.' }),
  make({ ...suggest, id: 'ch35-d007', base: '씻다', answer: '씻읍시다', meaning: 'let’s wash', wrong: ['씻습시다', '씨읍시다', '씻ㅂ시다'], explanation: '씻다 is regular, so ㅅ stays: 씻읍시다.' }),
  make({ ...suggest, id: 'ch35-d008', base: '열다', answer: '엽시다', meaning: 'let’s open it', wrong: ['열읍시다', '열습시다', '여읍시다'], explanation: 'ㄹ drops and ㅂ시다 is added: 엽시다.' }),
  make({ ...coming, id: 'ch35-d009', base: '마시다', answer: '마실 물', meaning: 'water to drink', wrong: ['마시을 물', '마시는 물', '마신 물'], explanation: 'The stem ends in a vowel, so add ㄹ: 마실 물.' }),
  make({ ...coming, id: 'ch35-d010', base: '읽다', answer: '읽을 책', meaning: 'a book to read', wrong: ['읽ㄹ 책', '읽은 책', '읽는 책'], explanation: 'The stem ends in a consonant, so add 을: 읽을 책.' }),
  make({ ...coming, id: 'ch35-d011', base: '만들다', answer: '만들 음식', meaning: 'food to make', wrong: ['만들을 음식', '만드는 음식', '만든 음식'], explanation: 'The stem already ends in ㄹ, so nothing is added: 만들 음식.' }),
  make({ ...coming, id: 'ch35-d012', base: '입다', answer: '입을 옷', meaning: 'clothes to wear', wrong: ['입ㄹ 옷', '이울 옷', '입은 옷'], explanation: '입다 is regular, so ㅂ stays: 입을 옷.' }),
  make({ ...coming, id: 'ch35-d013', base: '듣다', answer: '들을 노래', meaning: 'a song to listen to', wrong: ['듣을 노래', '들은 노래', '듣는 노래'], explanation: 'ㄷ changes to ㄹ before 을: 들을 노래.' }),
  make({ ...coming, id: 'ch35-d014', base: '하다', answer: '할 일', meaning: 'work to do', wrong: ['하을 일', '한 일', '하는 일'], explanation: 'The stem ends in a vowel, so add ㄹ: 할 일.' }),
  make({ ...coming, id: 'ch35-d015', base: '살다', answer: '살 집', meaning: 'a house to live in', wrong: ['살을 집', '사는 집', '산 집'], explanation: 'The stem already ends in ㄹ, so nothing is added: 살 집.' }),
  make({ ...coming, id: 'ch35-d016', base: '굽다', answer: '구울 고기', meaning: 'meat to grill', wrong: ['굽을 고기', '구운 고기', '굽는 고기'], explanation: 'ㅂ changes to 우 and ㄹ is added: 구울 고기.' }),
]
