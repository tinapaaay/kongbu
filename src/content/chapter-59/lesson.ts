import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter59Lesson: Lesson = {
  chapterId: 'ch59',
  objectives: [
    { ko: '외국인 등록에 필요한 것을 말해요.', en: 'Say what you need for foreigner registration.' },
    { ko: '어떤 상황이어도 꼭 할 일을 말해요.', en: 'Say what must be done even if something else is true.' },
    { ko: '이유를 짐작해서 말해요.', en: 'Guess the reason for something.' },
  ],
  vocabulary: [
    {
      titleKo: '필요한 서류', titleEn: 'Documents you need',
      conceptId: 'vocabulary.foreigner-registration', textbookRef: { volume: 2, page: 297 },
      items: [
        { ko: '통합신청서(신고서)', en: '(integrated) application form' },
        { ko: '마약 검사 확인서', en: 'drug test confirmation form' },
        { ko: '여권', en: 'passport' },
        { ko: '여권용 사진', en: 'passport-sized photo' },
        { ko: '체류지 입증 서류', en: 'proof of residency' },
        { ko: '임대차 계약서', en: 'lease agreement' },
        { ko: '거주/숙소제공확인서', en: 'confirmation of residency/accommodation' },
        { ko: '사업자등록증 사본', en: 'copy of business license' },
        { ko: '수수료', en: 'processing fees' },
      ],
    },
    {
      titleKo: '등록 절차', titleEn: 'Steps to register',
      conceptId: 'vocabulary.foreigner-registration', textbookRef: { volume: 2, page: 297 },
      items: [
        { ko: '방문 예약을 신청하다', en: 'to make an appointment for a visit' },
        { ko: '서류를 작성하다', en: 'to fill out the form' },
        { ko: '출입국·외국인사무소에 방문하다', en: 'to visit the immigration office' },
        { ko: '서류를 제출하다', en: 'to submit the documents' },
        { ko: '체류허가 신청확인서를 받다', en: 'to receive the certificate of application for permit of stay' },
        { ko: '외국인 등록증을 발급받다', en: 'to be issued the residence card' },
        { ko: '외국인 등록증을 수령하다', en: 'to receive the residence card' },
      ],
    },
    {
      titleKo: '함께 쓰는 말', titleEn: 'Other useful words',
      conceptId: 'vocabulary.foreigner-registration', textbookRef: { volume: 2, page: 297 },
      items: [
        { ko: '반복하다', en: 'to repeat' },
        { ko: '목록', en: 'list' },
        { ko: '비회원', en: 'non-member' },
        { ko: '이내', en: 'within' },
        { ko: '고치다', en: 'to revise' },
        { ko: '정확히', en: 'accurately' },
      ],
    },
    {
      titleKo: '체류 기간', titleEn: 'Period of stay',
      conceptId: 'vocabulary.extending-stay', textbookRef: { volume: 2, page: 300 },
      items: [
        { ko: '체류하다', en: 'to stay/sojourn' },
        { ko: '체류 기간', en: 'period of stay' },
        { ko: '체류 가능 기간', en: 'permitted length of stay' },
        { ko: '체류 기간 만료일', en: 'expiration date of period of stay' },
        { ko: '구직자', en: 'job seeker' },
        { ko: '구직등록필증', en: 'job seeker registration certificate' },
        { ko: '자진 출국 각서', en: 'voluntary departure form' },
        { ko: '사업장 변경 가능 횟수', en: 'number of times permitted to change workplace' },
        { ko: '연장하다', en: 'to extend' },
        { ko: '허가를 받다', en: 'to receive permission' },
      ],
    },
    {
      titleKo: '연락과 이동', titleEn: 'Contact and moving on',
      conceptId: 'vocabulary.extending-stay', textbookRef: { volume: 2, page: 300 },
      items: [
        { ko: '이직하다', en: 'to change jobs' },
        { ko: '소식', en: 'news' },
        { ko: '차다', en: 'to be full' },
        { ko: '연락', en: 'contact' },
        { ko: '만료되다', en: 'to expire' },
        { ko: '여유', en: 'spare time' },
        { ko: '귀국하다', en: 'to return to one’s home country' },
        { ko: '지방고용노동관서', en: 'regional employment and labor office' },
        { ko: '물어보다', en: 'to ask' },
        { ko: '불만', en: 'discontentment' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.deorado',
      pattern: '-더라도',
      meaningEn: 'even if …, even though …',
      explanationEn: 'Use -더라도 when one thing doesn’t change the other: even if the first part is true, the second part is still so.',
      rules: [
        { when: 'Any verb or adjective stem', form: '-더라도', example: '먹다 → 먹더라도, 춥다 → 춥더라도' },
        { when: 'Noun', form: '(이)더라도', example: '주말 → 주말이더라도' },
      ],
      examples: [
        { ko: '비가 오더라도 축구를 할 거예요.', en: 'Even if it rains, we’ll play soccer.', highlight: '오더라도' },
        { ko: '화가 나더라도 소리를 지르지 마세요.', en: 'Even if you’re angry, don’t shout.', highlight: '나더라도' },
      ],
      notes: [
        'The stem never changes: 듣더라도, 덥더라도, 살더라도.',
        'It is close to -아도/어도 (Chapter 37). -더라도 often sounds stronger, and is common for something that hasn’t happened.',
        'The second part is often advice, a rule, or a decision: -(으)세요, -아야/어야 해요, -(으)ㄹ 거예요.',
      ],
      textbookRef: { volume: 2, page: 298 },
    },
    {
      conceptId: 'grammar.neunji-reason',
      pattern: '-는지/(으)ㄴ지',
      meaningEn: 'maybe because …, I guess … so …',
      explanationEn: 'Use -는지/(으)ㄴ지 to guess the reason for something you can see. First comes your guess, then what you see.',
      rules: [
        { when: 'Verb, 있다/없다', form: '-는지', example: '자다 → 자는지, 살다 → 사는지' },
        { when: 'Adjective ending in a consonant', form: '-은지', example: '좋다 → 좋은지' },
        { when: 'Adjective ending in a vowel or ㄹ', form: '-ㄴ지', example: '바쁘다 → 바쁜지, 힘들다 → 힘든지' },
      ],
      examples: [
        { ko: '밖이 추운지 사람들이 두꺼운 옷을 입었어요.', en: 'People are wearing thick clothes; I guess it’s cold outside.', highlight: '추운지' },
        { ko: '아기가 자는지 집이 조용해요.', en: 'The house is quiet. Maybe the baby is asleep.', highlight: '자는지' },
      ],
      notes: [
        'The guess is not certain. If you know the reason, use -아서/어서: 추워서 옷을 입었어요.',
        'For something that already happened, use -았/었는지: 비가 왔는지 길이 젖었어요.',
        'The same form also makes indirect questions: 어디에 있는지 알아요? (“Do you know where it is?”)',
        'It isn’t used with advice or requests: not 추운지 옷을 입으세요, but 추우니까 옷을 입으세요.',
      ],
      textbookRef: { volume: 2, page: 301 },
    },
  ],
  culture: {
    conceptId: 'culture.residence-card',
    titleKo: '외국인 등록(증)',
    titleEn: 'Foreigner Registration (Residence Card)',
    paragraphs: [
      'If you stay in Korea for more than 90 days, you must register within 90 days of arriving. You get a residence card (외국인 등록증).',
      'You need the card as ID in many places: to open a bank account, get a phone, or rent a home.',
      'Book your visit first on the HiKorea website (hikorea.go.kr). Then take your application form, passport, photo, and proof of where you live to the immigration office.',
      'Fees, documents, and deadlines can change. Check HiKorea, or call 1345, the immigration helpline, which has interpreters. If you get a new passport or move, you must report that too.',
    ],
    textbookRef: { volume: 2, page: 303 },
  },
}
