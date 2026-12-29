import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch51')
const undone = { conceptId: 'grammar.atdaga', ending: '-았다가/었다가' }
const casual = { conceptId: 'grammar.banmal', ending: '반말' }

/** Original draft practice; pending teacher review. */
export const chapter51Drills: Drill[] = [
  make({ ...undone, id: 'ch51-d001', base: '가다', answer: '갔다가', meaning: 'went, and then …', wrong: ['가았다가', '갔는다가', '가다었가'], explanation: '가 and 았 join: 갔다가.' }),
  make({ ...undone, id: 'ch51-d002', base: '입다', answer: '입었다가', meaning: 'put it on, and then …', wrong: ['입았다가', '이웠다가', '입으었다가'], explanation: 'The vowel is ㅣ, so add 었다가: 입었다가.' }),
  make({ ...undone, id: 'ch51-d003', base: '켜다', answer: '켰다가', meaning: 'turned it on, and then …', wrong: ['켜았다가', '키었다가', '켰는다가'], explanation: '켜 and 었 join: 켰다가.' }),
  make({ ...undone, id: 'ch51-d004', base: '끄다', answer: '껐다가', meaning: 'turned it off, and then …', wrong: ['끄었다가', '깠다가', '끘다가'], explanation: 'ㅡ drops before 었: 껐다가.' }),
  make({ ...undone, id: 'ch51-d005', base: '약속하다', answer: '약속했다가', meaning: 'promised, and then …', wrong: ['약속하았다가', '약속하였는다가', '약속핬다가'], explanation: '하다 becomes 했다가: 약속했다가.' }),
  make({ ...undone, id: 'ch51-d006', base: '앉다', answer: '앉았다가', meaning: 'sat down, and then …', wrong: ['앉었다가', '안잤다가', '앉으았다가'], explanation: 'The vowel is ㅏ, so add 았다가: 앉았다가.' }),
  make({ ...undone, id: 'ch51-d007', base: '빼다', answer: '뺐다가', meaning: 'took it out, and then …', wrong: ['빼았다가', '뺬다가', '빼였다가'], explanation: '빼 and 었 join: 뺐다가.' }),
  make({ ...undone, id: 'ch51-d008', base: '눕다', answer: '누웠다가', meaning: 'lay down, and then …', wrong: ['눕었다가', '누왔다가', '누었다가'], explanation: 'ㅂ changes to 우, and 우 and 었 join: 누웠다가.' }),
  make({ ...casual, id: 'ch51-d009', base: '먹어요.', answer: '먹어.', meaning: 'I’m eating.', wrong: ['먹아.', '먹으.', '먹어라요.'], explanation: 'Just take off 요: 먹어.' }),
  make({ ...casual, id: 'ch51-d010', base: '학생이에요.', answer: '학생이야.', meaning: 'I’m a student.', wrong: ['학생야.', '학생이에.', '학생아.'], explanation: '학생 ends in a consonant, so use 이야: 학생이야.' }),
  make({ ...casual, id: 'ch51-d011', base: '친구예요.', answer: '친구야.', meaning: 'It’s a friend.', wrong: ['친구이야.', '친구예.', '친구아.'], explanation: '친구 ends in a vowel, so use 야: 친구야.' }),
  make({ ...casual, id: 'ch51-d012', base: '같이 갑시다.', answer: '같이 가자.', meaning: 'Let’s go together.', wrong: ['같이 가라.', '같이 갑자.', '같이 가니?'], explanation: 'The casual suggestion is -자: 가자.' }),
  make({ ...casual, id: 'ch51-d013', base: '가지 마세요.', answer: '가지 마.', meaning: 'Don’t go.', wrong: ['가지 말어.', '가지 않자.', '가지 마요라.'], explanation: '-지 마세요 becomes -지 마: 가지 마.' }),
  make({ ...casual, id: 'ch51-d014', base: '내일 할 거예요.', answer: '내일 할 거야.', meaning: 'I’ll do it tomorrow.', wrong: ['내일 할 거이야.', '내일 할 거예.', '내일 할 거어.'], explanation: '거예요 becomes 거야: 할 거야.' }),
  make({ ...casual, id: 'ch51-d015', base: '이건 제 책이에요.', answer: '이건 내 책이야.', meaning: 'This is my book.', wrong: ['이건 제 책이야.', '이건 나 책이야.', '이건 내 책야.'], explanation: '제 becomes 내, and 책 takes 이야: 내 책이야.' }),
  make({ ...casual, id: 'ch51-d016', base: '네, 좋아요.', answer: '응, 좋아.', meaning: 'Yes, I like it.', wrong: ['네, 좋아.', '응, 좋아요.', '아니, 좋아.'], explanation: '네 becomes 응, and take off 요: 응, 좋아.' }),
]
