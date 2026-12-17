import type { Lesson } from '../schemas'

/**
 * Draft. Word-list pairs match Book 1 pp.121/124 exactly, English included (멋있다 is printed “to be goodlooking”).
 * All teaching prose and examples are original; none reuse the book's dialogues or exercises.
 */
export const chapter8Lesson: Lesson = {
  chapterId: 'ch8',
  objectives: [
    { ko: '가족', en: 'Name the people in your family and ask about someone else’s.' },
    { ko: '-(으)세요', en: 'Show respect when you talk about parents, grandparents and bosses.' },
    { ko: '키가 크고 친절해요', en: 'Describe looks and personality, joining two facts with -고.' },
  ],
  vocabulary: [
    {
      titleKo: '높임말 명사', titleEn: 'Respectful nouns',
      conceptId: 'vocabulary.honorific-nouns', textbookRef: { volume: 1, page: 121 },
      items: [
        { ko: '이름', en: 'name' },
        { ko: '성함', en: 'name (honorific)' },
        { ko: '집', en: 'house' },
        { ko: '댁', en: 'house (honorific)' },
        { ko: '나이', en: 'age' },
        { ko: '연세', en: 'age (honorific)' },
      ],
    },
    {
      titleKo: '높임말 동사', titleEn: 'Respectful verbs',
      conceptId: 'vocabulary.honorific-verbs', textbookRef: { volume: 1, page: 121 },
      items: [
        { ko: '있다', en: 'to exist' },
        { ko: '계시다', en: 'to exist (honorific)' },
        { ko: '먹다', en: 'to eat' },
        { ko: '잡수시다/드시다', en: 'to eat (honorific)' },
        { ko: '자다', en: 'to sleep' },
        { ko: '주무시다', en: 'to sleep (honorific)' },
        { ko: '말하다', en: 'to speak' },
        { ko: '말씀하시다', en: 'to speak (honorific)' },
        { ko: '아프다', en: 'to be sick' },
        { ko: '편찮으시다', en: 'to be sick (honorific)' },
      ],
    },
    {
      titleKo: '가족', titleEn: 'Family',
      conceptId: 'vocabulary.family-members', textbookRef: { volume: 1, page: 121 },
      items: [
        { ko: '할아버지', en: 'grandfather' },
        { ko: '할머니', en: 'grandmother' },
        { ko: '부모님', en: 'parents' },
        { ko: '아버지(아빠)', en: 'father (dad)' },
        { ko: '어머니(엄마)', en: 'mother (mom)' },
        { ko: '형/오빠', en: 'older brother (to a younger brother)/older brother (to a younger sister)' },
        { ko: '누나/언니', en: 'older sister (to a younger brother)/older sister (to a younger sister)' },
        { ko: '나(남자)', en: 'me (man)' },
        { ko: '나(여자)', en: 'me (woman)' },
        { ko: '아내', en: 'wife' },
        { ko: '남편', en: 'husband' },
        { ko: '여동생', en: 'younger sister' },
        { ko: '남동생', en: 'younger brother' },
        { ko: '형제', en: 'brothers' },
        { ko: '자매', en: 'sisters' },
        { ko: '남매', en: 'brother and sister' },
        { ko: '아들', en: 'son' },
        { ko: '딸', en: 'daughter' },
      ],
    },
    {
      titleKo: '피자·마당·창문', titleEn: 'Food and home',
      conceptId: 'vocabulary.home-and-food-words', textbookRef: { volume: 1, page: 121 },
      items: [
        { ko: '피자', en: 'pizza' },
        { ko: '비빔밥', en: 'bibimbap' },
        { ko: '마당', en: 'yard' },
        { ko: '창문', en: 'window' },
        { ko: '닦다', en: 'to wipe' },
      ],
    },
    {
      titleKo: '외모', titleEn: 'Looks',
      conceptId: 'vocabulary.looks', textbookRef: { volume: 1, page: 124 },
      items: [
        { ko: '예쁘다', en: 'to be pretty' },
        { ko: '멋있다', en: 'to be goodlooking' },
        { ko: '귀엽다', en: 'to be cute' },
        { ko: '잘생기다', en: 'to be handsome' },
        { ko: '키가 크다', en: 'to be tall' },
        { ko: '키가 작다', en: 'to be short' },
        { ko: '머리가 길다', en: 'to have long hair' },
        { ko: '머리가 짧다', en: 'to have short hair' },
      ],
    },
    {
      titleKo: '성격', titleEn: 'Personality',
      conceptId: 'vocabulary.personality', textbookRef: { volume: 1, page: 124 },
      items: [
        { ko: '재미있다', en: 'to be interesting' },
        { ko: '친절하다', en: 'to be kind' },
        { ko: '착하다', en: 'to be nice' },
        { ko: '부지런하다', en: 'to be diligent' },
        { ko: '활발하다', en: 'to be active' },
        { ko: '얌전하다', en: 'to be calm' },
        { ko: '똑똑하다', en: 'to be smart' },
        { ko: '성격이 급하다', en: 'to be impatient' },
      ],
    },
  ],
  grammar: [
    {
      conceptId: 'grammar.eusi-honorific', pattern: '-(으)시-', meaningEn: 'shows respect for the person who does the action',
      explanationEn: 'Add -(으)시- to a verb or describing word when the person doing it deserves respect: a parent, grandparent, teacher or boss. After a consonant use 으세요 / 으십니다; after a vowel or ㄹ use 세요 / 십니다. The person usually takes 께서 instead of 이/가, and 께서는 instead of 은/는.',
      rules: [
        { when: 'Stem ends in a consonant', form: 'stem + 으세요 / 으십니다', example: '읽다 → 읽으세요 / 읽으십니다' },
        { when: 'Stem ends in a vowel', form: 'stem + 세요 / 십니다', example: '가다 → 가세요 / 가십니다' },
        { when: 'Stem ends in ㄹ', form: 'drop ㄹ, add 세요', example: '살다 → 사세요 / 길다 → 기세요' },
        { when: 'Special verbs', form: 'use the respectful word', example: '있다 → 계세요 / 먹다 → 드세요 / 자다 → 주무세요' },
        { when: 'Nouns', form: 'noun + (이)세요', example: '회사원이세요 / 의사세요' },
      ],
      examples: [
        { ko: '할아버지께서 마당에 계세요.', en: 'Grandfather is in the yard.', highlight: '계세요' },
        { ko: '어머니께서는 한국에 사세요.', en: 'My mother lives in Korea.', highlight: '사세요' },
        { ko: '할머니께서 밤 열 시에 주무십니다.', en: 'Grandmother goes to sleep at ten at night.', highlight: '주무십니다' },
        { ko: '선생님께서 책을 읽으세요.', en: 'The teacher is reading a book.', highlight: '읽으세요' },
      ],
      notes: [
        'Never use -(으)시- about yourself. 저는 학생이에요, but 아버지께서는 회사원이세요.',
        'Some verbs have their own respectful word instead: 계시다 (있다), 드시다 or 잡수시다 (먹다), 주무시다 (자다), 말씀하시다 (말하다), 편찮으시다 (아프다).',
        'The respectful nouns go with them: 성함 for 이름, 댁 for 집, 연세 for 나이. 할아버지 댁에 계세요 (He is at his house).',
        'The past is -(으)셨어요: 가셨어요, 읽으셨어요.',
        'Here 가세요 is a statement about someone (“he goes”). You will see -(으)세요 used to ask someone to do something in a later chapter; the tone and the situation tell them apart.',
      ],
      textbookRef: { volume: 1, page: 122 },
    },
    {
      conceptId: 'grammar.go-and', pattern: '-고', meaningEn: 'and; and then',
      explanationEn: 'Put -고 on a verb or describing word stem to join two facts into one sentence: 키가 크다 + 친절하다 → 키가 크고 친절해요. It also joins two actions in the order they happen. -고 itself never changes; only the last verb shows the tense and politeness.',
      rules: [
        { when: 'Two facts', form: 'stem + 고, then the second fact', example: '똑똑하고 부지런해요' },
        { when: 'Two actions in order', form: 'first action + 고, then the second', example: '밥을 먹고 잤어요' },
        { when: 'Nouns', form: 'noun + 이고', example: '형은 회사원이고 저는 학생이에요' },
        { when: 'Two people, two things', form: 'A는 … 고, B는 …', example: '누나는 활발하고 남동생은 얌전해요' },
      ],
      examples: [
        { ko: '제 친구는 키가 작고 귀여워요.', en: 'My friend is short and cute.', highlight: '작고' },
        { ko: '어제 창문을 닦고 텔레비전을 봤어요.', en: 'Yesterday I wiped the windows and then watched TV.', highlight: '닦고' },
        { ko: '여동생은 학생이고 남동생은 회사원이에요.', en: 'My younger sister is a student, and my younger brother is a company employee.', highlight: '학생이고' },
      ],
      notes: [
        '-고 goes straight on the stem, so nothing changes before it: 크고, 길고, 귀엽고 (the ㅂ stays, because 고 starts with a consonant).',
        'Put the past only on the last verb when the actions are in order: 먹고 잤어요, not 먹었고 잤어요.',
        'For a list of nouns, use 하고 or 와/과 instead; -고 joins verbs and describing words.',
      ],
      textbookRef: { volume: 1, page: 125 },
    },
  ],
  culture: {
    conceptId: 'culture.honorifics-banmal', titleKo: '높임말과 반말', titleEn: 'Polite speech and 반말',
    paragraphs: [
      'Korean has polite speech (높임말, also called 존댓말) and casual speech (반말). Polite speech is for people who are older than you or above you at work. 반말 is for close friends, younger family members and children.',
      'Age alone doesn’t decide it. With someone you have just met, or someone you don’t know well, use polite speech even if they are younger. Many workplaces now use polite speech with everyone, juniors included.',
      'Close family is the exception the other way: many Korean children speak 반말 to their own parents. That shows closeness, not disrespect.',
      'At work, keep to polite speech until a coworker suggests otherwise, often by saying 말 편하게 하세요 (speak comfortably). Call people by their title with -님, such as 반장님 or 사장님, rather than by their name. Getting this wrong can make people uncomfortable, so when in doubt, be polite.',
    ],
    textbookRef: { volume: 1, page: 127 },
  },
}
