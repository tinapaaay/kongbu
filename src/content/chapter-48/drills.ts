import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch48')
const become = { conceptId: 'grammar.a-eojida', ending: '-아지다/어지다' }
const thanks = { conceptId: 'grammar.deokbune', ending: '-는/(으)ㄴ 덕분에' }

/** Original draft practice; pending teacher review. */
export const chapter48Drills: Drill[] = [
  make({ ...become, id: 'ch48-d001', base: '작다', answer: '작아졌어요', meaning: 'has become small', wrong: ['작어졌어요', '작졌어요', '작으졌어요'], explanation: 'The vowel is ㅏ, so add 아지다: 작아졌어요.' }),
  make({ ...become, id: 'ch48-d002', base: '길다', answer: '길어졌어요', meaning: 'has become long', wrong: ['길아졌어요', '길졌어요', '기러졌어요'], explanation: 'The vowel is ㅣ, so add 어지다: 길어졌어요.' }),
  make({ ...become, id: 'ch48-d003', base: '유명하다', answer: '유명해졌어요', meaning: 'has become famous', wrong: ['유명하졌어요', '유명하어졌어요', '유명해었어요'], explanation: '하다 becomes 해지다: 유명해졌어요.' }),
  make({ ...become, id: 'ch48-d004', base: '춥다', answer: '추워졌어요', meaning: 'has gotten cold', wrong: ['춥어졌어요', '추와졌어요', '춥졌어요'], explanation: 'ㅂ changes to 우, and 우 and 어 join: 추워졌어요.' }),
  make({ ...become, id: 'ch48-d005', base: '바쁘다', answer: '바빠졌어요', meaning: 'has gotten busy', wrong: ['바쁘어졌어요', '바뻐졌어요', '바쁘졌어요'], explanation: 'ㅡ drops, and the vowel before it is ㅏ: 바빠졌어요.' }),
  make({ ...become, id: 'ch48-d006', base: '빠르다', answer: '빨라졌어요', meaning: 'has gotten fast', wrong: ['빠르어졌어요', '빠라졌어요', '빨러졌어요'], explanation: '르 changes to ㄹ라 after ㅏ: 빨라졌어요.' }),
  make({ ...become, id: 'ch48-d007', base: '좋다', answer: '좋아졌어요', meaning: 'has gotten better', wrong: ['좋어졌어요', '조아졌어요', '좋졌어요'], explanation: 'The vowel is ㅗ, so add 아지다: 좋아졌어요.' }),
  make({ ...become, id: 'ch48-d008', base: '예쁘다', answer: '예뻐졌어요', meaning: 'has become pretty', wrong: ['예쁘어졌어요', '예빠졌어요', '예쁘졌어요'], explanation: 'ㅡ drops, and the vowel before it is ㅖ: 예뻐졌어요.' }),
  make({ ...thanks, id: 'ch48-d009', base: '돕다', answer: '도운 덕분에', meaning: 'thanks to someone helping', wrong: ['돕은 덕분에', '도은 덕분에', '도와 덕분에'], explanation: 'ㅂ changes to 우 before ㄴ: 도운 덕분에.' }),
  make({ ...thanks, id: 'ch48-d010', base: '먹다', answer: '먹은 덕분에', meaning: 'thanks to having eaten it', wrong: ['먹 덕분에', '먹을 덕분에', '먹어 덕분에'], explanation: 'The stem ends in a consonant, so add 은: 먹은 덕분에.' }),
  make({ ...thanks, id: 'ch48-d011', base: '가르쳐 주다', answer: '가르쳐 준 덕분에', meaning: 'thanks to someone teaching me', wrong: ['가르쳐 주은 덕분에', '가르쳐 줘 덕분에', '가르쳐 줄 덕분에'], explanation: '주다 ends in a vowel, so add ㄴ: 가르쳐 준 덕분에.' }),
  make({ ...thanks, id: 'ch48-d012', base: '만들다', answer: '만든 덕분에', meaning: 'thanks to someone making it', wrong: ['만들은 덕분에', '만들 덕분에', '만들어 덕분에'], explanation: 'ㄹ drops before ㄴ: 만든 덕분에.' }),
  make({ ...thanks, id: 'ch48-d013', base: '듣다', answer: '들은 덕분에', meaning: 'thanks to having listened', wrong: ['듣은 덕분에', '들 덕분에', '들어 덕분에'], explanation: 'ㄷ changes to ㄹ before 은: 들은 덕분에.' }),
  make({ ...thanks, id: 'ch48-d014', base: '연습하다', answer: '연습한 덕분에', meaning: 'thanks to having practiced', wrong: ['연습하은 덕분에', '연습해 덕분에', '연습할 덕분에'], explanation: '하 ends in a vowel, so add ㄴ: 연습한 덕분에.' }),
  make({ ...thanks, id: 'ch48-d015', base: '부모님', answer: '부모님 덕분에', meaning: 'thanks to my parents', wrong: ['부모님은 덕분에', '부모님한 덕분에', '부모님을 덕분에'], explanation: '부모님 is a noun, so just add 덕분에: 부모님 덕분에.' }),
  make({ ...thanks, id: 'ch48-d016', base: '알려 주다', answer: '알려 준 덕분에', meaning: 'thanks to someone telling me', wrong: ['알려 주은 덕분에', '알려 줄 덕분에', '알려 줘 덕분에'], explanation: '주다 ends in a vowel, so add ㄴ: 알려 준 덕분에.' }),
]
