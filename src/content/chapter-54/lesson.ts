import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter54Lesson: Lesson = {
  chapterId: 'ch54',
  objectives: [
    { ko: '작업장의 안전 수칙을 말해요.', en: 'Talk about safety rules in the workplace.' },
    { ko: '해야 할 일을 정중하게 지시하고 약속해요.', en: 'Give clear instructions and promise to follow them.' },
    { ko: '어떤 일을 하는 목적을 말해요.', en: 'Say what you do something for.' },
  ],
  vocabulary: [
    {
      titleKo: '작업장의 위험', titleEn: 'Dangers in the workplace',
      conceptId: 'vocabulary.safety-health-rules', textbookRef: { volume: 2, page: 247 },
      items: [
        { ko: '화학물질', en: 'chemical substances' },
        { ko: '석면', en: 'asbestos' },
        { ko: '소음', en: 'noise' },
        { ko: '밀폐공간', en: 'confined spaces' },
      ],
    },
    {
      titleKo: '안전 및 보건 수칙', titleEn: 'Safety and health rules',
      conceptId: 'vocabulary.safety-health-rules', textbookRef: { volume: 2, page: 247 },
      items: [
        { ko: '흡연이나 음식물 섭취를 하지 않다', en: 'to not smoke or eat' },
        { ko: '환기 장치를 켜다', en: 'to turn on the ventilation system' },
        { ko: '개인 보호구를 착용하다', en: 'to wear personal protective equipment' },
        { ko: '출입 금지 장소에 들어가지 않다', en: 'to not enter restricted areas' },
        { ko: '작업 후에 샤워하다', en: 'to shower after work' },
        { ko: '귀마개를 착용하다', en: 'to wear earplugs' },
        { ko: '산소 부족 시 작업을 중단하고 대피하다', en: 'to stop work and evacuate in the case of insufficient oxygen' },
        { ko: '수칙을 지키다', en: 'to follow the rules' },
        { ko: '수칙을 어기다', en: 'to break the rules' },
      ],
    },
    {
      titleKo: '위험한 일과 장소', titleEn: 'Risky jobs and places',
      conceptId: 'vocabulary.accident-prevention', textbookRef: { volume: 2, page: 250 },
      items: [
        { ko: '정비, 수리, 교체 작업', en: 'maintenance, repairs, and replacements' },
        { ko: '끼일 수 있는 곳', en: 'places where hands or feet could be trapped' },
        { ko: '떨어질 수 있는 곳', en: 'places one could fall' },
        { ko: '안전모', en: 'safety helmet' },
        { ko: '안전대', en: 'safety harness' },
        { ko: '안전화', en: 'safety shoes' },
      ],
    },
    {
      titleKo: '사고 예방', titleEn: 'Preventing accidents',
      conceptId: 'vocabulary.accident-prevention', textbookRef: { volume: 2, page: 250 },
      items: [
        { ko: '안전보건교육 실시', en: 'implementation of safety and health prevention education' },
        { ko: '점검 수리 중 전원 차단', en: 'power cut-off during inspection or repair' },
        { ko: '스위치 잠금장치 설치', en: 'installation of switch locking device' },
        { ko: '방호덮개 설치', en: 'installation of protective covers' },
        { ko: '방호장치 해체 금지', en: 'dismantling of safety devices prohibited' },
        { ko: '동작 중인 기계에 접촉 금지', en: 'approaching running machinery prohibited' },
        { ko: '작업 발판, 안전 난간 설치', en: 'installation of work platforms, safety rails' },
        { ko: '사고를 막다', en: 'to prevent accidents' },
        { ko: '사고를 줄이다', en: 'to reduce accidents' },
        { ko: '조작하다', en: 'to operate' },
        { ko: '반드시', en: 'absolutely' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.dorok-hada',
      pattern: '-도록 하다',
      meaningEn: 'make sure to …, see to it that …',
      explanationEn: '-도록 하세요 is a clear, careful instruction, often from a manager or teacher. -도록 하겠습니다 is a polite promise to do something.',
      rules: [
        { when: 'Any verb stem', form: '-도록 하다', example: '확인하다 → 확인하도록 하세요' },
        { when: 'Not to do something', form: '-지 않도록 하다', example: '잊다 → 잊지 않도록 하세요' },
      ],
      examples: [
        { ko: '내일은 일찍 오도록 하세요.', en: 'Make sure to come early tomorrow.', highlight: '오도록 하세요' },
        { ko: '앞으로 조심하도록 하겠습니다.', en: 'I will be careful from now on.', highlight: '조심하도록 하겠습니다' },
      ],
      notes: [
        'Use -도록 하세요 only with people you may instruct. To a boss or customer, ask with -아/어 주시겠어요?',
        '-도록 하겠습니다 is a good answer to an instruction at work.',
        '-도록 합시다 is “let’s make sure to …”.',
        'Don’t mix it with -도록 (Chapter 44), which gives a purpose in the middle of a sentence.',
      ],
      textbookRef: { volume: 2, page: 248 },
    },
    {
      conceptId: 'grammar.gi-wihae',
      pattern: '-기 위해',
      meaningEn: 'in order to …, for …',
      explanationEn: 'Use -기 위해 to give the purpose of an action. It is more formal than -(으)려고 and is common in rules, news, and speeches.',
      rules: [
        { when: 'Any verb stem', form: '-기 위해(서)', example: '배우다 → 배우기 위해' },
        { when: 'Noun', form: '을/를 위해(서)', example: '건강 → 건강을 위해' },
      ],
      examples: [
        { ko: '건강해지기 위해 매일 운동해요.', en: 'I exercise every day to get healthy.', highlight: '건강해지기 위해' },
        { ko: '가족을 위해 요리했어요.', en: 'I cooked for my family.', highlight: '가족을 위해' },
      ],
      notes: [
        '서 can be added with no change in meaning: 배우기 위해서.',
        'Unlike -(으)려고, it can be used before an order or a suggestion: 사고를 막기 위해 수칙을 지키세요.',
        'Before a noun, use 위한: 학생을 위한 책. (“a book for students”)',
      ],
      textbookRef: { volume: 2, page: 251 },
    },
  ],
  culture: {
    conceptId: 'culture.evacuation-signs',
    titleKo: '대피로 표지',
    titleEn: 'Evacuation Route Signs',
    paragraphs: [
      'Signs that show the way out in an emergency are green in Korea. 비상구 is an emergency exit.',
      'Other green signs show an escape ladder (탈출 사다리), an emergency hammer for breaking a window (비상 망치), and a window that rescuers can use (구조 창문).',
      'Some signs tell you how a door opens: 미세요 (push), 당기세요 (pull), or slide it to the side.',
      'In a fire, don’t use the elevator. Stay low, cover your nose and mouth with a wet cloth, follow the green signs, and call 119. Find the exits before you need them.',
    ],
    textbookRef: { volume: 2, page: 253 },
  },
}
