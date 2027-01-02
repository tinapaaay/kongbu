import { drillMaker } from '../questionBuilder'
import type { Drill } from '../schemas'

/**
 * Original draft form practice for Chapter 9. 주세요 with a number and a counting word: the native numbers
 * 하나–넷 shorten before a counter (한, 두, 세, 네), 다섯 stays, and each item takes its own counter. Wrong forms are
 * real mistakes: the full number (둘 잔), the 일·이·삼 number (이 잔), the wrong counter (세 명 for bottles), the
 * wrong order (두 잔 커피) and spelling by sound (게, 내). 하고 is a plain particle that never changes, so it has no drills.
 */
const d = drillMaker('ch9')

export const chapter9Drills: Drill[] = [
  d({
    id: 'ch9-d001', conceptId: 'grammar.juseyo-request',
    base: '커피 · 2 · 잔', ending: '주세요', answer: '커피 두 잔 주세요',
    meaning: 'Two cups of coffee, please.',
    wrong: ['커피 둘 잔 주세요', '커피 이 잔 주세요', '두 잔 커피 주세요'],
    explanation: '둘 shortens before a counting word, and the drink comes first.',
    typed: { also: ['커피를 두 잔 주세요', '커피 두 잔을 주세요'] },
  }),
  d({
    id: 'ch9-d002', conceptId: 'grammar.juseyo-request',
    base: '빵 · 1 · 개', ending: '주세요', answer: '빵 한 개 주세요',
    meaning: 'One piece of bread, please.',
    wrong: ['빵 하나 개 주세요', '빵 일 개 주세요', '빵 한 게 주세요'],
    explanation: '하나 shortens before a counting word. The counter for things is spelled 개.',
    typed: { also: ['빵을 한 개 주세요', '빵 한 개를 주세요'] },
  }),
  d({
    id: 'ch9-d003', conceptId: 'grammar.juseyo-request',
    base: '주스 · 3 · 병', ending: '주세요', answer: '주스 세 병 주세요',
    meaning: 'Three bottles of juice, please.',
    wrong: ['주스 셋 병 주세요', '주스 삼 병 주세요', '주스 세 명 주세요'],
    explanation: 'Use the native number, which shortens from 셋. 명 is for people, not bottles.',
    typed: { also: ['주스를 세 병 주세요', '주스 세 병을 주세요'] },
  }),
  d({
    id: 'ch9-d004', conceptId: 'grammar.juseyo-request',
    base: '비빔밥 · 2 · 그릇', ending: '주세요', answer: '비빔밥 두 그릇 주세요',
    meaning: 'Two bibimbap, please.',
    wrong: ['비빔밥 둘 그릇 주세요', '비빔밥 두 잔 주세요', '비빔밥 이 그릇 주세요'],
    explanation: 'A dish of food is a 그릇, and 둘 shortens before it.',
    typed: { also: ['비빔밥을 두 그릇 주세요', '비빔밥 두 그릇을 주세요'] },
  }),
  d({
    id: 'ch9-d005', conceptId: 'grammar.juseyo-request',
    base: '밥 · 1 · 공기', ending: '주세요', answer: '밥 한 공기 주세요',
    meaning: 'One bowl of rice, please.',
    wrong: ['밥 하나 공기 주세요', '밥 한 병 주세요', '밥 일 공기 주세요'],
    explanation: 'Rice comes in a small bowl, 공기. 하나 shortens before a counting word.',
    typed: { also: ['밥을 한 공기 주세요', '밥 한 공기를 주세요'] },
  }),
  d({
    id: 'ch9-d006', conceptId: 'grammar.juseyo-request',
    base: '우유 · 4 · 잔', ending: '주세요', answer: '우유 네 잔 주세요',
    meaning: 'Four glasses of milk, please.',
    wrong: ['우유 넷 잔 주세요', '우유 사 잔 주세요', '우유 내 잔 주세요'],
    explanation: '넷 drops its ㅅ before a counting word. Watch the spelling: 네, not 내.',
    typed: { also: ['우유를 네 잔 주세요', '우유 네 잔을 주세요'] },
  }),
  d({
    id: 'ch9-d007', conceptId: 'grammar.juseyo-request',
    base: '사과 · 5 · 개', ending: '주세요', answer: '사과 다섯 개 주세요',
    meaning: 'Five apples, please.',
    wrong: ['사과 오 개 주세요', '사과 다섯 명 주세요', '다섯 개 사과 주세요'],
    explanation: '다섯 never changes. Use the native number with 개, and put the thing first.',
    typed: { also: ['사과를 다섯 개 주세요', '사과 다섯 개를 주세요'] },
  }),
  d({
    id: 'ch9-d008', conceptId: 'grammar.juseyo-request',
    base: '탕수육 · 1 · 접시', ending: '주세요', answer: '탕수육 한 접시 주세요',
    meaning: 'One plate of sweet and sour pork, please.',
    wrong: ['탕수육 하나 접시 주세요', '탕수육 한 권 주세요', '탕수육 일 접시 주세요'],
    explanation: 'A plate is 접시, and 하나 shortens before it. 권 is for books.',
    typed: { also: ['탕수육을 한 접시 주세요', '탕수육 한 접시를 주세요'] },
  }),
  d({
    id: 'ch9-d009', conceptId: 'grammar.juseyo-request',
    base: '물 · 2 · 병', ending: '주세요', answer: '물 두 병 주세요',
    meaning: 'Two bottles of water, please.',
    wrong: ['물 둘 병 주세요', '물 두 마리 주세요', '물 이 병 주세요'],
    explanation: 'Bottles take 병. 마리 is for animals.',
    typed: { also: ['물을 두 병 주세요', '물 두 병을 주세요'] },
  }),
  d({
    id: 'ch9-d010', conceptId: 'grammar.juseyo-request',
    base: '치킨 · 1 · 마리', ending: '주세요', answer: '치킨 한 마리 주세요',
    meaning: 'One whole chicken, please.',
    wrong: ['치킨 하나 마리 주세요', '치킨 한 명 주세요', '치킨 일 마리 주세요'],
    explanation: 'A whole chicken is counted like an animal, with 마리.',
    typed: { also: ['치킨을 한 마리 주세요', '치킨 한 마리를 주세요'] },
  }),
  d({
    id: 'ch9-d011', conceptId: 'grammar.juseyo-request',
    base: '책 · 3 · 권', ending: '주세요', answer: '책 세 권 주세요',
    meaning: 'Three books, please.',
    wrong: ['책 셋 권 주세요', '책 삼 권 주세요', '책 세 잔 주세요'],
    explanation: 'Books take 권, and 셋 shortens before it.',
    typed: { also: ['책을 세 권 주세요', '책 세 권을 주세요'] },
  }),
  d({
    id: 'ch9-d012', conceptId: 'grammar.juseyo-request',
    base: '라면 · 3 · 개', ending: '주세요', answer: '라면 세 개 주세요',
    meaning: 'Three packs of ramen, please.',
    wrong: ['라면 셋 개 주세요', '라면 삼 개 주세요', '라면 세 게 주세요'],
    explanation: 'Packs from a shop are things, so 개. Use the shortened native number.',
    typed: { also: ['라면을 세 개 주세요', '라면 세 개를 주세요'] },
  }),
]
