import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch58')
const both = { conceptId: 'grammar.ppunman-anira', ending: '뿐만 아니라' }
const hope = { conceptId: 'grammar.eumyeon-joketda', ending: '-(으)면 좋겠다' }

/** Original draft practice; pending teacher review. */
export const chapter58Drills: Drill[] = [
  make({ ...both, id: 'ch58-d001', base: '영어', answer: '영어뿐만 아니라', meaning: 'not only English', wrong: ['영어을 뿐만 아니라', '영어할 뿐만 아니라', '영어를뿐만 아니라'], explanation: '영어 is a noun, so just add 뿐만 아니라: 영어뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d002', base: '싸다', answer: '쌀 뿐만 아니라', meaning: 'not only cheap', wrong: ['싼 뿐만 아니라', '싸을 뿐만 아니라', '싸 뿐만 아니라'], explanation: 'The stem ends in a vowel, so add ㄹ 뿐만 아니라: 쌀 뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d003', base: '좋다', answer: '좋을 뿐만 아니라', meaning: 'not only good', wrong: ['좋은 뿐만 아니라', '좋 뿐만 아니라', '좋아 뿐만 아니라'], explanation: 'The stem ends in a consonant, so add 을 뿐만 아니라: 좋을 뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d004', base: '길다', answer: '길 뿐만 아니라', meaning: 'not only long', wrong: ['길을 뿐만 아니라', '긴 뿐만 아니라', '길은 뿐만 아니라'], explanation: 'The stem ends in ㄹ, so there is no extra 을: 길 뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d005', base: '맵다', answer: '매울 뿐만 아니라', meaning: 'not only spicy', wrong: ['맵을 뿐만 아니라', '매운 뿐만 아니라', '매워 뿐만 아니라'], explanation: 'ㅂ changes to 우, and then add ㄹ: 매울 뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d006', base: '친절하다', answer: '친절할 뿐만 아니라', meaning: 'not only kind', wrong: ['친절한 뿐만 아니라', '친절하을 뿐만 아니라', '친절해 뿐만 아니라'], explanation: '하 ends in a vowel, so add ㄹ 뿐만 아니라: 친절할 뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d007', base: '월급', answer: '월급뿐만 아니라', meaning: 'not only the salary', wrong: ['월급을 뿐만 아니라', '월급은 뿐만 아니라', '월급할 뿐만 아니라'], explanation: '월급 is a noun, so just add 뿐만 아니라: 월급뿐만 아니라.' }),
  make({ ...both, id: 'ch58-d008', base: '재미있다', answer: '재미있을 뿐만 아니라', meaning: 'not only fun', wrong: ['재미있는 뿐만 아니라', '재미있 뿐만 아니라', '재미있어 뿐만 아니라'], explanation: 'The stem ends in a consonant, so add 을 뿐만 아니라: 재미있을 뿐만 아니라.' }),
  make({ ...hope, id: 'ch58-d009', base: '가다', answer: '가면 좋겠어요', meaning: 'I hope we go', wrong: ['가으면 좋겠어요', '갈면 좋겠어요', '간면 좋겠어요'], explanation: '가 ends in a vowel, so add 면: 가면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d010', base: '있다', answer: '있으면 좋겠어요', meaning: 'I hope there is', wrong: ['있면 좋겠어요', '있는면 좋겠어요', '있어면 좋겠어요'], explanation: 'The stem ends in a consonant, so add 으면: 있으면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d011', base: '살다', answer: '살면 좋겠어요', meaning: 'I wish I lived there', wrong: ['살으면 좋겠어요', '사면 좋겠어요', '산면 좋겠어요'], explanation: 'The stem ends in ㄹ, so just add 면: 살면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d012', base: '쉽다', answer: '쉬우면 좋겠어요', meaning: 'I hope it’s easy', wrong: ['쉽으면 좋겠어요', '쉽면 좋겠어요', '쉬으면 좋겠어요'], explanation: 'ㅂ changes to 우, and then add 면: 쉬우면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d013', base: '듣다', answer: '들으면 좋겠어요', meaning: 'I hope they listen', wrong: ['듣으면 좋겠어요', '들면 좋겠어요', '듣면 좋겠어요'], explanation: 'ㄷ changes to ㄹ before 으면: 들으면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d014', base: '합격하다', answer: '합격하면 좋겠어요', meaning: 'I hope I pass', wrong: ['합격해면 좋겠어요', '합격하으면 좋겠어요', '합격할면 좋겠어요'], explanation: '하 ends in a vowel, so add 면: 합격하면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d015', base: '낫다', answer: '나으면 좋겠어요', meaning: 'I hope it gets better', wrong: ['낫으면 좋겠어요', '나면 좋겠어요', '낫면 좋겠어요'], explanation: 'ㅅ drops before 으면: 나으면 좋겠어요.' }),
  make({ ...hope, id: 'ch58-d016', base: '많다', answer: '많으면 좋겠어요', meaning: 'I wish there were a lot', wrong: ['많면 좋겠어요', '많는면 좋겠어요', '많아면 좋겠어요'], explanation: 'The stem ends in a consonant, so add 으면: 많으면 좋겠어요.' }),
]
