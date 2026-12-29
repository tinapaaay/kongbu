import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter60Lesson: Lesson = {
  chapterId: 'ch60',
  objectives: [
    { ko: '보험과 보험금에 대해서 묻고 대답해요.', en: 'Ask and answer questions about insurance and benefits.' },
    { ko: '갑자기 생긴 일 때문에 못 한 것을 말해요.', en: 'Say what went wrong because of something unexpected.' },
    { ko: '하고 싶은 일을 하는 방법을 알려 줘요.', en: 'Tell someone what to do to get what they want.' },
  ],
  vocabulary: [
    {
      titleKo: '보험 가입과 청구', titleEn: 'Joining and claiming',
      conceptId: 'vocabulary.insurance-benefits', textbookRef: { volume: 2, page: 307 },
      items: [
        { ko: '보험에 가입하다', en: 'to sign up for insurance' },
        { ko: '보험료를 내다/납입하다', en: 'to pay insurance premiums' },
        { ko: '보험금을 청구하다', en: 'to claim insurance benefits' },
        { ko: '지급 심사를 받다', en: 'to go through review' },
        { ko: '보험금을 받다/타다', en: 'to receive/collect insurance benefits' },
        { ko: '휴업 급여', en: 'temporary layoff benefits' },
        { ko: '장해 보상금', en: 'disability compensation' },
        { ko: '입증', en: 'proof' },
        { ko: '혜택', en: 'benefit' },
      ],
    },
    {
      titleKo: '4대 사회보험', titleEn: 'Four Major Social Insurances',
      conceptId: 'vocabulary.insurance-benefits', textbookRef: { volume: 2, page: 307 },
      items: [
        { ko: '4대 사회보험', en: 'Four Major Social Insurances' },
        { ko: '국민연금', en: 'National Pension' },
        { ko: '건강보험', en: 'Health Insurance' },
        { ko: '고용보험', en: 'Employment Insurance' },
        { ko: '산재보험', en: 'Industrial Accident Compensation Insurance' },
      ],
    },
    {
      titleKo: '병원과 사람', titleEn: 'Hospital and people',
      conceptId: 'vocabulary.insurance-benefits', textbookRef: { volume: 2, page: 307 },
      items: [
        { ko: '의료비', en: 'medical expenses' },
        { ko: '병원비', en: 'medical bills' },
        { ko: '입원하다', en: 'to be hospitalized' },
        { ko: '체하다', en: 'to feel indigestion' },
        { ko: '누구나', en: 'anyone' },
        { ko: '사업주', en: 'employer' },
      ],
    },
    {
      titleKo: '외국인 근로자 전용 보험', titleEn: 'Insurance exclusive to foreign workers',
      conceptId: 'vocabulary.worker-insurance', textbookRef: { volume: 2, page: 310 },
      items: [
        { ko: '출국만기보험', en: 'Departure Guarantee Insurance' },
        { ko: '귀국비용보험', en: 'Return Cost Insurance' },
        { ko: '임금체불보증보험', en: 'Pay Guarantee Insurance' },
        { ko: '상해보험', en: 'Personal Injury Insurance' },
      ],
    },
    {
      titleKo: '보험금을 받는 일', titleEn: 'When insurance pays',
      conceptId: 'vocabulary.worker-insurance', textbookRef: { volume: 2, page: 310 },
      items: [
        { ko: '질병', en: 'illness' },
        { ko: '상해', en: 'injury' },
        { ko: '장애', en: 'disability' },
        { ko: '사망', en: 'death' },
        { ko: '재해', en: 'disaster' },
        { ko: '체불 임금', en: 'unpaid wages' },
        { ko: '퇴직금', en: 'severance pay' },
        { ko: '벌금', en: 'fine' },
      ],
    },
    {
      titleKo: '서류와 돈', titleEn: 'Documents and money',
      conceptId: 'vocabulary.worker-insurance', textbookRef: { volume: 2, page: 310 },
      items: [
        { ko: '일시금', en: 'lump sum' },
        { ko: '진단서', en: 'medical certificate' },
        { ko: '보험 약정', en: 'insurance contract' },
        { ko: '체결하다', en: 'to conclude' },
        { ko: '사고 입증 서류', en: 'accident proof document' },
        { ko: '출국예정사실 확인서', en: 'certificate of expected departure' },
        { ko: '부담없다', en: 'to be burden-free' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-barame',
      pattern: '-는 바람에',
      meaningEn: 'because … (unexpectedly)',
      explanationEn: 'Use -는 바람에 when something sudden or unwanted caused a bad result.',
      rules: [
        { when: 'Any verb stem (ㄹ drops)', form: '-는 바람에', example: '놓치다 → 놓치는 바람에, 졸다 → 조는 바람에' },
      ],
      examples: [
        { ko: '버스를 놓치는 바람에 지각했어요.', en: 'I was late because I missed the bus.', highlight: '놓치는 바람에' },
        { ko: '휴대폰이 꺼지는 바람에 연락을 못 했어요.', en: 'My phone died, so I couldn’t contact you.', highlight: '꺼지는 바람에' },
      ],
      notes: [
        'It is always -는, even for the past: 놓치는 바람에 지각했어요, not 놓친 바람에.',
        'The result has already happened, so the end is usually past. Don’t use it with -(으)세요 or -(으)ㄹ까요?',
        'It is only for verbs. For adjectives use -아서/어서.',
        'Compare -느라고 (Chapter 49), which is for something you chose to do: 게임을 하느라고 못 잤어요.',
      ],
      textbookRef: { volume: 2, page: 308 },
    },
    {
      conceptId: 'grammar.euryeomyeon',
      pattern: '-(으)려면',
      meaningEn: 'if you want to …, to …',
      explanationEn: 'Use -(으)려면 to tell someone what they need to do to reach a goal.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-으려면', example: '찾다 → 찾으려면' },
        { when: 'Stem ending in a vowel or ㄹ', form: '-려면', example: '사다 → 사려면, 만들다 → 만들려면' },
      ],
      examples: [
        { ko: '기차를 타려면 지금 출발해야 돼요.', en: 'If you want to catch the train, you have to leave now.', highlight: '타려면' },
        { ko: '좋은 자리에 앉으려면 일찍 오세요.', en: 'Come early if you want a good seat.', highlight: '앉으려면' },
      ],
      notes: [
        'The second part says what is needed: -아야/어야 돼요, -(으)면 돼요, or -(으)세요.',
        'It joins -(으)려고 하다 (“intend to”) and -(으)면 (“if”).',
        'It can’t end in the past: not 타려면 일찍 출발했어요, but 타려고 일찍 출발했어요.',
      ],
      textbookRef: { volume: 2, page: 311 },
    },
  ],
  culture: {
    conceptId: 'culture.insurance-for-workers',
    titleKo: '외국인 근로자 관련 보험',
    titleEn: 'Insurance Related to Foreign Workers',
    paragraphs: [
      'Workers in Korea have four main kinds of social insurance: National Pension (국민연금), health (건강보험), employment (고용보험), and industrial accident (산재보험).',
      'The textbook lists four more kinds just for workers under the EPS. The employer joins Departure Guarantee Insurance (severance pay) and Pay Guarantee Insurance (unpaid wages). The worker joins Return Cost Insurance (the trip home) and Personal Injury Insurance (accidents outside work).',
      'If you are hurt at work, tell your supervisor and a doctor how it happened, and keep all the papers. Industrial accident insurance is paid by the employer, not by you.',
      'Rules and amounts can change. Ask your EPS center or call 1350 before you make a claim or leave Korea.',
    ],
    textbookRef: { volume: 2, page: 313 },
  },
}
