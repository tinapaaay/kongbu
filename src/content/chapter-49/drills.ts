import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch49')
const used = { conceptId: 'grammar.deon-modifier', ending: '-던' }
const busy = { conceptId: 'grammar.neurago', ending: '-느라고' }

/** Original draft practice; pending teacher review. */
export const chapter49Drills: Drill[] = [
  make({ ...used, id: 'ch49-d001', base: '쓰다', answer: '쓰던 가방', meaning: 'the bag I used to use', wrong: ['써던 가방', '쓰은던 가방', '쓴던 가방'], explanation: 'Add 던 straight to the stem: 쓰던 가방.' }),
  make({ ...used, id: 'ch49-d002', base: '먹다', answer: '먹던 빵', meaning: 'the bread I was eating', wrong: ['먹은던 빵', '먹으던 빵', '먹어던 빵'], explanation: 'Add 던 straight to the stem: 먹던 빵.' }),
  make({ ...used, id: 'ch49-d003', base: '살다', answer: '살던 집', meaning: 'the house I used to live in', wrong: ['사던 집', '산던 집', '살으던 집'], explanation: 'Add 던 straight to the stem. ㄹ stays: 살던 집.' }),
  make({ ...used, id: 'ch49-d004', base: '듣다', answer: '듣던 노래', meaning: 'the song I used to listen to', wrong: ['들던 노래', '들으던 노래', '들은던 노래'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣던 노래.' }),
  make({ ...used, id: 'ch49-d005', base: '입다', answer: '입던 옷', meaning: 'the clothes I used to wear', wrong: ['이우던 옷', '입으던 옷', '입은던 옷'], explanation: 'Add 던 straight to the stem: 입던 옷.' }),
  make({ ...used, id: 'ch49-d006', base: '하다', answer: '하던 일', meaning: 'the work I was doing', wrong: ['해던 일', '한던 일', '할던 일'], explanation: 'Add 던 to 하, not 해: 하던 일.' }),
  make({ ...used, id: 'ch49-d007', base: '있다', answer: '있던 책', meaning: 'the book that was there', wrong: ['있은던 책', '있는던 책', '있어던 책'], explanation: 'Add 던 straight to the stem: 있던 책.' }),
  make({ ...used, id: 'ch49-d008', base: '자주 가다', answer: '자주 가던 식당', meaning: 'the restaurant I often used to go to', wrong: ['자주 갔는 식당', '자주 간던 식당', '자주 갈던 식당'], explanation: 'Add 던 straight to the stem: 자주 가던 식당.' }),
  make({ ...busy, id: 'ch49-d009', base: '자다', answer: '자느라고', meaning: 'because I was sleeping', wrong: ['잤느라고', '잔느라고', '잘느라고'], explanation: 'Add 느라고 straight to the stem: 자느라고.' }),
  make({ ...busy, id: 'ch49-d010', base: '먹다', answer: '먹느라고', meaning: 'because I was eating', wrong: ['먹으느라고', '먹었느라고', '먹은느라고'], explanation: 'Add 느라고 straight to the stem: 먹느라고.' }),
  make({ ...busy, id: 'ch49-d011', base: '만들다', answer: '만드느라고', meaning: 'because I was making it', wrong: ['만들느라고', '만들었느라고', '만든느라고'], explanation: 'ㄹ drops before 느라고: 만드느라고.' }),
  make({ ...busy, id: 'ch49-d012', base: '듣다', answer: '듣느라고', meaning: 'because I was listening', wrong: ['들느라고', '들으느라고', '들었느라고'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣느라고.' }),
  make({ ...busy, id: 'ch49-d013', base: '돕다', answer: '돕느라고', meaning: 'because I was helping', wrong: ['도우느라고', '도왔느라고', '도와느라고'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕느라고.' }),
  make({ ...busy, id: 'ch49-d014', base: '준비하다', answer: '준비하느라고', meaning: 'because I was preparing it', wrong: ['준비했느라고', '준비해느라고', '준비한느라고'], explanation: 'Add 느라고 to 하, not 해: 준비하느라고.' }),
  make({ ...busy, id: 'ch49-d015', base: '찾다', answer: '찾느라고', meaning: 'because I was looking for it', wrong: ['찾으느라고', '찾았느라고', '찾은느라고'], explanation: 'Add 느라고 straight to the stem: 찾느라고.' }),
  make({ ...busy, id: 'ch49-d016', base: '놀다', answer: '노느라고', meaning: 'because I was playing', wrong: ['놀느라고', '놀았느라고', '논느라고'], explanation: 'ㄹ drops before 느라고: 노느라고.' }),
]
