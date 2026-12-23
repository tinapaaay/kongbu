import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter24Lesson: Lesson = {
  chapterId: 'ch24',
  objectives: [
    { ko: '은행에 온 이유를 말해요.', en: 'Say why you came to the bank.' },
    { ko: '은행과 ATM에서 필요한 말을 사용해요.', en: 'Use the words you need at a bank counter or an ATM.' },
    { ko: '무엇을 하면 되는지 간단하게 알려 줘요.', en: 'Tell someone simply what they need to do.' },
  ],
  vocabulary: [
    {
      titleKo: '은행 창구', titleEn: 'At the bank counter',
      conceptId: 'vocabulary.bank-accounts', textbookRef: { volume: 1, page: 281 },
      items: [
        { ko: '은행', en: 'bank' },
        { ko: '번호표를 뽑다', en: 'to take a ticket number' },
        { ko: '창구', en: 'counter' },
        { ko: '신청서', en: 'application form' },
        { ko: '작성하다', en: 'to fill out' },
        { ko: '체크 카드', en: 'debit card' },
      ],
    },
    {
      titleKo: '통장', titleEn: 'Bankbook',
      conceptId: 'vocabulary.bank-accounts', textbookRef: { volume: 1, page: 281 },
      items: [
        { ko: '통장', en: 'bankbook' },
        { ko: '예금주', en: 'account holder' },
        { ko: '계좌 번호', en: 'account number' },
        { ko: '도장', en: 'seal' },
        { ko: '서명', en: 'signature' },
        { ko: '거래 날짜', en: 'transaction date' },
        { ko: '찾으신 금액', en: 'amount withdrawn' },
        { ko: '맡기신 금액', en: 'amount deposited' },
        { ko: '남은 금액', en: 'remaining amount' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.bank-accounts', textbookRef: { volume: 1, page: 281 },
      items: [
        { ko: '거주지', en: 'residence' },
        { ko: '증명', en: 'proof' },
        { ko: '모바일 뱅킹', en: 'mobile banking' },
        { ko: '서류', en: 'document' },
        { ko: '신청하다', en: 'to apply' },
        { ko: '준비하다', en: 'to prepare' },
        { ko: '이용하다', en: 'to use' },
      ],
    },
    {
      titleKo: '현금 인출기(ATM)', titleEn: 'ATM',
      conceptId: 'vocabulary.banking-tasks', textbookRef: { volume: 1, page: 284 },
      items: [
        { ko: '현금 인출기(ATM)', en: 'ATM' },
        { ko: '입금', en: 'deposit' },
        { ko: '출금', en: 'money-withdrawal' },
        { ko: '계좌 이체', en: 'bank transfer' },
        { ko: '잔액 조회', en: 'balance inquiry' },
        { ko: '송금', en: 'money transfer' },
        { ko: '통장 정리', en: 'bankbook update' },
        { ko: '버튼을 누르다', en: 'to press the button' },
      ],
    },
    {
      titleKo: '환전', titleEn: 'Exchanging currency',
      conceptId: 'vocabulary.banking-tasks', textbookRef: { volume: 1, page: 284 },
      items: [
        { ko: '환전하다', en: 'to exchange currency' },
        { ko: '환율이 오르다', en: 'to have a rise in the exchange rate' },
        { ko: '환율이 내리다', en: 'to have a fall in the exchange rate' },
      ],
    },
    {
      titleKo: '함께 익힐 말', titleEn: 'More useful words',
      conceptId: 'vocabulary.banking-tasks', textbookRef: { volume: 1, page: 284 },
      items: [
        { ko: '거래 내역', en: 'transaction history' },
        { ko: '외국인 등록증', en: 'residence card' },
        { ko: '달러', en: 'dollar' },
        { ko: '예금하다', en: 'to deposit' },
        { ko: '돈을 찾다', en: 'to take out money' },
        { ko: '돈을 보내다', en: 'to send money' },
        { ko: '돈을 넣다', en: 'to put in money' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.euryeogo-purpose',
      pattern: '-(으)려고',
      meaningEn: 'In order to; planning to',
      explanationEn: 'Attach -(으)려고 to a verb to give your purpose, then say what you do for it. The purpose comes first and the action second. It is a natural way to say why you came somewhere or why you did something.',
      rules: [
        { when: 'Verb stem ends in a consonant other than ㄹ', form: '-으려고', example: '받다 → 받으려고' },
        { when: 'Verb stem ends in a vowel', form: '-려고', example: '사다 → 사려고' },
        { when: 'Verb stem ends in ㄹ', form: '-려고', example: '살다 → 살려고' },
      ],
      examples: [
        { ko: '차를 사려고 돈을 모으고 있어요.', en: 'I am saving money to buy a car.', highlight: '사려고' },
        { ko: '점심에 먹으려고 김밥을 만들었어요.', en: 'I made gimbap to eat at lunch.', highlight: '먹으려고' },
      ],
      notes: [
        'Some stems change: 걷다 → 걸으려고 (ㄷ becomes ㄹ), 돕다 → 도우려고 (ㅂ becomes 우).',
        'Do not put a past form before -(으)려고. Show the past in the second verb: 사려고 갔어요.',
        'After -(으)려고, do not give a command or make a suggestion, such as -(으)세요 or -(으)ㄹ까요?',
        '-(으)려고 하다 says what you plan to do. Here, -(으)려고 joins your purpose to another action.',
      ],
      textbookRef: { volume: 1, page: 282 },
    },
    {
      conceptId: 'grammar.eu-myeon-doeda',
      pattern: '-(으)면 되다',
      meaningEn: 'Just need to; it is enough to',
      explanationEn: 'Use -(으)면 되다 to say that one action or condition is enough and nothing more is needed. It is common when you give simple instructions or answer “What should I do?” In conversation it usually ends in 돼요.',
      rules: [
        { when: 'Stem ends in a consonant other than ㄹ', form: '-으면 되다', example: '찾다 → 찾으면 되다' },
        { when: 'Stem ends in a vowel', form: '-면 되다', example: '타다 → 타면 되다' },
        { when: 'Stem ends in ㄹ', form: '-면 되다', example: '팔다 → 팔면 되다' },
      ],
      examples: [
        { ko: '시청에 가고 싶으면 이 버스를 타면 돼요.', en: 'If you want to go to city hall, you just need to take this bus.', highlight: '타면 돼요' },
        { ko: '이름만 쓰면 돼요.', en: 'You only need to write your name.', highlight: '쓰면 돼요' },
      ],
      notes: [
        'Compare: -아야/어야 되다 says something is necessary. -(으)면 되다 says it is enough.',
        'To ask for instructions, say 어떻게 하면 돼요? (What should I do?)',
        'Some stems change: 듣다 → 들으면 돼요 (ㄷ becomes ㄹ), 굽다 → 구우면 돼요 (ㅂ becomes 우).',
      ],
      textbookRef: { volume: 1, page: 285 },
    },
  ],
  culture: {
    conceptId: 'culture.banks-in-korea',
    titleKo: '한국의 은행',
    titleEn: 'Banks in Korea',
    paragraphs: [
      'Companies in Korea usually pay wages into your own bank account (계좌), so opening one is an early task for most workers. The textbook says to bring your passport, your residence card, and a document that shows your address in Korea, such as a lease or a utility bill. Services for foreign customers differ, so check with the bank before you go.',
      'According to the textbook, banks usually open on weekdays from 9 a.m. to 4 p.m. and close on weekends and public holidays (공휴일). Many workers use an ATM or a phone app instead. There are also internet-only banks (인터넷전문은행), which have no branches: customers do everything online.',
    ],
    textbookRef: { volume: 1, page: 287 },
  },
}
