import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter25Lesson: Lesson = {
  chapterId: 'ch25',
  objectives: [
    { ko: '교육 프로그램에 대해 묻고 대답해요.', en: 'Ask and answer questions about educational programs.' },
    { ko: '어디에 무엇을 하러 가는지 말해요.', en: 'Say where you are going and what you are going there to do.' },
    { ko: '이유를 말하고 프로그램을 신청해요.', en: 'Give reasons and sign up for a program.' },
  ],
  vocabulary: [
    {
      titleKo: '교육 프로그램', titleEn: 'Programs',
      conceptId: 'vocabulary.education-programs', textbookRef: { volume: 1, page: 291 },
      items: [
        { ko: '한국어 교육', en: 'Korean language education' },
        { ko: '컴퓨터 교육', en: 'computer education' },
        { ko: '법률 교육', en: 'legal education' },
        { ko: '직업 훈련', en: 'job training' },
        { ko: '안전 교육', en: 'safety education' },
        { ko: '문화 체험', en: 'cultural experience' },
      ],
    },
    {
      titleKo: '모집', titleEn: 'Recruitment notice',
      conceptId: 'vocabulary.education-programs', textbookRef: { volume: 1, page: 291 },
      items: [
        { ko: '모집', en: 'recruitment' },
        { ko: '교육 기간', en: 'education period' },
        { ko: '교육 내용', en: 'course content' },
        { ko: '초/중/고급 회화', en: 'beginner/intermediate/advanced conversation' },
        { ko: '토픽(TOPIK) 준비반', en: 'TOPIK preparation class' },
        { ko: '모집 기간', en: 'recruitment period' },
        { ko: '신청 방법', en: 'application method' },
        { ko: '방문 접수', en: 'in-person registration' },
        { ko: '전화 접수', en: 'phone registration' },
        { ko: '문의/상담', en: 'inquiries/consultation' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.education-programs', textbookRef: { volume: 1, page: 291 },
      items: [
        { ko: '외국인근로자지원센터', en: 'Foreign Workers Support Center' },
        { ko: '맞다', en: 'to be right/correct' },
        { ko: '여러', en: 'several' },
        { ko: '다', en: 'all' },
      ],
    },
    {
      titleKo: '프로그램 이용', titleEn: 'Using the center',
      conceptId: 'vocabulary.program-participation', textbookRef: { volume: 1, page: 294 },
      items: [
        { ko: '수업을 듣다', en: 'to take a class' },
        { ko: '상담을 받다', en: 'to receive counseling' },
        { ko: '통역 서비스를 이용하다', en: 'to use interpretation services' },
        { ko: '행사에 참여하다', en: 'to participate in an event' },
        { ko: '무료 진료를 받다', en: 'to receive free medical treatment' },
        { ko: '자원 봉사를 하다', en: 'to volunteer' },
      ],
    },
    {
      titleKo: '대회 안내', titleEn: 'Contest notice',
      conceptId: 'vocabulary.program-participation', textbookRef: { volume: 1, page: 294 },
      items: [
        { ko: '참가 대상', en: 'participation eligibility' },
        { ko: '접수 기간', en: 'registration period' },
        { ko: '접수 방법', en: 'registration method' },
        { ko: '시상 내용', en: 'prize details' },
        { ko: '대상', en: 'Grand Prize' },
        { ko: '1등', en: '1st Place' },
        { ko: '인기상', en: 'Popularity Award' },
        { ko: '참가 분야', en: 'competition categories' },
        { ko: '문의 안내', en: 'inquiries' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.program-participation', textbookRef: { volume: 1, page: 294 },
      items: [
        { ko: '떨리다', en: 'to be nervous' },
        { ko: '걱정하다', en: 'to be worried' },
        { ko: '갖다주다', en: 'to bring (something to someone)' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eureo-purpose',
      pattern: '-(으)러',
      meaningEn: '(go, come) to do something',
      explanationEn: 'Attach -(으)러 to a verb to say what you go or come somewhere to do. The verb after it must be about moving, such as 가다, 오다 or 다니다. It is the usual answer to “What brings you here?” (어떻게 오셨어요?).',
      rules: [
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-으러', example: '찾다 → 찾으러' },
        { when: 'Verb stem ends in a vowel', form: '-러', example: '사다 → 사러' },
        { when: 'Verb stem ends in ㄹ', form: '-러', example: '놀다 → 놀러' },
      ],
      examples: [
        { ko: '빵을 사러 가게에 가요.', en: 'I am going to the store to buy bread.', highlight: '사러' },
        { ko: '주말에 우리 집에 놀러 오세요.', en: 'Come over to my place this weekend.', highlight: '놀러' },
      ],
      notes: [
        'Compare: -(으)려고 goes with any action, but -(으)러 goes only with movement. 옷을 사려고 돈을 모았어요 is right; 옷을 사러 돈을 모았어요 is wrong.',
        'Unlike -(으)려고, -(으)러 can come before a command or suggestion: 밥 먹으러 갈까요?',
        'Do not attach it to 가다 or 오다, and do not put a past form before it. Show the past in the second verb: 사러 갔어요.',
        'In some verbs ㄷ becomes ㄹ before a vowel: 듣다 → 들으러, 들었어요; 걷다 → 걸으러. Others, such as 받다 and 닫다, keep ㄷ: 받으러.',
        'ㅂ can change too: 돕다 → 도우러.',
      ],
      textbookRef: { volume: 1, page: 292 },
    },
    {
      conceptId: 'grammar.gi-ttaemune-reason',
      pattern: '-기 때문에',
      meaningEn: 'Because',
      explanationEn: 'Attach -기 때문에 to a verb or adjective to give the reason for what comes next. The stem never changes, because 기 starts with a consonant. It makes the reason sound clear and a little formal, so it is common in notices and explanations.',
      rules: [
        { when: 'Any verb or adjective stem', form: '-기 때문에', example: '바쁘다 → 바쁘기 때문에' },
        { when: 'Something already happened', form: '-았/었기 때문에', example: '늦다 → 늦었기 때문에' },
        { when: 'Because of a noun', form: 'noun + 때문에', example: '비 → 비 때문에' },
        { when: 'Because it is a noun', form: 'noun + (이)기 때문에', example: '휴일이다 → 휴일이기 때문에' },
      ],
      examples: [
        { ko: '이 식당은 음식이 맛있기 때문에 손님이 많아요.', en: 'This restaurant has many customers because the food is good.', highlight: '맛있기 때문에' },
        { ko: '어제 잠을 못 잤기 때문에 피곤해요.', en: 'I am tired because I couldn’t sleep last night.', highlight: '잤기 때문에' },
        { ko: '소음 때문에 창문을 닫았어요.', en: 'I closed the window because of the noise.', highlight: '소음 때문에' },
      ],
      notes: [
        'Do not end the sentence with a command or suggestion. Use -(으)니까 there: 비가 오니까 우산을 가져가세요.',
        'You can put past tense before -기 때문에, but not before -아서/어서: 늦었기 때문에, 늦어서.',
        'Compare: 학생 때문에 is “because of the student,” and 학생이기 때문에 is “because I am a student.”',
      ],
      textbookRef: { volume: 1, page: 295 },
    },
  ],
  culture: {
    conceptId: 'culture.foreign-worker-counseling',
    titleKo: '외국인력상담센터',
    titleEn: 'Foreign Workers Counseling Center',
    paragraphs: [
      'The Foreign Workers Counseling Center (외국인력상담센터) helps people who came to Korea through the Employment Permit System (고용허가제), and their employers too. You can ask about language problems, a disagreement at work, your stay in Korea, or going back home.',
      'You do not need good Korean to use it. The textbook says counseling is given by phone in 18 languages, including Korean, every day from 9 a.m. to 6 p.m. Call 1577-0071, then press your country’s number and the star key (*). Hours and languages can change, so check the center’s website first.',
      'This is not the same place as a support center (외국인근로자지원센터), the kind of center in this chapter’s word lists, which offers classes and events. Programs differ from center to center, so ask the one near you before you visit.',
    ],
    textbookRef: { volume: 1, page: 297 },
  },
}
