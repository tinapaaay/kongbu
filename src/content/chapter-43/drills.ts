import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch43')
const expect = { conceptId: 'grammar.eul-tende', ending: '-(으)ㄹ 텐데' }
const probably = { conceptId: 'grammar.eulgeolyo', ending: '-(으)ㄹ걸요' }

/** Original draft practice; pending teacher review. */
export const chapter43Drills: Drill[] = [
  make({ ...expect, id: 'ch43-d001', base: '바쁘다', answer: '바쁠 텐데', meaning: 'you must be busy, so …', wrong: ['바쁘을 텐데', '바쁜 텐데', '바빠 텐데'], explanation: 'The stem ends in a vowel, so add ㄹ 텐데: 바쁠 텐데.' }),
  make({ ...expect, id: 'ch43-d002', base: '많다', answer: '많을 텐데', meaning: 'there will be many, so …', wrong: ['많은 텐데', '많 텐데', '많아 텐데'], explanation: 'The stem ends in a consonant, so add 을 텐데: 많을 텐데.' }),
  make({ ...expect, id: 'ch43-d003', base: '춥다', answer: '추울 텐데', meaning: 'it will be cold, so …', wrong: ['춥을 텐데', '추을 텐데', '추운 텐데'], explanation: 'ㅂ changes to 우: 추울 텐데.' }),
  make({ ...expect, id: 'ch43-d004', base: '힘들다', answer: '힘들 텐데', meaning: 'it must be hard, so …', wrong: ['힘들을 텐데', '힘든 텐데', '힘들어 텐데'], explanation: 'The stem already ends in ㄹ, so just add 텐데: 힘들 텐데.' }),
  make({ ...expect, id: 'ch43-d005', base: '기다리다', answer: '기다릴 텐데', meaning: 'someone will be waiting, so …', wrong: ['기다리을 텐데', '기다리는 텐데', '기다려 텐데'], explanation: 'The stem ends in a vowel, so add ㄹ 텐데: 기다릴 텐데.' }),
  make({ ...expect, id: 'ch43-d006', base: '듣다', answer: '들을 텐데', meaning: 'someone will hear, so …', wrong: ['듣을 텐데', '들 텐데', '듣는 텐데'], explanation: 'ㄷ changes to ㄹ before 으: 들을 텐데.' }),
  make({ ...expect, id: 'ch43-d007', base: '도착했다', answer: '도착했을 텐데', meaning: 'someone must have arrived, so …', wrong: ['도착했는 텐데', '도착했 텐데', '도착해을 텐데'], explanation: 'After the past 했, add 을 텐데: 도착했을 텐데.' }),
  make({ ...expect, id: 'ch43-d008', base: '피곤하다', answer: '피곤할 텐데', meaning: 'you must be tired, so …', wrong: ['피곤하을 텐데', '피곤한 텐데', '피곤해 텐데'], explanation: '하 ends in a vowel, so add ㄹ 텐데: 피곤할 텐데.' }),
  make({ ...probably, id: 'ch43-d009', base: '비싸다', answer: '비쌀걸요', meaning: 'it’s probably expensive', wrong: ['비싸을걸요', '비싸걸요', '비싸는걸요'], explanation: 'The stem ends in a vowel, so add ㄹ걸요: 비쌀걸요.' }),
  make({ ...probably, id: 'ch43-d010', base: '있다', answer: '있을걸요', meaning: 'there probably is', wrong: ['있걸요', '있어걸요', '있일걸요'], explanation: 'The stem ends in a consonant, so add 을걸요: 있을걸요.' }),
  make({ ...probably, id: 'ch43-d011', base: '멀다', answer: '멀걸요', meaning: 'it’s probably far', wrong: ['멀을걸요', '머을걸요', '멀어걸요'], explanation: 'The stem already ends in ㄹ, so add 걸요: 멀걸요.' }),
  make({ ...probably, id: 'ch43-d012', base: '어렵다', answer: '어려울걸요', meaning: 'it’s probably difficult', wrong: ['어렵을걸요', '어려을걸요', '어렵걸요'], explanation: 'ㅂ changes to 우: 어려울걸요.' }),
  make({ ...probably, id: 'ch43-d013', base: '쉬다', answer: '쉴걸요', meaning: 'is probably resting', wrong: ['쉬을걸요', '쉬걸요', '쉬어걸요'], explanation: 'The stem ends in a vowel, so add ㄹ걸요: 쉴걸요.' }),
  make({ ...probably, id: 'ch43-d014', base: '갔다', answer: '갔을걸요', meaning: 'has probably gone', wrong: ['갔걸요', '가었을걸요', '갔일걸요'], explanation: 'After the past 갔, add 을걸요: 갔을걸요.' }),
  make({ ...probably, id: 'ch43-d015', base: '만들다', answer: '만들걸요', meaning: 'will probably make it', wrong: ['만들을걸요', '만드을걸요', '만들어걸요'], explanation: 'The stem already ends in ㄹ, so add 걸요: 만들걸요.' }),
  make({ ...probably, id: 'ch43-d016', base: '좋아하다', answer: '좋아할걸요', meaning: 'will probably like it', wrong: ['좋아하을걸요', '좋아하걸요', '좋아해걸요'], explanation: '하 ends in a vowel, so add ㄹ걸요: 좋아할걸요.' }),
]
