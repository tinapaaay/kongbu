import type { Lesson } from '../schemas'

/** Draft. Word-list pairs match Book 1 pp.71/74 exactly; all teaching prose and examples are original. */
export const chapter3Lesson: Lesson = {
  chapterId: 'ch3',
  objectives: [
    { ko: '집에 있는 물건', en: 'Name the furniture and appliances in a home or dorm.' },
    { ko: '있어요/없어요', en: 'Say what there is and isn’t, and what you have.' },
    { ko: '어디에 있어요?', en: 'Ask and say where a person or thing is.' },
  ],
  vocabulary: [
    {
      titleKo: '가구와 전자제품', titleEn: 'Furniture and electronics',
      conceptId: 'vocabulary.furniture-electronics', textbookRef: { volume: 1, page: 71 },
      items: [
        { ko: '에어컨', en: 'air conditioner' },
        { ko: '침대', en: 'bed' },
        { ko: '의자', en: 'chair' },
        { ko: '책상', en: 'desk' },
        { ko: '옷장', en: 'closet' },
        { ko: '소파', en: 'sofa' },
        { ko: '텔레비전', en: 'television' },
        { ko: '전자레인지', en: 'microwave' },
        { ko: '세탁기', en: 'washer' },
        { ko: '냉장고', en: 'refrigerator' },
        { ko: '청소기', en: 'vacuum cleaner' },
        { ko: '식탁', en: 'table' },
      ],
    },
    {
      titleKo: '장소', titleEn: 'Places in town',
      conceptId: 'vocabulary.places-in-town', textbookRef: { volume: 1, page: 74 },
      items: [
        { ko: '회사', en: 'workplace' },
        { ko: '식당', en: 'restaurant' },
        { ko: '은행', en: 'bank' },
        { ko: '커피숍', en: 'coffee shop' },
        { ko: '편의점', en: 'convenience store' },
        { ko: '시장', en: 'market' },
        { ko: '미용실', en: 'hair salon' },
        { ko: '슈퍼마켓', en: 'supermarket' },
        { ko: '약국', en: 'pharmacy' },
        { ko: '병원', en: 'hospital' },
        { ko: '우체국', en: 'post office' },
      ],
    },
    {
      titleKo: '집과 기숙사', titleEn: 'Home and dorm',
      conceptId: 'vocabulary.home-and-dorm', textbookRef: { volume: 1, page: 74 },
      items: [
        { ko: '집', en: 'house' },
        { ko: '방', en: 'room' },
        { ko: '화장실', en: 'restroom' },
        { ko: '거실', en: 'living room' },
        { ko: '부엌', en: 'kitchen' },
        { ko: '기숙사', en: 'dorm (dormitory)' },
      ],
    },
    {
      titleKo: '여기·거기·저기', titleEn: 'Words for pointing to places',
      conceptId: 'vocabulary.here-there-where', textbookRef: { volume: 1, page: 74 },
      items: [
        { ko: '여기', en: 'here' },
        { ko: '거기', en: 'there' },
        { ko: '저기', en: 'over there' },
        { ko: '어디', en: 'where' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.i-ga-itda-eopda', pattern: '이/가 있어요, 없어요', meaningEn: 'there is / there isn’t; I have / I don’t have',
      explanationEn: 'Use 있어요 to say that something is there, or that you have it. Use 없어요 for the opposite. The thing goes first, marked with 이 after a final consonant or 가 after a vowel, then a space, then 있어요 or 없어요.',
      rules: [
        { when: 'Noun ends in a consonant', form: 'noun + 이 있어요 / 없어요', example: '식탁 → 식탁이 있어요' },
        { when: 'Noun ends in a vowel', form: 'noun + 가 있어요 / 없어요', example: '세탁기 → 세탁기가 없어요' },
        { when: 'Asking: same form, voice rises at the end', form: 'noun + 이/가 있어요?', example: '에어컨이 있어요?' },
      ],
      examples: [
        { ko: '기숙사에 세탁기가 있어요.', en: 'There is a washer in the dorm.', highlight: '세탁기가 있어요' },
        { ko: '저는 소파가 없어요.', en: 'I don’t have a sofa.', highlight: '소파가 없어요' },
        { ko: '청소기가 있어요? 네, 있어요.', en: 'Is there a vacuum cleaner? Yes, there is.', highlight: '청소기가 있어요' },
      ],
      notes: [
        'The p.72 side note: 이/가 marks the subject of the sentence, here the thing that is (or isn’t) there. It is the same 이/가 you used before 아니에요 in Chapter 2.',
        'Absent is not the same as “not this thing”. 침대가 없어요 means there is no bed. 침대가 아니에요 means it is not a bed (Chapter 2).',
        'One sentence, two meanings: 방에 침대가 있어요 says there is a bed in the room. 저는 침대가 있어요 says I have a bed. Context tells you which.',
        'A short answer can drop the noun: 네, 있어요. / 아니요, 없어요.',
        'The p.73 side note: 도 means “also”, and it takes the place of 이/가: 의자도 있어요 (there is a chair too). Write 의자도, never 의자가도.',
      ],
      textbookRef: { volume: 1, page: 72 },
    },
    {
      conceptId: 'grammar.e-location', pattern: '에(장소)', meaningEn: 'at, in: the place where someone or something is',
      explanationEn: 'Put 에 straight after a place to say where a person or thing is. It is the same after a consonant or a vowel: 은행에, 회사에. Ask with 어디에 있어요?',
      rules: [
        { when: 'Any place noun', form: 'place + 에 있어요', example: '은행 → 은행에 있어요 / 회사 → 회사에 있어요' },
        { when: 'Asking where', form: '어디에 있어요?', example: '약국이 어디에 있어요?' },
        { when: 'Saying what a place has', form: 'place + 에 + thing + 이/가 있어요', example: '방에 옷장이 있어요' },
      ],
      examples: [
        { ko: '제 휴대폰은 거실에 있어요.', en: 'My phone is in the living room.', highlight: '거실에' },
        { ko: '시장에 식당이 있어요.', en: 'There is a restaurant in the market.', highlight: '시장에' },
        { ko: '선생님은 병원에 있어요.', en: 'The teacher is at the hospital.', highlight: '병원에' },
      ],
      notes: [
        'Word order changes the focus. 냉장고는 부엌에 있어요 tells where a known thing is (“the fridge is in the kitchen”). 부엌에 냉장고가 있어요 tells what the kitchen has (“there is a fridge in the kitchen”).',
        'Two different questions: 여기는 어디예요? asks what this place is (Chapter 2’s 예요). 약국이 어디에 있어요? asks where something is.',
        'With pointing words: 여기에 있어요 (it’s here), 저기에 있어요 (it’s over there).',
        'This 에 marks where something is. A later chapter adds 에서 for where an action happens.',
      ],
      textbookRef: { volume: 1, page: 75 },
    },
  ],
  culture: {
    conceptId: 'culture.korean-cities', titleKo: '한국의 도시', titleEn: 'Korea’s main cities',
    paragraphs: [
      'Seoul is Korea’s capital and its largest city. Together with Incheon and the surrounding Gyeonggi Province it forms the Seoul Capital Area, where about half of everyone in Korea lives. Incheon is where most international travellers arrive: Korea’s main international airport and a large seaport are there.',
      'Besides Seoul, Korea has six metropolitan cities: Busan, Daegu, Incheon, Gwangju, Daejeon and Ulsan. Busan, on the southeast coast, is the second-largest city, with one of the world’s busiest container ports and popular beaches. Nearby Ulsan is an industrial city known for car factories and shipbuilding.',
      'Sejong is a newer city, founded in 2012 so that many government ministries could work in one place, including the ministries for education and for employment and labour. Daejeon, close by, is a centre for science and research and sits on major railway lines.',
      'In the southeast, Daegu has long been known for textiles. In the southwest, Gwangju is known for its arts and culture. If you work in a factory town, the nearest of these cities is often where you go for hospitals, government offices and long-distance trains.',
    ],
    textbookRef: { volume: 1, page: 77 },
  },
}
