import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch46')
const ever = { conceptId: 'grammar.eun-jeogi-itda', ending: '-(으)ㄴ 적이 있다, 없다' }
const cause = { conceptId: 'grammar.ge-hada', ending: '-게 하다' }

/** Original draft practice; pending teacher review. */
export const chapter46Drills: Drill[] = [
  make({ ...ever, id: 'ch46-d001', base: '가다', answer: '간 적이 있어요', meaning: 'have been there before', wrong: ['가은 적이 있어요', '가는 적이 있어요', '갈 적이 있어요'], explanation: 'The stem ends in a vowel, so add ㄴ: 간 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d002', base: '먹다', answer: '먹은 적이 있어요', meaning: 'have eaten it before', wrong: ['먹는 적이 있어요', '먹을 적이 있어요', '먹어 적이 있어요'], explanation: 'The stem ends in a consonant, so add 은: 먹은 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d003', base: '살다', answer: '산 적이 있어요', meaning: 'have lived there before', wrong: ['살은 적이 있어요', '사는 적이 있어요', '살 적이 있어요'], explanation: 'ㄹ drops before ㄴ: 산 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d004', base: '듣다', answer: '들은 적이 있어요', meaning: 'have heard it before', wrong: ['듣은 적이 있어요', '들는 적이 있어요', '듣는 적이 있어요'], explanation: 'ㄷ changes to ㄹ before 은: 들은 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d005', base: '굽다', answer: '구운 적이 있어요', meaning: 'have grilled it before', wrong: ['굽은 적이 있어요', '구은 적이 있어요', '굽는 적이 있어요'], explanation: 'ㅂ changes to 우: 구운 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d006', base: '일하다', answer: '일한 적이 있어요', meaning: 'have worked there before', wrong: ['일하은 적이 있어요', '일하는 적이 있어요', '일할 적이 있어요'], explanation: '하 ends in a vowel, so add ㄴ: 일한 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d007', base: '키우다', answer: '키운 적이 있어요', meaning: 'have raised one before', wrong: ['키우은 적이 있어요', '키우는 적이 있어요', '키워 적이 있어요'], explanation: 'The stem ends in a vowel, so add ㄴ: 키운 적이 있어요.' }),
  make({ ...ever, id: 'ch46-d008', base: '타 보다', answer: '타 본 적이 있어요', meaning: 'have tried riding it', wrong: ['타 보은 적이 있어요', '타 볼 적이 있어요', '타 보는 적이 있어요'], explanation: '보다 ends in a vowel, so add ㄴ: 타 본 적이 있어요.' }),
  make({ ...cause, id: 'ch46-d009', base: '가다', answer: '가게 했어요', meaning: 'made someone go', wrong: ['가아게 했어요', '간게 했어요', '갈게 했어요'], explanation: 'Add 게 straight to the stem: 가게 했어요.' }),
  make({ ...cause, id: 'ch46-d010', base: '먹다', answer: '먹게 했어요', meaning: 'had someone eat', wrong: ['먹으게 했어요', '먹어게 했어요', '먹는게 했어요'], explanation: 'Add 게 straight to the stem: 먹게 했어요.' }),
  make({ ...cause, id: 'ch46-d011', base: '듣다', answer: '듣게 했어요', meaning: 'had someone listen', wrong: ['들게 했어요', '들으게 했어요', '들어게 했어요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣게 했어요.' }),
  make({ ...cause, id: 'ch46-d012', base: '만들다', answer: '만들게 했어요', meaning: 'had someone make it', wrong: ['만드게 했어요', '만들으게 했어요', '만들어게 했어요'], explanation: 'Add 게 straight to the stem. ㄹ stays: 만들게 했어요.' }),
  make({ ...cause, id: 'ch46-d013', base: '돕다', answer: '돕게 했어요', meaning: 'had someone help', wrong: ['도우게 했어요', '도와게 했어요', '돕으게 했어요'], explanation: 'ㅂ changes only before a vowel, so 돕 stays: 돕게 했어요.' }),
  make({ ...cause, id: 'ch46-d014', base: '준비하다', answer: '준비하게 했어요', meaning: 'had someone prepare it', wrong: ['준비해게 했어요', '준비한게 했어요', '준비할게 했어요'], explanation: 'Add 게 to 하, not 해: 준비하게 했어요.' }),
  make({ ...cause, id: 'ch46-d015', base: '기다리다', answer: '기다리게 했어요', meaning: 'made someone wait', wrong: ['기다려게 했어요', '기다린게 했어요', '기다리으게 했어요'], explanation: 'Add 게 straight to the stem: 기다리게 했어요.' }),
  make({ ...cause, id: 'ch46-d016', base: '쓰다', answer: '쓰게 했어요', meaning: 'had someone write it', wrong: ['써게 했어요', '쓰으게 했어요', '쓴게 했어요'], explanation: 'Add 게 straight to the stem: 쓰게 했어요.' }),
]
