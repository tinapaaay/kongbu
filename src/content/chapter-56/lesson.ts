import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter56Lesson: Lesson = {
  chapterId: 'ch56',
  objectives: [
    { ko: '소방 장비와 사고 종류를 말해요.', en: 'Name fire safety equipment and kinds of accidents.' },
    { ko: '거의 일어날 뻔한 일을 말해요.', en: 'Talk about something that almost happened.' },
    { ko: '어떤 일이 끝나고 바로 한 일을 말해요.', en: 'Say what you did right after something happened.' },
  ],
  vocabulary: [
    {
      titleKo: '소방 장비', titleEn: 'Fire safety equipment',
      conceptId: 'vocabulary.fire-safety-signs', textbookRef: { volume: 2, page: 267 },
      items: [
        { ko: '소화기', en: 'fire extinguisher' },
        { ko: '소방 호스릴(소화전)', en: 'fire hose station (fire hydrant)' },
        { ko: '소방 사다리', en: 'fire ladder' },
        { ko: '소방장비', en: 'firefighting equipment' },
        { ko: '화재 경보기', en: 'fire alarm' },
        { ko: '화재 비상 전화', en: 'fire emergency phone' },
        { ko: '방화문', en: 'fire door' },
      ],
    },
    {
      titleKo: '사고의 종류', titleEn: 'Kinds of accidents',
      conceptId: 'vocabulary.fire-safety-signs', textbookRef: { volume: 2, page: 267 },
      items: [
        { ko: '감전', en: 'electric shock' },
        { ko: '질식', en: 'suffocation' },
        { ko: '화재', en: 'fire' },
        { ko: '무너짐', en: 'collapse' },
        { ko: '기계 재해', en: 'machinery accident' },
        { ko: '유해 물질 유출', en: 'hazardous material spill' },
        { ko: '인화성·산화성 물질 유출', en: 'flammable and oxidizing material spill' },
        { ko: '삐다', en: 'to sprain' },
        { ko: '베이다', en: 'to get cut' },
      ],
    },
    {
      titleKo: '처음 할 일', titleEn: 'What to do first',
      conceptId: 'vocabulary.fire-safety-signs', textbookRef: { volume: 2, page: 267 },
      items: [
        { ko: '전원 차단', en: 'cut off power' },
        { ko: '기계 정지', en: 'stop machinery' },
        { ko: '작업 중지, 대피', en: 'stop work, evacuate' },
        { ko: '밸브 차단', en: 'cut off valve' },
        { ko: '초기 진화', en: 'try to extinguish' },
        { ko: '점화원 제거', en: 'remove ignition sources' },
        { ko: '화기 사용 금지', en: 'prohibit use of open flames' },
      ],
    },
    {
      titleKo: '사고가 났을 때', titleEn: 'When an accident occurs',
      conceptId: 'vocabulary.emergency-response', textbookRef: { volume: 2, page: 270 },
      items: [
        { ko: '사고 발생', en: 'accident occurs' },
        { ko: '작업 중지 및 긴급 대피', en: 'stop work and urgently evacuate' },
        { ko: '신고 및 응급조치', en: 'report and take emergency measures' },
        { ko: '현장 보존', en: 'preserve the site' },
        { ko: '상급자에게 보고하기', en: 'report to the superior' },
      ],
    },
    {
      titleKo: '응급 상황 대처', titleEn: 'Responding to an emergency',
      conceptId: 'vocabulary.emergency-response', textbookRef: { volume: 2, page: 270 },
      items: [
        { ko: '“불이야!” 하고 외치기', en: 'shout “fire!”' },
        { ko: '화재 경보기 누르기', en: 'press the fire alarm' },
        { ko: '소화기로 진화하기', en: 'put out the fire with a fire extinguisher' },
        { ko: '대피하기', en: 'evacuate' },
        { ko: '상태 파악하기', en: 'assess the situation' },
        { ko: '도움 요청하기', en: 'call for help' },
        { ko: '소방서(119)에 신고하기', en: 'report to the fire department (119)' },
        { ko: '경찰서(112)에 신고하기', en: 'report to the police (112)' },
        { ko: '응급 처치하기', en: 'administer first aid' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eul-ppeonhada',
      pattern: '-(으)ㄹ 뻔하다',
      meaningEn: 'almost …, nearly …',
      explanationEn: 'Use -(으)ㄹ 뻔했어요 for something bad or surprising that nearly happened but didn’t. It is always in the past.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을 뻔하다', example: '잃다 → 잃을 뻔했어요' },
        { when: 'Stem ending in a vowel or ㄹ (ㄹ stays, no 을)', form: '-ㄹ 뻔하다', example: '떨어지다 → 떨어질 뻔했어요, 울다 → 울 뻔했어요' },
      ],
      examples: [
        { ko: '버스를 놓칠 뻔했어요.', en: 'I almost missed the bus.', highlight: '놓칠 뻔했어요' },
        { ko: '지갑을 잃어버릴 뻔했어요.', en: 'I nearly lost my wallet.', highlight: '잃어버릴 뻔했어요' },
      ],
      notes: [
        'It means that the thing did NOT happen: 넘어질 뻔했어요 = I didn’t fall.',
        '하마터면 (“nearly”) often comes first: 하마터면 사고가 날 뻔했어요.',
        '큰일 날 뻔했네요 is a set phrase: “That was close!”',
      ],
      textbookRef: { volume: 2, page: 268 },
    },
    {
      conceptId: 'grammar.jamaja',
      pattern: '-자마자',
      meaningEn: 'as soon as …',
      explanationEn: 'Use -자마자 when one thing happens right after another, with no time between them.',
      rules: [
        { when: 'Any verb stem', form: '-자마자', example: '듣다 → 듣자마자' },
      ],
      examples: [
        { ko: '눕자마자 잠이 들었어요.', en: 'I fell asleep as soon as I lay down.', highlight: '눕자마자' },
        { ko: '수업이 끝나자마자 집에 갔어요.', en: 'I went home as soon as class was over.', highlight: '끝나자마자' },
      ],
      notes: [
        'The stem never changes, and the past never goes before it: 도착하자마자 전화했어요, not 도착했자마자.',
        'The two parts can have different subjects, and the second can be a surprise: 집을 나오자마자 비가 왔어요.',
        '-는 대로 (Chapter 55) also means “as soon as”, but only for something you plan to do, not a surprise.',
      ],
      textbookRef: { volume: 2, page: 271 },
    },
  ],
  culture: {
    conceptId: 'culture.emergency-signs',
    titleKo: '비상 상황 표지',
    titleEn: 'Emergency Situation Signs',
    paragraphs: [
      'Green signs also show first-aid equipment: a stretcher (들것), a first-aid bag (구급 가방), an emergency telephone (비상 전화), and an AED (자동 심장 박동기, often written 자동 심장 충격기 or AED).',
      'Near water you may see a lifebuoy (구명 부이) and life jackets (구명 조끼).',
      'Call 119 for a fire or a medical emergency, and 112 for the police. Say where you are first, and then what happened: 여기는 …예요. 사람이 다쳤어요.',
      'If you can’t explain in Korean, say so. 119 can connect an interpreter for several languages. Don’t hang up until they tell you to.',
    ],
    textbookRef: { volume: 2, page: 273 },
  },
}
