import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch52')
const should = { conceptId: 'grammar.asseoya-haetneunde', ending: '-았어야/었어야 했는데' }
const since = { conceptId: 'grammar.eun-ji', ending: '-(으)ㄴ 지' }

/** Original draft practice; pending teacher review. */
export const chapter52Drills: Drill[] = [
  make({ ...should, id: 'ch52-d001', base: '가다', answer: '갔어야 했는데', meaning: 'should have gone', wrong: ['가았어야 했는데', '갈어야 했는데', '가었어야 했는데'], explanation: '가 and 았 join: 갔어야 했는데.' }),
  make({ ...should, id: 'ch52-d002', base: '먹다', answer: '먹었어야 했는데', meaning: 'should have eaten it', wrong: ['먹았어야 했는데', '먹으었어야 했는데', '먹겠어야 했는데'], explanation: 'The vowel is ㅓ, so add 었어야 했는데: 먹었어야 했는데.' }),
  make({ ...should, id: 'ch52-d003', base: '사다', answer: '샀어야 했는데', meaning: 'should have bought it', wrong: ['사았어야 했는데', '사었어야 했는데', '쌌어야 했는데'], explanation: '사 and 았 join: 샀어야 했는데.' }),
  make({ ...should, id: 'ch52-d004', base: '확인하다', answer: '확인했어야 했는데', meaning: 'should have checked it', wrong: ['확인하았어야 했는데', '확인핬어야 했는데', '확인하어야 했는데'], explanation: '하다 becomes 했어야 했는데: 확인했어야 했는데.' }),
  make({ ...should, id: 'ch52-d005', base: '쓰다', answer: '썼어야 했는데', meaning: 'should have written it', wrong: ['쓰었어야 했는데', '쌌어야 했는데', '씄어야 했는데'], explanation: 'ㅡ drops before 었: 썼어야 했는데.' }),
  make({ ...should, id: 'ch52-d006', base: '듣다', answer: '들었어야 했는데', meaning: 'should have listened', wrong: ['듣었어야 했는데', '들았어야 했는데', '들었아야 했는데'], explanation: 'ㄷ changes to ㄹ before 었: 들었어야 했는데.' }),
  make({ ...should, id: 'ch52-d007', base: '기다리다', answer: '기다렸어야 했는데', meaning: 'should have waited', wrong: ['기다리었어야 했는데', '기다랐어야 했는데', '기다릴어야 했는데'], explanation: '리 and 었 join: 기다렸어야 했는데.' }),
  make({ ...should, id: 'ch52-d008', base: '버리지 말다', answer: '버리지 말았어야 했는데', meaning: 'shouldn’t have thrown it away', wrong: ['버리지 말었어야 했는데', '버리지 마았어야 했는데', '버리지 말아었야 했는데'], explanation: 'The vowel in 말 is ㅏ, so add 았어야 했는데: 버리지 말았어야 했는데.' }),
  make({ ...since, id: 'ch52-d009', base: '먹다', answer: '먹은 지', meaning: 'since eating', wrong: ['먹는 지', '먹을 지', '먹었은 지'], explanation: 'The stem ends in a consonant, so add 은 지: 먹은 지.' }),
  make({ ...since, id: 'ch52-d010', base: '오다', answer: '온 지', meaning: 'since coming', wrong: ['오은 지', '오는 지', '왔은 지'], explanation: 'The stem ends in a vowel, so add ㄴ 지: 온 지.' }),
  make({ ...since, id: 'ch52-d011', base: '살다', answer: '산 지', meaning: 'since starting to live there', wrong: ['살은 지', '사는 지', '살 지'], explanation: 'ㄹ drops before ㄴ: 산 지.' }),
  make({ ...since, id: 'ch52-d012', base: '듣다', answer: '들은 지', meaning: 'since hearing it', wrong: ['듣은 지', '듣는 지', '들 지'], explanation: 'ㄷ changes to ㄹ before 은: 들은 지.' }),
  make({ ...since, id: 'ch52-d013', base: '시작하다', answer: '시작한 지', meaning: 'since starting', wrong: ['시작하은 지', '시작하는 지', '시작했은 지'], explanation: '하 ends in a vowel, so add ㄴ 지: 시작한 지.' }),
  make({ ...since, id: 'ch52-d014', base: '만들다', answer: '만든 지', meaning: 'since making it', wrong: ['만들은 지', '만드는 지', '만들 지'], explanation: 'ㄹ drops before ㄴ: 만든 지.' }),
  make({ ...since, id: 'ch52-d015', base: '굽다', answer: '구운 지', meaning: 'since grilling it', wrong: ['굽은 지', '굽는 지', '구은 지'], explanation: 'ㅂ changes to 우 before ㄴ: 구운 지.' }),
  make({ ...since, id: 'ch52-d016', base: '닫다', answer: '닫은 지', meaning: 'since closing it', wrong: ['달은 지', '닫는 지', '닫을 지'], explanation: '닫다 is regular, so just add 은 지: 닫은 지.' }),
]
