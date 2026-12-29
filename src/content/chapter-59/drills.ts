import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch59')
const evenif = { conceptId: 'grammar.deorado', ending: '-더라도' }
const guess = { conceptId: 'grammar.neunji-reason', ending: '-는지/(으)ㄴ지' }

/** Original draft practice; pending teacher review. */
export const chapter59Drills: Drill[] = [
  make({ ...evenif, id: 'ch59-d001', base: '가다', answer: '가더라도', meaning: 'even if I go', wrong: ['가서더라도', '간더라도', '갈더라도'], explanation: 'Add 더라도 straight to the stem: 가더라도.' }),
  make({ ...evenif, id: 'ch59-d002', base: '춥다', answer: '춥더라도', meaning: 'even if it’s cold', wrong: ['추우더라도', '추워더라도', '추운더라도'], explanation: 'ㅂ changes only before a vowel, so 춥 stays: 춥더라도.' }),
  make({ ...evenif, id: 'ch59-d003', base: '듣다', answer: '듣더라도', meaning: 'even if I hear it', wrong: ['들더라도', '들으더라도', '들어더라도'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣더라도.' }),
  make({ ...evenif, id: 'ch59-d004', base: '살다', answer: '살더라도', meaning: 'even if I live there', wrong: ['사더라도', '살으더라도', '산더라도'], explanation: 'Add 더라도 straight to the stem. ㄹ stays: 살더라도.' }),
  make({ ...evenif, id: 'ch59-d005', base: '피곤하다', answer: '피곤하더라도', meaning: 'even if I’m tired', wrong: ['피곤해더라도', '피곤한더라도', '피곤할더라도'], explanation: 'Add 더라도 to 하, not 해: 피곤하더라도.' }),
  make({ ...evenif, id: 'ch59-d006', base: '늦다', answer: '늦더라도', meaning: 'even if it’s late', wrong: ['늦으더라도', '늦어더라도', '늦은더라도'], explanation: 'Add 더라도 straight to the stem: 늦더라도.' }),
  make({ ...evenif, id: 'ch59-d007', base: '주말', answer: '주말이더라도', meaning: 'even if it’s the weekend', wrong: ['주말더라도', '주말하더라도', '주말은더라도'], explanation: '주말 is a noun that ends in a consonant, so use 이더라도.' }),
  make({ ...evenif, id: 'ch59-d008', base: '모르다', answer: '모르더라도', meaning: 'even if I don’t know', wrong: ['몰라더라도', '모른더라도', '몰르더라도'], explanation: '르 changes only before 아 or 어, so 모르 stays: 모르더라도.' }),
  make({ ...guess, id: 'ch59-d009', base: '자다', answer: '자는지', meaning: 'maybe because they’re asleep', wrong: ['잔는지', '자은지', '자서지'], explanation: '자다 is a verb, so add 는지: 자는지.' }),
  make({ ...guess, id: 'ch59-d010', base: '좋다', answer: '좋은지', meaning: 'maybe because it’s good', wrong: ['좋는지', '좋지는', '좋아는지'], explanation: '좋다 is an adjective that ends in a consonant, so add 은지: 좋은지.' }),
  make({ ...guess, id: 'ch59-d011', base: '바쁘다', answer: '바쁜지', meaning: 'maybe because they’re busy', wrong: ['바쁘는지', '바쁘은지', '바빠는지'], explanation: '바쁘다 is an adjective that ends in a vowel, so add ㄴ지: 바쁜지.' }),
  make({ ...guess, id: 'ch59-d012', base: '살다', answer: '사는지', meaning: 'maybe because they live there', wrong: ['살는지', '살은지', '살으는지'], explanation: 'ㄹ drops before 는: 사는지.' }),
  make({ ...guess, id: 'ch59-d013', base: '맵다', answer: '매운지', meaning: 'maybe because it’s spicy', wrong: ['맵는지', '맵은지', '매워는지'], explanation: 'ㅂ changes to 우 before ㄴ: 매운지.' }),
  make({ ...guess, id: 'ch59-d014', base: '힘들다', answer: '힘든지', meaning: 'maybe because it’s hard', wrong: ['힘들은지', '힘들는지', '힘드는지'], explanation: '힘들다 is an adjective, and ㄹ drops before ㄴ: 힘든지.' }),
  make({ ...guess, id: 'ch59-d015', base: '재미없다', answer: '재미없는지', meaning: 'maybe because it’s boring', wrong: ['재미없은지', '재미없지는', '재미없어는지'], explanation: '없다 takes 는지: 재미없는지.' }),
  make({ ...guess, id: 'ch59-d016', base: '울다 (already)', answer: '울었는지', meaning: 'maybe because they cried', wrong: ['울는지', '울은지', '울렀는지'], explanation: 'It has already happened, so use 었는지: 울었는지.' }),
]
