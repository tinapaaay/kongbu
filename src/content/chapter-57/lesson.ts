import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter57Lesson: Lesson = {
  chapterId: 'ch57',
  objectives: [
    { ko: '일하고 싶은 업종을 말해요.', en: 'Say which industry you want to work in.' },
    { ko: '잘못 알았거나 몰랐던 일을 말해요.', en: 'Say what you wrongly thought or didn’t know.' },
    { ko: '상황이 바뀌어서 생긴 결과를 말해요.', en: 'Talk about how things turned out.' },
  ],
  vocabulary: [
    {
      titleKo: '업종', titleEn: 'Industries',
      conceptId: 'vocabulary.eps-industries', textbookRef: { volume: 2, page: 277 },
      items: [
        { ko: '제조업', en: 'manufacturing' },
        { ko: '건설업', en: 'construction' },
        { ko: '농업', en: 'agriculture' },
        { ko: '축산업', en: 'livestock' },
        { ko: '어업', en: 'fishery' },
        { ko: '조선업', en: 'shipbuilding' },
        { ko: '임업', en: 'forestry' },
        { ko: '광업', en: 'mining' },
        { ko: '서비스업', en: 'service' },
        { ko: '호텔·콘도업', en: 'hotel and condo business' },
        { ko: '음식서비스업', en: 'food service' },
        { ko: '업종', en: 'industry type' },
        { ko: '가산점', en: 'extra point' },
      ],
    },
    {
      titleKo: '시험', titleEn: 'Tests',
      conceptId: 'vocabulary.eps-procedures', textbookRef: { volume: 2, page: 280 },
      items: [
        { ko: '1차 평가', en: '1st round test' },
        { ko: '한국어능력시험(EPS-TOPIK)', en: 'Employment Permit System - Test of Proficiency in Korean (EPS-TOPIK)' },
        { ko: '2차 평가', en: '2nd round test' },
        { ko: '기능 시험', en: 'skills test' },
      ],
    },
    {
      titleKo: '취업 절차', titleEn: 'Steps to employment',
      conceptId: 'vocabulary.eps-procedures', textbookRef: { volume: 2, page: 280 },
      items: [
        { ko: '구직자 명부 작성 및 송부', en: 'request and forwarding of job seekers roster' },
        { ko: '표준근로계약 체결', en: 'signing of a standard labor contract' },
        { ko: '사전 취업 교육', en: 'pre-employment training' },
        { ko: '입국 및 취업 교육', en: 'arrival and employment training' },
        { ko: '사업장 배치', en: 'job placement' },
        { ko: '비자', en: 'visa' },
        { ko: '신입 사원', en: 'new employee' },
        { ko: '공지', en: 'notice' },
        { ko: '훨씬', en: 'much (more)' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neun-jul-alatda',
      pattern: '-는/(으)ㄴ 줄 알았다, 몰랐다',
      meaningEn: 'thought that …, didn’t know that …',
      explanationEn: '-는/(으)ㄴ 줄 알았어요 means “I thought so, but it wasn’t true”. -는/(으)ㄴ 줄 몰랐어요 means “I didn’t know it, but it was true”.',
      rules: [
        { when: 'Verb, now or in general', form: '-는 줄', example: '살다 → 사는 줄' },
        { when: 'Verb, finished', form: '-(으)ㄴ 줄', example: '먹다 → 먹은 줄, 가다 → 간 줄' },
        { when: 'Adjective', form: '-(으)ㄴ 줄', example: '좋다 → 좋은 줄, 비싸다 → 비싼 줄' },
        { when: 'Noun', form: '인 줄', example: '학생 → 학생인 줄' },
      ],
      examples: [
        { ko: '오늘이 금요일인 줄 알았어요.', en: 'I thought that today was Friday.', highlight: '금요일인 줄 알았어요' },
        { ko: '두 사람이 아는 줄 몰랐어요.', en: 'I didn’t know that you two knew each other.', highlight: '아는 줄 몰랐어요' },
      ],
      notes: [
        '있다 and 없다 take 는: 맛있는 줄 몰랐어요.',
        'For a guess about the future, use -(으)ㄹ 줄: 비가 올 줄 몰랐어요. (“I didn’t expect it to rain.”)',
        'Don’t mix it up with -(으)ㄹ 줄 알다/모르다 (Chapter 28), “know how to”: 운전할 줄 알아요.',
      ],
      textbookRef: { volume: 2, page: 278 },
    },
    {
      conceptId: 'grammar.ge-doeda',
      pattern: '-게 되다',
      meaningEn: 'end up …, come to …',
      explanationEn: 'Use -게 되다 when things turned out a certain way because of the situation, not only because you decided it. It also sounds modest when you share news.',
      rules: [
        { when: 'Any verb stem', form: '-게 되다', example: '살다 → 살게 되다 → 살게 됐어요' },
      ],
      examples: [
        { ko: '회사 때문에 부산으로 이사하게 됐어요.', en: 'I’m moving to Busan because of my job.', highlight: '이사하게 됐어요' },
        { ko: '한국 음식을 좋아하게 됐어요.', en: 'I’ve come to like Korean food.', highlight: '좋아하게 됐어요' },
      ],
      notes: [
        '되었어요 and 됐어요 are the same. Write 됐, not 됬.',
        'Compare -기로 했어요 (I decided, Chapter 47) and -게 됐어요 (it turned out that way).',
        'Adjectives usually take -아지다/어지다 (Chapter 48) instead: 추워졌어요.',
      ],
      textbookRef: { volume: 2, page: 281 },
    },
  ],
  culture: {
    conceptId: 'culture.employment-permit-system',
    titleKo: '고용허가제',
    titleEn: 'The Employment Permit System (EPS)',
    paragraphs: [
      'The EPS (고용허가제) began in 2004. It lets Korean companies that can’t find enough workers hire people from partner countries legally.',
      'The steps are the Korean test, a skills test and interview, a job contract, training before leaving, and training after arriving in Korea.',
      'The textbook says that workers can first work for three years, and longer if the employer hires them again. It also says that workers under the EPS have the same basic labor rights as Korean workers and must join several kinds of insurance.',
      'Rules about time limits and changing workplaces can change. Always check with your local EPS center, or call 1350, the labor ministry’s helpline (Korean, English, Chinese). For more languages, call the Foreign Workers Counseling Center, 1577-0071. Never pay a private person who promises you a job.',
    ],
    textbookRef: { volume: 2, page: 283 },
  },
}
