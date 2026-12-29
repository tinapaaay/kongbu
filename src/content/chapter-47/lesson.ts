import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter47Lesson: Lesson = {
  chapterId: 'ch47',
  objectives: [
    { ko: '어업에 쓰는 도구와 일을 말해요.', en: 'Name fishing tools and jobs.' },
    { ko: '같은 시간에 일어나는 두 가지 일을 말해요.', en: 'Talk about two things that happen in the same period of time.' },
    { ko: '결정하거나 약속한 일을 말해요.', en: 'Say what you decided or agreed to do.' },
  ],
  vocabulary: [
    {
      titleKo: '어업 도구', titleEn: 'Fishery tools',
      conceptId: 'vocabulary.fishery-tools', textbookRef: { volume: 2, page: 177 },
      items: [
        { ko: '그물', en: 'fishing net' },
        { ko: '통발', en: 'fish trap' },
        { ko: '양망기', en: 'net hauler' },
        { ko: '밧줄', en: 'rope' },
        { ko: '차광막', en: 'shade cloth' },
        { ko: '닻', en: 'anchor' },
        { ko: '부표', en: 'buoy' },
        { ko: '바늘대', en: 'netting needle' },
        { ko: '뜰채', en: 'hand net' },
        { ko: '바구니', en: 'basket' },
        { ko: '낚시 바늘', en: 'fishing hook' },
        { ko: '고압 분사기', en: 'pressure washer' },
        { ko: '갑판', en: 'deck' },
      ],
    },
    {
      titleKo: '어업 활동', titleEn: 'Fishery activities',
      conceptId: 'vocabulary.fishery-tools', textbookRef: { volume: 2, page: 177 },
      items: [
        { ko: '끌어 올리다', en: 'to pull up' },
        { ko: '세척하다', en: 'to clean' },
        { ko: '건조하다/말리다', en: 'to dry' },
        { ko: '(그물을) 수선하다', en: 'to mend (a net)' },
        { ko: '흔들리다', en: 'to be shaken' },
        { ko: '찢어지다', en: 'to be torn' },
        { ko: '물고기', en: 'fish' },
      ],
    },
    {
      titleKo: '양식장 장비', titleEn: 'Equipment at a fish farm',
      conceptId: 'vocabulary.aquaculture', textbookRef: { volume: 2, page: 180 },
      items: [
        { ko: '양식장', en: 'aquaculture farm' },
        { ko: '수조', en: 'tank' },
        { ko: '펌프', en: 'pump' },
        { ko: '물고기/어류', en: 'fish' },
        { ko: '산소 공급기', en: 'oxygen supply system' },
        { ko: '온도계', en: 'thermometer' },
        { ko: '산소 농도', en: 'oxygen concentration' },
      ],
    },
    {
      titleKo: '양식장 일', titleEn: 'Work at a fish farm',
      conceptId: 'vocabulary.aquaculture', textbookRef: { volume: 2, page: 180 },
      items: [
        { ko: '어류 상태를 확인하다', en: 'to check the condition of the fish' },
        { ko: '사료를 주다', en: 'to feed the fish' },
        { ko: '수질을 측정하다', en: 'to check the water quality' },
        { ko: '어류를 선별하다', en: 'to sort fish' },
        { ko: '추가하다', en: 'to add' },
        { ko: '꼬이다', en: 'to get tangled' },
        { ko: '접히다', en: 'to be folded' },
        { ko: '대비하다', en: 'to prepare' },
        { ko: '유통기한', en: 'expiration date' },
        { ko: '예비용', en: 'spare' },
        { ko: '보고하다', en: 'to report' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-dongane',
      pattern: '-는 동안에',
      meaningEn: 'while …, during …',
      explanationEn: 'Attach -는 동안에 to a verb to talk about the time an action lasts. The other action happens in that time. The two actions can be done by different people.',
      rules: [
        { when: 'Verb stem', form: '-는 동안에', example: '자다 → 자는 동안에' },
        { when: 'Verb stem ending in ㄹ (ㄹ drops)', form: '-는 동안에', example: '만들다 → 만드는 동안에' },
        { when: 'Noun', form: '동안에', example: '방학 → 방학 동안에' },
      ],
      examples: [
        { ko: '아기가 자는 동안에 빨래를 했어요.', en: 'I did the laundry while the baby was sleeping.', highlight: '자는 동안에' },
        { ko: '방학 동안에 아르바이트를 했어요.', en: 'I worked part-time during the school break.', highlight: '방학 동안에' },
      ],
      notes: [
        '에 can be left out: 자는 동안, 방학 동안.',
        '-(으)면서 (Chapter 38) needs the same person for both actions. -는 동안에 doesn’t: 제가 요리하는 동안 동생은 청소했어요.',
        'It also works for the past: the verb before 동안에 stays -는, and the last verb is past.',
        'With 일주일, 한 시간, and other lengths of time, 동안 means “for”: 한 시간 동안 걸었어요.',
      ],
      textbookRef: { volume: 2, page: 178 },
    },
    {
      conceptId: 'grammar.giro-hada',
      pattern: '-기로 하다',
      meaningEn: 'decide to …, agree to …',
      explanationEn: 'Use -기로 했어요 for a decision you made or a promise you made with someone. It is usually in the past, because the decision is already made, even if the action is in the future.',
      rules: [
        { when: 'Any verb stem', form: '-기로 하다', example: '만나다 → 만나기로 했어요' },
        { when: 'Decided not to', form: '-지 않기로 하다', example: '가다 → 가지 않기로 했어요' },
      ],
      examples: [
        { ko: '토요일에 친구를 만나기로 했어요.', en: 'I’ve arranged to meet a friend on Saturday.', highlight: '만나기로 했어요' },
        { ko: '올해부터 담배를 끊기로 했어요.', en: 'I’ve decided to quit smoking, starting this year.', highlight: '끊기로 했어요' },
      ],
      notes: [
        'The stem never changes, because 기 starts with a consonant: 듣다 → 듣기로, 만들다 → 만들기로.',
        'To suggest a promise, use -기로 해요 or -기로 합시다: 내일 다시 이야기하기로 해요.',
        'Compare: 갈까 해요 (not sure yet, Chapter 45), 가려고 해요 (I plan to), and 가기로 했어요 (it’s decided).',
      ],
      textbookRef: { volume: 2, page: 181 },
    },
  ],
  culture: {
    conceptId: 'culture.aquaculture-industry',
    titleKo: '한국의 양식업',
    titleEn: 'Korea’s Aquaculture Industry',
    paragraphs: [
      'Korea has sea on three sides, so it is a good place for aquaculture (양식업): raising fish, shellfish, and seaweed in the sea or in tanks.',
      'Oysters, shrimp, clams, and seaweed are common products. The textbook says that aquaculture in Korea now produces more than ordinary fishing does.',
      'Many farms use sensors that check the water and tell workers when something changes. Farms are also looking for ways to protect the sea around them.',
      'If you work on or near the water, always wear a life jacket (구명조끼) and don’t work alone.',
    ],
    textbookRef: { volume: 2, page: 183 },
  },
}
