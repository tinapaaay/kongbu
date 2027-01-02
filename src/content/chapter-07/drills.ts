import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for Chapter 7. 'ㅂ' irregular: present, past, the formal 습니다 (no change) and the
 * regular 입다. 안: verbs, describing words, noun + 하다 verbs, 좋아하다 and the past. Wrong forms are real mistakes:
 * keeping ㅂ (덥어요), 와 for 워 (더와요), changing a regular word (이워요), putting 안 after the verb (와요 안) or
 * in front of a noun + 하다 verb (안 청소해요), and not joining vowels (안 오아요).
 */
const d = drillMaker('ch7')

export const chapter7Drills: Drill[] = [
  // ---------- grammar.b-irregular ----------
  d({
    id: 'ch7-d001', conceptId: 'grammar.b-irregular',
    base: '덥다', ending: '-아요/어요', answer: '더워요',
    meaning: 'it’s hot (weather)',
    wrong: ['덥어요', '더와요', '더어요'],
    explanation: 'Before 어요, ㅂ becomes 우, and 우 + 어요 joins into 워요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d002', conceptId: 'grammar.b-irregular',
    base: '춥다', ending: '-아요/어요', answer: '추워요',
    meaning: 'it’s cold (weather)',
    wrong: ['춥어요', '추와요', '추어요'],
    explanation: 'Drop ㅂ, add 우, then join 우 + 어요. The ending is 워, not 와.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d003', conceptId: 'grammar.b-irregular',
    base: '쉽다', ending: '-아요/어요', answer: '쉬워요',
    meaning: 'it’s easy',
    wrong: ['쉽어요', '쉬와요', '쉽워요'],
    explanation: 'The ㅂ goes away completely. Keeping it and adding 워 (쉽워요) is a common slip.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d004', conceptId: 'grammar.b-irregular',
    base: '어렵다', ending: '-아요/어요', answer: '어려워요',
    meaning: 'it’s difficult',
    wrong: ['어렵어요', '어려와요', '어렵워요'],
    explanation: 'Only the last syllable changes: 렵 loses ㅂ and becomes 려워.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d005', conceptId: 'grammar.b-irregular',
    base: '차갑다', ending: '-아요/어요', answer: '차가워요',
    meaning: 'it’s cold to the touch',
    wrong: ['차갑아요', '차가와요', '차갑워요'],
    explanation: 'Even after ㅏ, these describing words take 워, not 와.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d006', conceptId: 'grammar.b-irregular',
    base: '뜨겁다', ending: '-아요/어요', answer: '뜨거워요',
    meaning: 'it’s hot to the touch',
    wrong: ['뜨겁어요', '뜨거와요', '뜨겁워요'],
    explanation: 'Drop ㅂ from 겁, add 우, and join it with 어요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d007', conceptId: 'grammar.b-irregular',
    base: '덥다', ending: '-았/었어요', answer: '더웠어요',
    meaning: 'it was hot (weather)',
    wrong: ['덥었어요', '더왔어요', '더워었어요'],
    explanation: '었 starts with a vowel, so ㅂ changes here too: 더우 + 었어요 joins into one syllable.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d008', conceptId: 'grammar.b-irregular',
    base: '어렵다', ending: '-았/었어요', answer: '어려웠어요',
    meaning: 'it was difficult',
    wrong: ['어렵었어요', '어려왔어요', '어려워었어요'],
    explanation: 'Build the past on 어려우, then join 우 + 었 into 웠.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d009', conceptId: 'grammar.b-irregular',
    base: '춥다', ending: '-(스)ㅂ니다', answer: '춥습니다',
    meaning: 'it’s cold (formal)',
    wrong: ['추웁니다', '추워습니다', '춥니다'],
    explanation: '습니다 starts with a consonant, so nothing changes: the stem keeps ㅂ and takes 습니다.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d010', conceptId: 'grammar.b-irregular',
    base: '입다', ending: '-아요/어요', answer: '입어요',
    meaning: '(I) wear',
    wrong: ['이워요', '입워요', '이와요'],
    explanation: '입다 (to wear) is one of the regular ㅂ verbs, so the ㅂ stays.',
    typed: { also: [] },
  }),

  // ---------- grammar.an-negation ----------
  d({
    id: 'ch7-d011', conceptId: 'grammar.an-negation',
    base: '오다', ending: '안 + -아요/어요', answer: '안 와요',
    meaning: '(rain, snow) isn’t falling',
    wrong: ['와요 안', '안 오아요', '안 오요'],
    explanation: '안 goes right before the verb, with a space, and 오 + 아요 still joins into 와요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d012', conceptId: 'grammar.an-negation',
    base: '먹다', ending: '안 + -아요/어요', answer: '안 먹어요',
    meaning: '(I) don’t eat',
    wrong: ['먹어요 안', '안 먹아요', '먹 안 어요'],
    explanation: 'Put 안 in front of the whole verb. The verb itself doesn’t change.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d013', conceptId: 'grammar.an-negation',
    base: '춥다', ending: '안 + -아요/어요', answer: '안 추워요',
    meaning: 'it isn’t cold',
    wrong: ['안 춥어요', '추워요 안', '안 추와요'],
    explanation: '안 works with describing words too, and 춥다 still changes its ㅂ.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d014', conceptId: 'grammar.an-negation',
    base: '불다', ending: '안 + -아요/어요', answer: '안 불어요',
    meaning: '(the wind) isn’t blowing',
    wrong: ['안 불아요', '불어요 안', '안 부러요'],
    explanation: 'The vowel in 불 is ㅜ, so it takes 어요. Write 불어요 even though it sounds like 부러요.',
    typed: { also: [] },
  }),
  d({
    id: 'ch7-d015', conceptId: 'grammar.an-negation',
    base: '청소하다', ending: '안 + -아요/어요', answer: '청소 안 해요',
    meaning: '(I) don’t clean',
    wrong: ['안 청소해요', '청소 안 하요', '청소해요 안'],
    explanation: 'A noun + 하다 verb splits: the noun, then 안, then 해요.',
    typed: { also: ['청소를 안 해요', '청소 안 하여요', '청소를 안 하여요'] },
  }),
  d({
    id: 'ch7-d016', conceptId: 'grammar.an-negation',
    base: '공부하다', ending: '안 + -아요/어요', answer: '공부 안 해요',
    meaning: '(I) don’t study',
    wrong: ['안 공부해요', '공부하 안 해요', '공부 안 하요'],
    explanation: '안 goes between 공부 and 하다. 공부를 안 해요, with 를, is also right.',
    typed: { also: ['공부를 안 해요', '공부 안 하여요', '공부를 안 하여요'] },
  }),
  d({
    id: 'ch7-d017', conceptId: 'grammar.an-negation',
    base: '좋아하다', ending: '안 + -아요/어요', answer: '안 좋아해요',
    meaning: '(I) don’t like',
    wrong: ['좋아 안 해요', '좋아해요 안', '안 좋아하요'],
    explanation: '좋아 is not a noun, so 좋아하다 doesn’t split. 안 goes in front of the whole verb.',
    typed: { also: ['안 좋아하여요'] },
  }),
  d({
    id: 'ch7-d018', conceptId: 'grammar.an-negation',
    base: '가다', ending: '안 + -았/었어요', answer: '안 갔어요',
    meaning: '(I) didn’t go',
    wrong: ['갔어요 안', '안 가었어요', '안 갔요'],
    explanation: 'For the past, put 안 before the past form. 가 + 았 joins into 갔.',
    typed: { also: [] },
  }),
]
