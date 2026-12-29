import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch53')
const result = { conceptId: 'grammar.atdeoni', ending: '-았더니/었더니' }
const state = { conceptId: 'grammar.a-eo-itda', ending: '-아/어 있다' }

/** Original draft practice; pending teacher review. */
export const chapter53Drills: Drill[] = [
  make({ ...result, id: 'ch53-d001', base: '가다', answer: '갔더니', meaning: 'I went, and then …', wrong: ['가았더니', '갈더니', '가었더니'], explanation: '가 and 았 join: 갔더니.' }),
  make({ ...result, id: 'ch53-d002', base: '먹다', answer: '먹었더니', meaning: 'I ate it, and then …', wrong: ['먹았더니', '먹으었더니', '먹은더니'], explanation: 'The vowel is ㅓ, so add 었더니: 먹었더니.' }),
  make({ ...result, id: 'ch53-d003', base: '마시다', answer: '마셨더니', meaning: 'I drank it, and then …', wrong: ['마시았더니', '마샸더니', '마실더니'], explanation: '시 and 었 join: 마셨더니.' }),
  make({ ...result, id: 'ch53-d004', base: '걷다', answer: '걸었더니', meaning: 'I walked, and then …', wrong: ['걷었더니', '걸았더니', '걷았더니'], explanation: 'ㄷ changes to ㄹ before 었: 걸었더니.' }),
  make({ ...result, id: 'ch53-d005', base: '청소하다', answer: '청소했더니', meaning: 'I cleaned, and then …', wrong: ['청소하았더니', '청소핬더니', '청소하더었니'], explanation: '하다 becomes 했더니: 청소했더니.' }),
  make({ ...result, id: 'ch53-d006', base: '쓰다', answer: '썼더니', meaning: 'I used it, and then …', wrong: ['쓰었더니', '쌌더니', '씄더니'], explanation: 'ㅡ drops before 었: 썼더니.' }),
  make({ ...result, id: 'ch53-d007', base: '자다', answer: '잤더니', meaning: 'I slept, and then …', wrong: ['자았더니', '잘더니', '자었더니'], explanation: '자 and 았 join: 잤더니.' }),
  make({ ...result, id: 'ch53-d008', base: '굽다', answer: '구웠더니', meaning: 'I grilled it, and then …', wrong: ['굽었더니', '구왔더니', '구었더니'], explanation: 'ㅂ changes to 우, and 우 and 었 join: 구웠더니.' }),
  make({ ...state, id: 'ch53-d009', base: '앉다', answer: '앉아 있어요', meaning: 'is seated', wrong: ['앉어 있어요', '앉으 있어요', '앉은 있어요'], explanation: 'The vowel is ㅏ, so add 아 있다: 앉아 있어요.' }),
  make({ ...state, id: 'ch53-d010', base: '서다', answer: '서 있어요', meaning: 'is standing', wrong: ['서어 있어요', '섰어 있어요', '서아 있어요'], explanation: '서 and 어 join: 서 있어요.' }),
  make({ ...state, id: 'ch53-d011', base: '열리다', answer: '열려 있어요', meaning: 'is open', wrong: ['열리어서 있어요', '열라 있어요', '열어 있어요'], explanation: '리 and 어 join: 열려 있어요.' }),
  make({ ...state, id: 'ch53-d012', base: '닫히다', answer: '닫혀 있어요', meaning: 'is closed', wrong: ['닫아 있어요', '닫하 있어요', '닫히 있어요'], explanation: '히 and 어 join: 닫혀 있어요.' }),
  make({ ...state, id: 'ch53-d013', base: '붙다', answer: '붙어 있어요', meaning: 'is attached', wrong: ['붙아 있어요', '붙으 있어요', '붙여 있어요'], explanation: 'The vowel is ㅜ, so add 어 있다: 붙어 있어요.' }),
  make({ ...state, id: 'ch53-d014', base: '켜지다', answer: '켜져 있어요', meaning: 'is on', wrong: ['켜지 있어요', '켜 있어요', '켜자 있어요'], explanation: '지 and 어 join: 켜져 있어요.' }),
  make({ ...state, id: 'ch53-d015', base: '눕다', answer: '누워 있어요', meaning: 'is lying down', wrong: ['눕어 있어요', '누와 있어요', '누어 있어요'], explanation: 'ㅂ changes to 우, and 우 and 어 join: 누워 있어요.' }),
  make({ ...state, id: 'ch53-d016', base: '남다', answer: '남아 있어요', meaning: 'is left', wrong: ['남어 있어요', '남으 있어요', '남은 있어요'], explanation: 'The vowel is ㅏ, so add 아 있다: 남아 있어요.' }),
]
