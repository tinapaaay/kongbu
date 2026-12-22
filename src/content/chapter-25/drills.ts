import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch25')
const eureo = { conceptId: 'grammar.eureo-purpose', ending: '-(으)러' }
const ttaemune = { conceptId: 'grammar.gi-ttaemune-reason', ending: '-기 때문에' }

/** Original draft practice; pending teacher review. */
export const chapter25Drills: Drill[] = [
  make({ ...eureo, id: 'ch25-d001', base: '사다', answer: '사러', meaning: '(go) to buy', wrong: ['사으러', '살러', '사려'], explanation: 'The stem 사 ends in a vowel, so add 러.' }),
  make({ ...eureo, id: 'ch25-d002', base: '찾다', answer: '찾으러', meaning: '(go) to look for or pick up', wrong: ['찾러', '찾아러', '찾을러'], explanation: 'The stem 찾 ends in a consonant, so add 으러.' }),
  make({ ...eureo, id: 'ch25-d003', base: '놀다', answer: '놀러', meaning: '(go) to have fun or hang out', wrong: ['놀으러', '노러', '놀아러'], explanation: 'A stem ending in ㄹ takes 러 with no 으, and ㄹ stays: 놀러.' }),
  make({ ...eureo, id: 'ch25-d004', base: '듣다', answer: '들으러', meaning: '(go) to listen', wrong: ['듣으러', '듣러', '들러'], explanation: 'In 듣다, ㄷ changes to ㄹ before a vowel, and 으 stays: 들으러. (들러 is from 들다, to lift.)' }),
  make({ ...eureo, id: 'ch25-d005', base: '빌리다', answer: '빌리러', meaning: '(go) to borrow', wrong: ['빌리으러', '빌려러', '빌릴러'], explanation: 'The stem 빌리 ends in a vowel, so add 러. 빌려 is only for -아요/어요 forms.' }),
  make({ ...eureo, id: 'ch25-d006', base: '씻다', answer: '씻으러', meaning: '(go) to wash', wrong: ['씻러', '씨으러', '씻어러'], explanation: 'The stem 씻 ends in a consonant, so add 으러. ㅅ does not drop in 씻다.' }),
  make({ ...eureo, id: 'ch25-d007', base: '돕다', answer: '도우러', meaning: '(go) to help', wrong: ['돕으러', '돕러', '도와러'], explanation: 'In 돕다, ㅂ changes to 우 before 으. Then add 러: 도우러.' }),
  make({ ...eureo, id: 'ch25-d008', base: '인사하다', answer: '인사하러', meaning: '(go) to say hello', wrong: ['인사해러', '인사하으러', '인사할러'], explanation: 'Add 러 to 하, not 해: 인사하러.' }),
  make({ ...ttaemune, id: 'ch25-d009', base: '바쁘다', answer: '바쁘기 때문에', meaning: 'because I am busy', wrong: ['바빠기 때문에', '바쁜기 때문에', '바쁘 때문에'], explanation: 'Take away 다 and add 기 때문에 to the stem 바쁘. 바빠 is only for -아요/어요 forms.' }),
  make({ ...ttaemune, id: 'ch25-d010', base: '춥다', answer: '춥기 때문에', meaning: 'because it is cold', wrong: ['추우기 때문에', '추워기 때문에', '추운기 때문에'], explanation: 'ㅂ changes only before a vowel. 기 starts with a consonant, so 춥 stays.' }),
  make({ ...ttaemune, id: 'ch25-d011', base: '듣다', answer: '듣기 때문에', meaning: 'because I listen', wrong: ['들기 때문에', '들으기 때문에', '들어기 때문에'], explanation: 'ㄷ changes only before a vowel. 기 starts with a consonant, so 듣 stays. (들기 is from 들다, to lift.)' }),
  make({ ...ttaemune, id: 'ch25-d012', base: '멀다', answer: '멀기 때문에', meaning: 'because it is far', wrong: ['머기 때문에', '멀으기 때문에', '멀어기 때문에'], explanation: 'Keep ㄹ before 기: 멀기 때문에.' }),
  make({ ...ttaemune, id: 'ch25-d013', base: '모르다', answer: '모르기 때문에', meaning: 'because I don’t know', wrong: ['몰라기 때문에', '몰르기 때문에', '모르는기 때문에'], explanation: 'Add 기 때문에 to the stem 모르. 몰라 is only for -아요/어요 forms.' }),
  make({ ...ttaemune, id: 'ch25-d014', base: '없다', answer: '없기 때문에', meaning: 'because there isn’t any', wrong: ['없으기 때문에', '없어기 때문에', '없는기 때문에'], explanation: '기 joins the stem 없 directly. No 으 is needed after a consonant.' }),
  make({ ...ttaemune, id: 'ch25-d015', base: '좋아하다', answer: '좋아하기 때문에', meaning: 'because I like it', wrong: ['좋아해기 때문에', '좋아한기 때문에', '좋아하 때문에'], explanation: 'Add 기 때문에 to 하, not 해: 좋아하기 때문에.' }),
  make({ ...ttaemune, id: 'ch25-d016', base: '학생이다', answer: '학생이기 때문에', meaning: 'because I am a student', wrong: ['학생기 때문에', '학생이에기 때문에', '학생인기 때문에'], explanation: 'Take away 다 from 학생이다 and add 기 때문에. Keep 이 after a consonant.' }),
]
