import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch40')
const instead = { conceptId: 'grammar.neun-daesine', ending: '-는 대신에' }
const seem = { conceptId: 'grammar.na-boda', ending: '-나/(으)ㄴ가 보다' }

/** Original draft practice; pending teacher review. */
export const chapter40Drills: Drill[] = [
  make({ ...instead, id: 'ch40-d001', base: '가다', answer: '가는 대신에', meaning: 'instead of going', wrong: ['간 대신에', '갈 대신에', '가기 대신에'], explanation: 'Add 는 to the verb stem: 가는 대신에.' }),
  make({ ...instead, id: 'ch40-d002', base: '먹다', answer: '먹는 대신에', meaning: 'instead of eating', wrong: ['먹은 대신에', '먹기 대신에', '먹을 대신에'], explanation: 'Add 는 to the verb stem: 먹는 대신에.' }),
  make({ ...instead, id: 'ch40-d003', base: '만들다', answer: '만드는 대신에', meaning: 'instead of making it', wrong: ['만들는 대신에', '만들기 대신에', '만든 대신에'], explanation: 'ㄹ drops before 는: 만드는 대신에.' }),
  make({ ...instead, id: 'ch40-d004', base: '걷다', answer: '걷는 대신에', meaning: 'instead of walking', wrong: ['걸는 대신에', '걸은 대신에', '걷기 대신에'], explanation: 'ㄷ changes only before a vowel, so 걷 stays: 걷는 대신에.' }),
  make({ ...instead, id: 'ch40-d005', base: '굽다', answer: '굽는 대신에', meaning: 'instead of grilling', wrong: ['구우는 대신에', '구운 대신에', '굽기 대신에'], explanation: 'ㅂ changes only before a vowel, so 굽 stays: 굽는 대신에.' }),
  make({ ...instead, id: 'ch40-d006', base: '전화하다', answer: '전화하는 대신에', meaning: 'instead of calling', wrong: ['전화한 대신에', '전화해는 대신에', '전화하기 대신에'], explanation: 'Add 는 to 하, not 해: 전화하는 대신에.' }),
  make({ ...instead, id: 'ch40-d007', base: '팔다', answer: '파는 대신에', meaning: 'instead of selling it', wrong: ['팔는 대신에', '판 대신에', '팔기 대신에'], explanation: 'ㄹ drops before 는: 파는 대신에.' }),
  make({ ...instead, id: 'ch40-d008', base: '사다', answer: '사는 대신에', meaning: 'instead of buying it', wrong: ['산 대신에', '살 대신에', '사기 대신에'], explanation: 'Add 는 to the verb stem: 사는 대신에.' }),
  make({ ...seem, id: 'ch40-d009', base: '자다', answer: '자나 봐요', meaning: 'seems to be sleeping', wrong: ['잔가 봐요', '자는 봐요', '자은가 봐요'], explanation: '자다 is a verb, so add 나: 자나 봐요.' }),
  make({ ...seem, id: 'ch40-d010', base: '바쁘다', answer: '바쁜가 봐요', meaning: 'must be busy', wrong: ['바쁘나 봐요', '바쁘은가 봐요', '바빠가 봐요'], explanation: '바쁘다 is an adjective ending in a vowel, so add ㄴ가: 바쁜가 봐요.' }),
  make({ ...seem, id: 'ch40-d011', base: '좋다', answer: '좋은가 봐요', meaning: 'must be good', wrong: ['좋나 봐요', '좋는가 봐요', '좋아가 봐요'], explanation: '좋다 is an adjective ending in a consonant, so add 은가: 좋은가 봐요.' }),
  make({ ...seem, id: 'ch40-d012', base: '맵다', answer: '매운가 봐요', meaning: 'must be spicy', wrong: ['맵은가 봐요', '맵나 봐요', '매우나 봐요'], explanation: 'ㅂ changes to 우 and ㄴ가 is added: 매운가 봐요.' }),
  make({ ...seem, id: 'ch40-d013', base: '없다', answer: '없나 봐요', meaning: 'it seems there isn’t any', wrong: ['없은가 봐요', '없어가 봐요', '없는 봐요'], explanation: '있다 and 없다 take 나: 없나 봐요.' }),
  make({ ...seem, id: 'ch40-d014', base: '힘들다', answer: '힘든가 봐요', meaning: 'must be hard', wrong: ['힘들은가 봐요', '힘들나 봐요', '힘들가 봐요'], explanation: 'It is an adjective ending in ㄹ. ㄹ drops and ㄴ가 is added: 힘든가 봐요.' }),
  make({ ...seem, id: 'ch40-d015', base: '만들다', answer: '만드나 봐요', meaning: 'seems to be making it', wrong: ['만들나 봐요', '만들은가 봐요', '만들어 봐요'], explanation: 'It is a verb, and ㄹ drops before 나: 만드나 봐요.' }),
  make({ ...seem, id: 'ch40-d016', base: '피곤하다', answer: '피곤한가 봐요', meaning: 'must be tired', wrong: ['피곤하나 봐요', '피곤하은가 봐요', '피곤해가 봐요'], explanation: '피곤하다 is an adjective, so 하 takes ㄴ가: 피곤한가 봐요.' }),
]
