import type { Drill } from '../schemas'
import { drillMaker } from '../questionBuilder'

const make = drillMaker('ch33')
const tend = { conceptId: 'grammar.neun-pyeonida', ending: '-는/(으)ㄴ 편이다' }
const because = { conceptId: 'grammar.geodeunyo', ending: '-거든요' }

/** Original draft practice; pending teacher review. */
export const chapter33Drills: Drill[] = [
  make({ ...tend, id: 'ch33-d001', base: '먹다', answer: '먹는 편이에요', meaning: 'tends to eat', wrong: ['먹은 편이에요', '먹을 편이에요', '먹어 편이에요'], explanation: '먹다 is a verb, so use -는 편이다.' }),
  make({ ...tend, id: 'ch33-d002', base: '만들다', answer: '만드는 편이에요', meaning: 'tends to make', wrong: ['만들는 편이에요', '만들은 편이에요', '만들 편이에요'], explanation: 'It is a verb ending in ㄹ. ㄹ drops before ㄴ: 만드는 편이에요.' }),
  make({ ...tend, id: 'ch33-d003', base: '높다', answer: '높은 편이에요', meaning: 'is rather high', wrong: ['높는 편이에요', '높ㄴ 편이에요', '높아 편이에요'], explanation: '높다 is an adjective ending in a consonant, so add 은: 높은 편이에요.' }),
  make({ ...tend, id: 'ch33-d004', base: '크다', answer: '큰 편이에요', meaning: 'is rather big', wrong: ['크는 편이에요', '크은 편이에요', '커 편이에요'], explanation: '크다 is an adjective with no final consonant, so add ㄴ: 큰 편이에요.' }),
  make({ ...tend, id: 'ch33-d005', base: '길다', answer: '긴 편이에요', meaning: 'is rather long', wrong: ['길은 편이에요', '길는 편이에요', '길 편이에요'], explanation: 'It is an adjective ending in ㄹ. ㄹ drops and ㄴ is added: 긴 편이에요.' }),
  make({ ...tend, id: 'ch33-d006', base: '맵다', answer: '매운 편이에요', meaning: 'is rather spicy', wrong: ['맵은 편이에요', '맵는 편이에요', '매우는 편이에요'], explanation: 'ㅂ changes to 우, and ㄴ is added: 매운 편이에요.' }),
  make({ ...tend, id: 'ch33-d007', base: '재미있다', answer: '재미있는 편이에요', meaning: 'is rather fun', wrong: ['재미있은 편이에요', '재미있을 편이에요', '재미있어 편이에요'], explanation: 'Words with 있다 use -는: 재미있는 편이에요.' }),
  make({ ...tend, id: 'ch33-d008', base: '조용하다', answer: '조용한 편이에요', meaning: 'is rather quiet', wrong: ['조용하는 편이에요', '조용하은 편이에요', '조용해 편이에요'], explanation: 'It is an adjective, so 하 takes ㄴ: 조용한 편이에요.' }),
  make({ ...because, id: 'ch33-d009', base: '바쁘다', answer: '바쁘거든요', meaning: 'because I’m busy, you see', wrong: ['바빠거든요', '바쁜거든요', '바쁘는거든요'], explanation: 'Add 거든요 straight to the stem 바쁘.' }),
  make({ ...because, id: 'ch33-d010', base: '춥다', answer: '춥거든요', meaning: 'because it’s cold, you see', wrong: ['추우거든요', '추워거든요', '추운거든요'], explanation: 'ㅂ changes only before a vowel, so 춥 stays: 춥거든요.' }),
  make({ ...because, id: 'ch33-d011', base: '살다', answer: '살거든요', meaning: 'because I live there, you see', wrong: ['사거든요', '사는거든요', '살아거든요'], explanation: 'Add 거든요 straight to the stem. ㄹ stays: 살거든요.' }),
  make({ ...because, id: 'ch33-d012', base: '듣다', answer: '듣거든요', meaning: 'because I listen to it, you see', wrong: ['들거든요', '들으거든요', '듣는거든요'], explanation: 'ㄷ changes only before a vowel, so 듣 stays: 듣거든요.' }),
  make({ ...because, id: 'ch33-d013', base: '좋아하다', answer: '좋아하거든요', meaning: 'because I like it, you see', wrong: ['좋아해거든요', '좋아하는거든요', '좋아한거든요'], explanation: 'Add 거든요 to 하, not 해: 좋아하거든요.' }),
  make({ ...because, id: 'ch33-d014', base: '없다', answer: '없거든요', meaning: 'because there isn’t any, you see', wrong: ['없어거든요', '없는거든요', '없으거든요'], explanation: 'Add 거든요 straight to the stem 없.' }),
  make({ ...because, id: 'ch33-d015', base: '아프다', answer: '아프거든요', meaning: 'because it hurts, you see', wrong: ['아파거든요', '아픈거든요', '아프는거든요'], explanation: 'Add 거든요 straight to the stem 아프.' }),
  make({ ...because, id: 'ch33-d016', base: '힘들다', answer: '힘들거든요', meaning: 'because it’s hard, you see', wrong: ['힘드거든요', '힘들어거든요', '힘든거든요'], explanation: 'Add 거든요 straight to the stem. ㄹ stays: 힘들거든요.' }),
]
