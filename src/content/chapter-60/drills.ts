import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch60')
const sudden = { conceptId: 'grammar.neun-barame', ending: '-는 바람에' }
const goal = { conceptId: 'grammar.euryeomyeon', ending: '-(으)려면' }

/** Original draft practice; pending teacher review. */
export const chapter60Drills: Drill[] = [
  make({ ...sudden, id: 'ch60-d001', base: '놓치다', answer: '놓치는 바람에', meaning: 'because I missed it', wrong: ['놓친 바람에', '놓칠 바람에', '놓쳐 바람에'], explanation: 'Always use 는 바람에: 놓치는 바람에.' }),
  make({ ...sudden, id: 'ch60-d002', base: '졸다', answer: '조는 바람에', meaning: 'because I dozed off', wrong: ['졸는 바람에', '존 바람에', '졸은 바람에'], explanation: 'ㄹ drops before 는: 조는 바람에.' }),
  make({ ...sudden, id: 'ch60-d003', base: '넘어지다', answer: '넘어지는 바람에', meaning: 'because I fell', wrong: ['넘어진 바람에', '넘어져 바람에', '넘어질 바람에'], explanation: 'Always use 는 바람에: 넘어지는 바람에.' }),
  make({ ...sudden, id: 'ch60-d004', base: '눈이 오다', answer: '눈이 오는 바람에', meaning: 'because it snowed', wrong: ['눈이 온 바람에', '눈이 와 바람에', '눈이 올 바람에'], explanation: 'Always use 는 바람에: 오는 바람에.' }),
  make({ ...sudden, id: 'ch60-d005', base: '고장 나다', answer: '고장 나는 바람에', meaning: 'because it broke down', wrong: ['고장 난 바람에', '고장 나은 바람에', '고장 날 바람에'], explanation: 'Always use 는 바람에: 고장 나는 바람에.' }),
  make({ ...sudden, id: 'ch60-d006', base: '늦잠을 자다', answer: '늦잠을 자는 바람에', meaning: 'because I overslept', wrong: ['늦잠을 잔 바람에', '늦잠을 자서 바람에', '늦잠을 잤는 바람에'], explanation: 'Always use 는 바람에: 자는 바람에.' }),
  make({ ...sudden, id: 'ch60-d007', base: '문이 열리다', answer: '문이 열리는 바람에', meaning: 'because the door opened', wrong: ['문이 열린 바람에', '문이 열려 바람에', '문이 열렸는 바람에'], explanation: 'Always use 는 바람에: 열리는 바람에.' }),
  make({ ...sudden, id: 'ch60-d008', base: '잊어버리다', answer: '잊어버리는 바람에', meaning: 'because I forgot', wrong: ['잊어버린 바람에', '잊어버릴 바람에', '잊어버렸는 바람에'], explanation: 'Always use 는 바람에: 잊어버리는 바람에.' }),
  make({ ...goal, id: 'ch60-d009', base: '사다', answer: '사려면', meaning: 'if you want to buy it', wrong: ['사으려면', '살려면', '사러면'], explanation: '사 ends in a vowel, so add 려면: 사려면.' }),
  make({ ...goal, id: 'ch60-d010', base: '찾다', answer: '찾으려면', meaning: 'if you want to find it', wrong: ['찾려면', '찾을려면', '찾으러면'], explanation: 'The stem ends in a consonant, so add 으려면: 찾으려면.' }),
  make({ ...goal, id: 'ch60-d011', base: '놀다', answer: '놀려면', meaning: 'if you want to play', wrong: ['놀으려면', '노려면', '놀러면'], explanation: 'The stem ends in ㄹ, so just add 려면: 놀려면.' }),
  make({ ...goal, id: 'ch60-d012', base: '듣다', answer: '들으려면', meaning: 'if you want to listen', wrong: ['듣으려면', '들려면', '듣려면'], explanation: 'ㄷ changes to ㄹ before 으려면: 들으려면.' }),
  make({ ...goal, id: 'ch60-d013', base: '돕다', answer: '도우려면', meaning: 'if you want to help', wrong: ['돕으려면', '도와려면', '돕려면'], explanation: 'ㅂ changes to 우, and then add 려면: 도우려면.' }),
  make({ ...goal, id: 'ch60-d014', base: '신청하다', answer: '신청하려면', meaning: 'if you want to apply', wrong: ['신청해려면', '신청할려면', '신청하으려면'], explanation: '하 ends in a vowel, so add 려면: 신청하려면.' }),
  make({ ...goal, id: 'ch60-d015', base: '읽다', answer: '읽으려면', meaning: 'if you want to read it', wrong: ['읽려면', '읽어려면', '읽을려면'], explanation: 'The stem ends in a consonant, so add 으려면: 읽으려면.' }),
  make({ ...goal, id: 'ch60-d016', base: '짓다', answer: '지으려면', meaning: 'if you want to build it', wrong: ['짓으려면', '지려면', '짓려면'], explanation: 'ㅅ drops before 으려면: 지으려면.' }),
]
