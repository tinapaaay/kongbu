import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. Word lists follow Book 1 pp.251/254. */
export const chapter21Lesson: Lesson = {
  chapterId: 'ch21',
  objectives: [
    { ko: '병원에서 접수하고 진료를 받아요.', en: 'Register and see a doctor at a hospital.' },
    { ko: '아픈 곳과 증상을 말해요.', en: 'Say where it hurts and describe symptoms.' },
    { ko: '조건을 말하고, 하지 말아야 할 일을 알려 줘요.', en: 'State conditions and tell someone what not to do.' },
  ],
  vocabulary: [
    {
      titleKo: '접수 및 진료 관련 어휘', titleEn: 'Hospital registration and consultations',
      conceptId: 'vocabulary.hospital-visit', textbookRef: { volume: 1, page: 251 },
      items: [
        { ko: '접수를 하다', en: 'to register' },
        { ko: '기다리다', en: 'to wait' },
        { ko: '체온을 재다', en: 'to take one’s temperature' },
        { ko: '진료를 하다/받다', en: 'to provide/receive a medical consultation' },
        { ko: '치료를 하다/받다', en: 'to provide/receive treatment' },
        { ko: '엑스레이를 찍다', en: 'to take an x-ray' },
        { ko: '주사를 놓다/맞다', en: 'to give/get an injection' },
        { ko: '수술을 하다/받다', en: 'to perform/undergo surgery' },
        { ko: '처방을 하다/받다', en: 'to prescribe/receive a prescription' },
        { ko: '약', en: 'medicine' },
        { ko: '신분증', en: 'identification card' },
        { ko: '처방전', en: 'prescription' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More words',
      conceptId: 'vocabulary.hospital-visit', textbookRef: { volume: 1, page: 251 },
      items: [
        { ko: '저희', en: 'we/our (humble form of 우리)' },
        { ko: '처음', en: 'first time' },
        { ko: '전화번호', en: 'phone number' },
        { ko: '보호자', en: 'guardian' },
        { ko: '진료실', en: 'consultation room' },
        { ko: '부르다', en: 'to call' },
      ],
    },
    {
      titleKo: '신체 관련 어휘', titleEn: 'Body parts',
      conceptId: 'vocabulary.body-symptoms', textbookRef: { volume: 1, page: 254 },
      items: [
        { ko: '머리', en: 'head' },
        { ko: '얼굴', en: 'face' },
        { ko: '눈', en: 'eye' },
        { ko: '코', en: 'nose' },
        { ko: '입', en: 'mouth' },
        { ko: '이', en: 'tooth' },
        { ko: '귀', en: 'ear' },
        { ko: '몸', en: 'body' },
        { ko: '어깨', en: 'shoulder' },
        { ko: '가슴', en: 'chest' },
        { ko: '배', en: 'stomach' },
        { ko: '허리', en: 'waist' },
        { ko: '팔', en: 'arm' },
        { ko: '손목', en: 'wrist' },
        { ko: '손', en: 'hand' },
        { ko: '손가락', en: 'finger' },
        { ko: '다리', en: 'leg' },
        { ko: '무릎', en: 'knee' },
        { ko: '발목', en: 'ankle' },
        { ko: '발', en: 'foot' },
      ],
    },
    {
      titleKo: '증상 관련 어휘', titleEn: 'Symptoms',
      conceptId: 'vocabulary.body-symptoms', textbookRef: { volume: 1, page: 254 },
      items: [
        { ko: '감기에 걸리다', en: 'to catch a cold' },
        { ko: '머리가 아프다', en: 'to have a headache' },
        { ko: '배가 아프다', en: 'to have a stomachache' },
        { ko: '다리를 다치다', en: 'to injure one’s leg' },
        { ko: '눈병이 나다', en: 'to get an eye infection' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More words',
      conceptId: 'vocabulary.body-symptoms', textbookRef: { volume: 1, page: 254 },
      items: [
        { ko: '환자', en: 'patient' },
        { ko: '운전하다', en: 'to drive' },
        { ko: '차다', en: 'to be cold' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eu-myeon-condition',
      pattern: '-(으)면',
      meaningEn: 'if… / when…',
      explanationEn: 'Attach -(으)면 to a verb or adjective stem to set a condition. The second part says what happens, or what to do, once that condition is true.',
      rules: [
        { when: 'Stem ends in a vowel', form: '-면', example: '끝나다 → 끝나면' },
        { when: 'Stem ends in ㄹ', form: '-면 (keep the ㄹ, no 으)', example: '만들다 → 만들면' },
        { when: 'Stem ends in another consonant', form: '-으면', example: '읽다 → 읽으면' },
      ],
      examples: [
        { ko: '버스를 놓치면 택시를 탈 거예요.', en: 'If I miss the bus, I’ll take a taxi.', highlight: '놓치면' },
        { ko: '단어를 모르면 저한테 물어보세요.', en: 'If you don’t know a word, please ask me.', highlight: '모르면' },
      ],
      notes: [
        'Some stems change before 으: 춥다 → 추우면 (ㅂ becomes 우), 듣다 → 들으면 (ㄷ becomes ㄹ).',
        '-(으)면 sets a condition. -(으)ㄹ 때 from Chapter 17 names the time when something happens.',
      ],
      textbookRef: { volume: 1, page: 252 },
    },
    {
      conceptId: 'grammar.ji-maseyo-prohibition',
      pattern: '-지 마세요',
      meaningEn: 'Please don’t…',
      explanationEn: 'Attach -지 마세요 to a verb stem to ask someone politely not to do something, or to forbid it. It is the negative partner of -(으)세요: 가세요 “please go,” 가지 마세요 “please don’t go.”',
      rules: [
        { when: 'Any verb stem', form: '-지 마세요', example: '잊다 → 잊지 마세요' },
        { when: '하다 verb', form: '-하지 마세요', example: '전화하다 → 전화하지 마세요' },
      ],
      examples: [
        { ko: '약속을 잊지 마세요.', en: 'Please don’t forget our appointment.', highlight: '잊지 마세요' },
        { ko: '수업 시간에는 전화하지 마세요.', en: 'Please don’t make phone calls during class.', highlight: '전화하지 마세요' },
      ],
      notes: [
        'The stem never changes before 지, even in verbs that change elsewhere: 듣다 → 듣지 마세요, 열다 → 열지 마세요.',
        'It often follows -(으)면 to give advice: the condition first, then what to avoid.',
      ],
      textbookRef: { volume: 1, page: 255 },
    },
  ],
  culture: {
    conceptId: 'culture.medical-system',
    titleKo: '한국의 의료 체계',
    titleEn: 'The Korean medical system',
    paragraphs: [
      'The textbook describes three levels of care. People usually start at a small neighborhood clinic (의원) or a public health center (보건소). Larger hospitals come next, and the biggest general hospitals ask for a referral from a smaller one. Costs tend to rise with each level, and bigger hospitals usually need a reservation.',
      'Clinics are divided by specialty, so you choose one that fits the problem: 내과 (internal medicine), 정형외과 (orthopedics), 치과 (dentistry), 안과 (ophthalmology), 소아청소년과 (pediatrics), 이비인후과 (ear, nose and throat) or 피부과 (dermatology).',
      'According to the textbook, since 20 May 2024 you need to bring a health insurance card or an identification card, such as a residence card, for health insurance to apply. Rules can change, so check with the clinic before you go.',
    ],
    textbookRef: { volume: 1, page: 257 },
  },
}
