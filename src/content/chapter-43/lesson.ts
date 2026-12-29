import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter43Lesson: Lesson = {
  chapterId: 'ch43',
  objectives: [
    { ko: '건설 현장에서 쓰는 재료와 일을 말해요.', en: 'Name the materials and jobs at a construction site.' },
    { ko: '예상되는 일을 말하고 조언해요.', en: 'Say what you expect and give advice about it.' },
    { ko: '확실하지 않은 일을 추측해요.', en: 'Make a guess about something you aren’t sure of.' },
  ],
  vocabulary: [
    {
      titleKo: '콘크리트 재료', titleEn: 'Concrete materials',
      conceptId: 'vocabulary.rebar-concrete', textbookRef: { volume: 2, page: 137 },
      items: [
        { ko: '콘크리트', en: 'concrete' },
        { ko: '시멘트', en: 'cement' },
        { ko: '물', en: 'water' },
        { ko: '모래', en: 'sand' },
        { ko: '자갈', en: 'gravel' },
        { ko: '콘크리트 믹서 트럭', en: 'concrete mixer truck' },
        { ko: '타설하다', en: 'to pour concrete' },
      ],
    },
    {
      titleKo: '철근 작업', titleEn: 'Working with rebar',
      conceptId: 'vocabulary.rebar-concrete', textbookRef: { volume: 2, page: 137 },
      items: [
        { ko: '철근', en: 'rebar' },
        { ko: '배근하다', en: 'to arrange rebar' },
        { ko: '결속선', en: 'binding wire' },
        { ko: '결속하다', en: 'to bind/tie' },
        { ko: '결속 핸들', en: 'rebar tying handle' },
        { ko: '교차점', en: 'intersection' },
        { ko: '꽉', en: 'tightly' },
        { ko: '움직이다', en: 'to move' },
        { ko: '필요하다', en: 'to be necessary' },
        { ko: '충분히', en: 'sufficiently' },
        { ko: '완료하다', en: 'to complete' },
      ],
    },
    {
      titleKo: '부탁하고 가져가기', titleEn: 'Asking and taking',
      conceptId: 'vocabulary.rebar-concrete', textbookRef: { volume: 2, page: 137 },
      items: [
        { ko: '부탁하다', en: 'to request' },
        { ko: '가져가다', en: 'to take' },
        { ko: '다녀오다', en: 'to go and come back' },
        { ko: '손전등', en: 'flashlight' },
        { ko: '복잡하다', en: 'to be messy/complicated' },
      ],
    },
    {
      titleKo: '거푸집과 공사장', titleEn: 'Formwork and the site',
      conceptId: 'vocabulary.formwork', textbookRef: { volume: 2, page: 140 },
      items: [
        { ko: '공사장', en: 'construction site' },
        { ko: '건물을 짓다', en: 'to build a building' },
        { ko: '기둥', en: 'column' },
        { ko: '거푸집', en: 'formwork' },
        { ko: '거푸집을 설치하다', en: 'to assemble formwork' },
        { ko: '플랫 타이', en: 'flat tie' },
        { ko: '웨지 핀', en: 'wedge pin' },
        { ko: '체결하다', en: 'to bind/fasten' },
        { ko: '하중을 받다', en: 'to get under pressure' },
        { ko: '철거하다', en: 'to remove' },
        { ko: '사라지다', en: 'to disappear' },
        { ko: '마주', en: 'face to face' },
        { ko: '양', en: 'bi-' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eul-tende',
      pattern: '-(으)ㄹ 텐데',
      meaningEn: 'I expect …, so / but …',
      explanationEn: 'Use -(으)ㄹ 텐데 to say what you expect to be true, as background for what comes next. The next part is often advice, an offer, a question, or a worry.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을 텐데', example: '많다 → 많을 텐데' },
        { when: 'Stem ending in a vowel', form: '-ㄹ 텐데', example: '바쁘다 → 바쁠 텐데' },
        { when: 'Stem ending in ㄹ', form: '텐데', example: '힘들다 → 힘들 텐데' },
        { when: 'Something finished (past)', form: '-았/었을 텐데', example: '도착하다 → 도착했을 텐데' },
      ],
      examples: [
        { ko: '길이 막힐 텐데 지하철을 타세요.', en: 'The roads will probably be busy, so take the subway.', highlight: '막힐 텐데' },
        { ko: '바쁘실 텐데 와 주셔서 감사합니다.', en: 'You must be busy, so thank you for coming.', highlight: '바쁘실 텐데' },
      ],
      notes: [
        'Write a space before 텐데: 추울 텐데, not 추울텐데.',
        'ㅂ and ㄷ change before 으: 춥다 → 추울 텐데, 듣다 → 들을 텐데.',
        'It can end a sentence, with a feeling of worry or regret: 벌써 문을 닫았을 텐데요.',
        '바쁘실 텐데 감사합니다 is a polite phrase worth learning whole.',
      ],
      textbookRef: { volume: 2, page: 138 },
    },
    {
      conceptId: 'grammar.eulgeolyo',
      pattern: '-(으)ㄹ걸요',
      meaningEn: 'probably …, I think …',
      explanationEn: 'Use -(으)ㄹ걸요 in conversation to give a guess when you aren’t sure. The voice goes up at the end. It often corrects or softly disagrees with what someone thought.',
      rules: [
        { when: 'Stem ending in a consonant', form: '-을걸요', example: '있다 → 있을걸요' },
        { when: 'Stem ending in a vowel', form: '-ㄹ걸요', example: '비싸다 → 비쌀걸요' },
        { when: 'Stem ending in ㄹ', form: '-걸요', example: '멀다 → 멀걸요' },
        { when: 'Something finished (past)', form: '-았/었을걸요', example: '가다 → 갔을걸요' },
      ],
      examples: [
        { ko: '그 가게는 일요일에 문을 닫을걸요.', en: 'I think that shop is closed on Sundays.', highlight: '닫을걸요' },
        { ko: '민호 씨는 벌써 집에 갔을걸요.', en: 'Minho has probably gone home already.', highlight: '갔을걸요' },
      ],
      notes: [
        'It is pronounced [-(으)ㄹ껄요] and written as one word, with no space.',
        'Don’t use it for your own plans. 저는 내일 쉴걸요 sounds strange. Say 쉴 거예요.',
        'It sounds unsure and casual, so don’t use it to answer a boss who needs a clear answer.',
        'Without 요 and said to yourself, -(으)ㄹ걸 shows regret: 더 일찍 올걸. (“I should have come earlier.”)',
      ],
      textbookRef: { volume: 2, page: 141 },
    },
  ],
  culture: {
    conceptId: 'culture.heavy-machinery',
    titleKo: '건설 현장의 중장비',
    titleEn: 'Heavy Machinery at Construction Sites',
    paragraphs: [
      'Heavy machines (중장비) at a construction site can be put into three groups by what they do.',
      'For earthwork: 굴착기 (excavator) digs the ground, 불도저 (bulldozer) makes it flat, 크레인 (crane) lifts heavy things, and 로더 (loader) puts soil on trucks.',
      'For carrying: 덤프트럭 (dump truck) carries soil and gravel, 콘크리트 믹서 트럭 (concrete mixer truck) mixes concrete while it moves, and 지게차 (forklift) lifts and carries loads.',
      'For paving: 롤러 (roller) presses the ground flat, and 그레이더 (grader) levels it. Only trained people with the right license may drive these machines. Keep away from them while they move, and watch the signals.',
    ],
    textbookRef: { volume: 2, page: 143 },
  },
}
