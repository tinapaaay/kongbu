import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch55')
const same = { conceptId: 'grammar.neun-daero', ending: '-는/(으)ㄴ 대로' }
const offer = { conceptId: 'grammar.eul-tenikka', ending: '-(으)ㄹ 테니까' }

/** Original draft practice; pending teacher review. */
export const chapter55Drills: Drill[] = [
  make({ ...same, id: 'ch55-d001', base: '배우다 (past)', answer: '배운 대로', meaning: 'as I learned', wrong: ['배우은 대로', '배워 대로', '배울 대로'], explanation: 'The stem ends in a vowel, so add ㄴ 대로: 배운 대로.' }),
  make({ ...same, id: 'ch55-d002', base: '읽다 (past)', answer: '읽은 대로', meaning: 'as I read', wrong: ['읽 대로', '읽을 대로', '읽어 대로'], explanation: 'The stem ends in a consonant, so add 은 대로: 읽은 대로.' }),
  make({ ...same, id: 'ch55-d003', base: '듣다 (past)', answer: '들은 대로', meaning: 'as I heard', wrong: ['듣은 대로', '들 대로', '들어 대로'], explanation: 'ㄷ changes to ㄹ before 은: 들은 대로.' }),
  make({ ...same, id: 'ch55-d004', base: '하다 (now)', answer: '하는 대로', meaning: 'the way someone is doing it', wrong: ['해는 대로', '할은 대로', '하은 대로'], explanation: 'For now, add 는 대로 to 하: 하는 대로.' }),
  make({ ...same, id: 'ch55-d005', base: '알다 (now)', answer: '아는 대로', meaning: 'as far as I know', wrong: ['알는 대로', '알은 대로', '알아 대로'], explanation: 'ㄹ drops before 는: 아는 대로.' }),
  make({ ...same, id: 'ch55-d006', base: '계획', answer: '계획대로', meaning: 'as planned', wrong: ['계획은 대로', '계획한는 대로', '계획을 대로'], explanation: '계획 is a noun, so just add 대로: 계획대로.' }),
  make({ ...same, id: 'ch55-d007', base: '만들다 (past)', answer: '만든 대로', meaning: 'the way someone made it', wrong: ['만들은 대로', '만들 대로', '만들어 대로'], explanation: 'ㄹ drops before ㄴ: 만든 대로.' }),
  make({ ...same, id: 'ch55-d008', base: '약속', answer: '약속대로', meaning: 'as promised', wrong: ['약속는 대로', '약속을 대로', '약속은 대로'], explanation: '약속 is a noun, so just add 대로: 약속대로.' }),
  make({ ...offer, id: 'ch55-d009', base: '가다', answer: '갈 테니까', meaning: 'I’ll go, so …', wrong: ['가을 테니까', '간 테니까', '가는 테니까'], explanation: '가 ends in a vowel, so add ㄹ 테니까: 갈 테니까.' }),
  make({ ...offer, id: 'ch55-d010', base: '찾다', answer: '찾을 테니까', meaning: 'I’ll look for it, so …', wrong: ['찾 테니까', '찾는 테니까', '찾아 테니까'], explanation: 'The stem ends in a consonant, so add 을 테니까: 찾을 테니까.' }),
  make({ ...offer, id: 'ch55-d011', base: '만들다', answer: '만들 테니까', meaning: 'I’ll make it, so …', wrong: ['만들을 테니까', '만드을 테니까', '만들은 테니까'], explanation: 'The stem ends in ㄹ, so there is no extra 을: 만들 테니까.' }),
  make({ ...offer, id: 'ch55-d012', base: '듣다', answer: '들을 테니까', meaning: 'I’ll listen, so …', wrong: ['듣을 테니까', '들 테니까', '듣는 테니까'], explanation: 'ㄷ changes to ㄹ before 을: 들을 테니까.' }),
  make({ ...offer, id: 'ch55-d013', base: '돕다', answer: '도울 테니까', meaning: 'I’ll help, so …', wrong: ['돕을 테니까', '도와 테니까', '도을 테니까'], explanation: 'ㅂ changes to 우, and then add ㄹ: 도울 테니까.' }),
  make({ ...offer, id: 'ch55-d014', base: '바쁘다', answer: '바쁠 테니까', meaning: 'they’ll probably be busy, so …', wrong: ['바쁘을 테니까', '바빠 테니까', '바쁜 테니까'], explanation: '쁘 ends in a vowel, so add ㄹ 테니까: 바쁠 테니까.' }),
  make({ ...offer, id: 'ch55-d015', base: '준비하다', answer: '준비할 테니까', meaning: 'I’ll get it ready, so …', wrong: ['준비하을 테니까', '준비해 테니까', '준비한 테니까'], explanation: '하 ends in a vowel, so add ㄹ 테니까: 준비할 테니까.' }),
  make({ ...offer, id: 'ch55-d016', base: '맛있다', answer: '맛있을 테니까', meaning: 'it’ll probably be delicious, so …', wrong: ['맛있 테니까', '맛있는 테니까', '맛있어 테니까'], explanation: 'The stem ends in a consonant, so add 을 테니까: 맛있을 테니까.' }),
]
