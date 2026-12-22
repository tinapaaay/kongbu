import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter23Lesson: Lesson = {
  chapterId: 'ch23',
  objectives: [
    { ko: '우체국에서 편지와 소포를 보내요.', en: 'Send letters and packages at a post office.' },
    { ko: '상황을 먼저 말하고 질문하거나 부탁해요.', en: 'Explain the situation first, then ask a question or make a request.' },
    { ko: '알고 있는 것이 맞는지 확인해요.', en: 'Check whether something you know is right.' },
  ],
  vocabulary: [
    {
      titleKo: '편지 봉투', titleEn: 'Letter envelope',
      conceptId: 'vocabulary.postal-mail', textbookRef: { volume: 1, page: 271 },
      items: [
        { ko: '편지 봉투', en: 'letter envelope' },
        { ko: '보내는 사람/발신인', en: 'sender' },
        { ko: '받는 사람/수취인', en: 'recipient' },
        { ko: '주소', en: 'address' },
        { ko: '우편번호', en: 'post code' },
        { ko: '우표', en: 'stamp' },
      ],
    },
    {
      titleKo: '우편물', titleEn: 'Mail',
      conceptId: 'vocabulary.postal-mail', textbookRef: { volume: 1, page: 271 },
      items: [
        { ko: '우편물', en: 'mail' },
        { ko: '일반 우편', en: 'standard mail' },
        { ko: '등기 우편', en: 'registered mail' },
        { ko: '국내 소포', en: 'domestic package' },
        { ko: '국제 우편', en: 'international mail' },
        { ko: '우체통', en: 'mailbox' },
        { ko: '택배', en: 'package delivery service' },
        { ko: '등기 소포', en: 'registered package' },
        { ko: '익일 특급', en: 'next-day delivery' },
        { ko: '일반 소포', en: 'regular package' },
        { ko: '항공 우편', en: 'air mail' },
        { ko: '선박 우편', en: 'surface mail' },
        { ko: '국제 특급 우편(EMS)', en: 'Express Mail Service (EMS)' },
      ],
    },
    {
      titleKo: '며칠 걸려요?', titleEn: 'Counting days',
      conceptId: 'vocabulary.postal-mail', textbookRef: { volume: 1, page: 271 },
      items: [
        { ko: '하루', en: 'one day' },
        { ko: '이틀', en: 'two days' },
        { ko: '사흘', en: 'three days' },
        { ko: '나흘', en: 'four days' },
      ],
    },
    {
      titleKo: '우체국 업무 관련 어휘', titleEn: 'The Post Office',
      conceptId: 'vocabulary.post-office-tasks', textbookRef: { volume: 1, page: 274 },
      items: [
        { ko: '부치다', en: 'to send' },
        { ko: '배송하다', en: 'to deliver' },
        { ko: '받다', en: 'to receive' },
        { ko: '포장하다', en: 'to pack' },
        { ko: '주소를 쓰다', en: 'to write an address' },
        { ko: '저울에 올리다', en: 'to place on a scale' },
        { ko: '무게를 재다', en: 'to weigh' },
        { ko: '킬로그램(kg)', en: 'kilogram (kg)' },
        { ko: '요금을 내다', en: 'to pay a fee' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.neunde-background',
      pattern: '-는데/(으)ㄴ데',
      meaningEn: 'Background, then your main point',
      explanationEn: 'Use -는데/(으)ㄴ데 to set the scene before a question, request, or suggestion. The first part tells the listener the situation; the second part is what you really want to say. Action verbs and describing words (adjectives) take different forms.',
      rules: [
        { when: 'Action verb, or 있다/없다', form: '-는데', example: '찾다 → 찾는데' },
        { when: 'Adjective stem ends in a consonant other than ㄹ', form: '-은데', example: '좋다 → 좋은데' },
        { when: 'Adjective stem ends in a vowel', form: '-ㄴ데', example: '비싸다 → 비싼데' },
        { when: 'Adjective stem ends in ㄹ', form: '-ㄴ데 (drop ㄹ)', example: '멀다 → 먼데' },
        { when: 'Noun + 이다', form: '인데', example: '휴일 → 휴일인데' },
      ],
      examples: [
        { ko: '책을 부치고 싶은데 요금이 얼마예요?', en: 'I want to mail some books. How much is the fee?', highlight: '싶은데' },
        { ko: '방이 좀 추운데 창문을 닫을까요?', en: 'The room is a bit cold. Shall we close the window?', highlight: '추운데' },
      ],
      notes: [
        'Some stems change: 만들다 → 만드는데 (drop ㄹ), 무겁다 → 무거운데 (ㅂ becomes 우). 싶다 follows the adjective rule: 싶은데.',
        'After a past form, always use -는데: 보냈는데, 추웠는데.',
        'You can stop at -는데요/(으)ㄴ데요 and let the listener work out your request: 소포를 찾고 싶은데요.',
      ],
      textbookRef: { volume: 1, page: 272 },
    },
    {
      conceptId: 'grammar.jiyo-confirmation',
      pattern: '-지요?',
      meaningEn: '…, right? / isn’t it?',
      explanationEn: 'Attach -지요? to a verb or adjective stem when you already believe something and want the listener to confirm it or agree. If you do not know the answer at all, ask an ordinary -아요/어요? question instead.',
      rules: [
        { when: 'Any verb or adjective stem', form: '-지요?', example: '맞다 → 맞지요?' },
        { when: 'Something finished (past)', form: '-았/었지요?', example: '끝나다 → 끝났지요?' },
        { when: 'Noun ending in a consonant', form: '이지요?', example: '선생님 → 선생님이지요?' },
        { when: 'Noun ending in a vowel', form: '지요?', example: '친구 → 친구지요?' },
      ],
      examples: [
        { ko: '이 버스가 시장에 가지요?', en: 'This bus goes to the market, right?', highlight: '가지요?' },
        { ko: '소포를 벌써 부쳤지요?', en: 'You already sent the package, right?', highlight: '부쳤지요?' },
      ],
      notes: [
        'The stem never changes before -지요?: 덥다 → 덥지요?, 만들다 → 만들지요?',
        'In conversation, -지요? is often shortened to -죠?: 맞죠?',
      ],
      textbookRef: { volume: 1, page: 275 },
    },
  ],
  culture: {
    conceptId: 'culture.postal-services',
    titleKo: '한국의 우체국 서비스',
    titleEn: 'Korean Postal Services',
    paragraphs: [
      'To send something abroad, EMS (국제 특급 우편) is fast, and you can follow your parcel online. The textbook says letters, books, clothes, and cosmetics can go by international mail, but food, medicine, cash, and dangerous items cannot. Rules can differ by country, so ask at the counter before you pack.',
      'For important documents or valuable things inside Korea, registered mail (등기) is safer, because the recipient signs (서명) for it. Post offices also offer simple banking: you can open an account (통장을 만들다), start a savings plan, or pay utility bills there.',
    ],
    textbookRef: { volume: 1, page: 277 },
  },
}
