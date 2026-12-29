import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch42')
const worry = { conceptId: 'grammar.eulkka-bwa', ending: '-(으)ㄹ까 봐' }
const asked = { conceptId: 'grammar.neunyago-hada', ending: '-느냐고/(으)냐고 하다' }

/** Original draft practice; pending teacher review. */
export const chapter42Drills: Drill[] = [
  make({ ...worry, id: 'ch42-d001', base: '늦다', answer: '늦을까 봐', meaning: 'in case I’m late', wrong: ['늦까 봐', '늦어까 봐', '늦는까 봐'], explanation: 'The stem ends in a consonant, so add 을까 봐: 늦을까 봐.' }),
  make({ ...worry, id: 'ch42-d002', base: '자다', answer: '잘까 봐', meaning: 'in case I fall asleep', wrong: ['자을까 봐', '자까 봐', '잤까 봐'], explanation: 'The stem ends in a vowel, so add ㄹ까 봐: 잘까 봐.' }),
  make({ ...worry, id: 'ch42-d003', base: '울다', answer: '울까 봐', meaning: 'in case someone cries', wrong: ['울을까 봐', '우을까 봐', '울어까 봐'], explanation: 'The stem already ends in ㄹ, so add 까 봐: 울까 봐.' }),
  make({ ...worry, id: 'ch42-d004', base: '덥다', answer: '더울까 봐', meaning: 'in case it’s hot', wrong: ['덥을까 봐', '더을까 봐', '덥까 봐'], explanation: 'ㅂ changes to 우: 더울까 봐.' }),
  make({ ...worry, id: 'ch42-d005', base: '듣다', answer: '들을까 봐', meaning: 'in case someone hears', wrong: ['듣을까 봐', '들까 봐', '듣까 봐'], explanation: 'ㄷ changes to ㄹ before 으: 들을까 봐.' }),
  make({ ...worry, id: 'ch42-d006', base: '잊다', answer: '잊을까 봐', meaning: 'in case I forget', wrong: ['이을까 봐', '잊까 봐', '잊어까 봐'], explanation: 'The stem ends in a consonant, so add 을까 봐: 잊을까 봐.' }),
  make({ ...worry, id: 'ch42-d007', base: '고장 나다', answer: '고장 날까 봐', meaning: 'in case it breaks down', wrong: ['고장 나을까 봐', '고장 나까 봐', '고장 났까 봐'], explanation: '나 ends in a vowel, so add ㄹ까 봐: 고장 날까 봐.' }),
  make({ ...worry, id: 'ch42-d008', base: '아프다', answer: '아플까 봐', meaning: 'in case it hurts', wrong: ['아프을까 봐', '아파까 봐', '아프까 봐'], explanation: 'The stem ends in a vowel, so add ㄹ까 봐: 아플까 봐.' }),
  make({ ...asked, id: 'ch42-d009', base: '가다', answer: '가느냐고 했어요', meaning: 'asked if I’m going', wrong: ['가으냐고 했어요', '간냐고 했어요', '가는냐고 했어요'], explanation: '가다 is a verb, so add 느냐고: 가느냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d010', base: '먹다', answer: '먹느냐고 했어요', meaning: 'asked if I eat it', wrong: ['먹으냐고 했어요', '먹은냐고 했어요', '먹어냐고 했어요'], explanation: '먹다 is a verb, so add 느냐고: 먹느냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d011', base: '만들다', answer: '만드느냐고 했어요', meaning: 'asked if I make it', wrong: ['만들으냐고 했어요', '만든냐고 했어요', '만들어냐고 했어요'], explanation: 'ㄹ drops before 느냐고: 만드느냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d012', base: '좋다', answer: '좋으냐고 했어요', meaning: 'asked if it’s good', wrong: ['좋은냐고 했어요', '좋는냐고 했어요', '좋아냐고 했어요'], explanation: '좋다 is an adjective ending in a consonant, so add 으냐고: 좋으냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d013', base: '바쁘다', answer: '바쁘냐고 했어요', meaning: 'asked if I’m busy', wrong: ['바쁘으냐고 했어요', '바빠냐고 했어요', '바쁜냐고 했어요'], explanation: '바쁘다 is an adjective ending in a vowel, so add 냐고: 바쁘냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d014', base: '맵다', answer: '매우냐고 했어요', meaning: 'asked if it’s spicy', wrong: ['맵으냐고 했어요', '매워냐고 했어요', '매운냐고 했어요'], explanation: 'ㅂ changes to 우: 매우냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d015', base: '힘들다', answer: '힘드냐고 했어요', meaning: 'asked if it’s hard', wrong: ['힘들으냐고 했어요', '힘든냐고 했어요', '힘들어냐고 했어요'], explanation: 'It is an adjective ending in ㄹ, and ㄹ drops: 힘드냐고 했어요.' }),
  make({ ...asked, id: 'ch42-d016', base: '학생', answer: '학생이냐고 했어요', meaning: 'asked if I’m a student', wrong: ['학생느냐고 했어요', '학생으냐고 했어요', '학생는냐고 했어요'], explanation: '학생 is a noun, so add 이냐고: 학생이냐고 했어요.' }),
]
