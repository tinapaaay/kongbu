import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch50')
const partway = { conceptId: 'grammar.daga', ending: '-다가' }
const quoted = { conceptId: 'grammar.short-quotation', ending: '-(느)ㄴ대요, -(으)래요, -재요' }

/** Original draft practice; pending teacher review. */
export const chapter50Drills: Drill[] = [
  make({ ...partway, id: 'ch50-d001', base: '자다', answer: '자다가', meaning: 'while sleeping, then …', wrong: ['잔다가', '잘다가', '자으다가'], explanation: 'Add 다가 straight to the stem: 자다가.' }),
  make({ ...partway, id: 'ch50-d002', base: '먹다', answer: '먹다가', meaning: 'while eating, then …', wrong: ['먹으다가', '먹는다가', '먹어다가'], explanation: 'Add 다가 straight to the stem: 먹다가.' }),
  make({ ...partway, id: 'ch50-d003', base: '만들다', answer: '만들다가', meaning: 'while making it, then …', wrong: ['만드다가', '만들으다가', '만든다가'], explanation: 'Add 다가 straight to the stem. ㄹ stays: 만들다가.' }),
  make({ ...partway, id: 'ch50-d004', base: '걷다', answer: '걷다가', meaning: 'while walking, then …', wrong: ['걸다가', '걸으다가', '걷는다가'], explanation: 'ㄷ changes only before a vowel, so 걷 stays: 걷다가.' }),
  make({ ...partway, id: 'ch50-d005', base: '일하다', answer: '일하다가', meaning: 'while working, then …', wrong: ['일해다가', '일한다가', '일할다가'], explanation: 'Add 다가 to 하, not 해: 일하다가.' }),
  make({ ...partway, id: 'ch50-d006', base: '굽다', answer: '굽다가', meaning: 'while grilling, then …', wrong: ['구우다가', '구워다가', '굽으다가'], explanation: 'ㅂ changes only before a vowel, so 굽 stays: 굽다가.' }),
  make({ ...partway, id: 'ch50-d007', base: '놀다', answer: '놀다가', meaning: 'while playing, then …', wrong: ['노다가', '논다가', '놀으다가'], explanation: 'Add 다가 straight to the stem. ㄹ stays: 놀다가.' }),
  make({ ...partway, id: 'ch50-d008', base: '보다', answer: '보다가', meaning: 'while watching, then …', wrong: ['본다가', '봐다가', '볼다가'], explanation: 'Add 다가 straight to the stem: 보다가.' }),
  make({ ...quoted, id: 'ch50-d009', base: '“저는 내일 가요.”', answer: '내일 간대요', meaning: 'says he’s going tomorrow', wrong: ['내일 가대요', '내일 가재요', '내일 가는대요'], explanation: 'It is a statement, and 가다 ends in a vowel, so add ㄴ대요: 간대요.' }),
  make({ ...quoted, id: 'ch50-d010', base: '“저는 김치를 먹어요.”', answer: '김치를 먹는대요', meaning: 'says she eats kimchi', wrong: ['김치를 먹대요', '김치를 먹은대요', '김치를 먹재요'], explanation: 'It is a statement, and 먹다 ends in a consonant, so add 는대요: 먹는대요.' }),
  make({ ...quoted, id: 'ch50-d011', base: '“저는 바빠요.”', answer: '바쁘대요', meaning: 'says he’s busy', wrong: ['바쁜대요', '바쁘는대요', '바빠대요'], explanation: '바쁘다 is an adjective, so just add 대요: 바쁘대요.' }),
  make({ ...quoted, id: 'ch50-d012', base: '“앉으세요.”', answer: '앉으래요', meaning: 'says to sit down', wrong: ['앉래요', '앉는대요', '앉재요'], explanation: 'It is an order, and 앉다 ends in a consonant, so add 으래요: 앉으래요.' }),
  make({ ...quoted, id: 'ch50-d013', base: '“같이 먹읍시다.”', answer: '같이 먹재요', meaning: 'suggests eating together', wrong: ['같이 먹으재요', '같이 먹으래요', '같이 먹는대요'], explanation: 'It is a suggestion, so add 재요 straight to the stem: 먹재요.' }),
  make({ ...quoted, id: 'ch50-d014', base: '“일이 끝났어요.”', answer: '일이 끝났대요', meaning: 'says the work is done', wrong: ['일이 끝난대요', '일이 끝나재요', '일이 끝났는대요'], explanation: 'It is a past statement, so add 대요 to 끝났: 끝났대요.' }),
  make({ ...quoted, id: 'ch50-d015', base: '“여기서 기다리세요.”', answer: '여기서 기다리래요', meaning: 'says to wait here', wrong: ['여기서 기다리으래요', '여기서 기다린대요', '여기서 기다리재요'], explanation: 'It is an order, and 기다리다 ends in a vowel, so add 래요: 기다리래요.' }),
  make({ ...quoted, id: 'ch50-d016', base: '“이제 쉽시다.”', answer: '이제 쉬재요', meaning: 'suggests taking a break now', wrong: ['이제 쉬래요', '이제 쉽재요', '이제 쉰대요'], explanation: 'It is a suggestion, so add 재요 to 쉬다: 쉬재요.' }),
]
