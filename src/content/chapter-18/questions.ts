import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original Chapter 18 practice. All items remain draft pending human review. */
const q = questionMaker('ch18')
const BLANK = PROMPTS.blank

export const chapter18Questions: Question[] = [
  // Hobby words: six questions.
  q({
    id: 'ch18-q001', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '다음 설명과 관계있는 활동을 고르십시오.',
    context: { kind: 'sentence', text: '공책에 꽃하고 나무를 그려요.' },
    choices: ['그림을 그리다', '기타를 치다', '춤을 추다', '여행하다'], correctChoiceId: 'a',
    explanation: 'Drawing flowers and trees in a notebook is 그림을 그리다. The other activities are playing guitar, dancing, and traveling.',
  }),
  q({
    id: 'ch18-q002', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'sentence-completion', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '저는 월요일, 수요일, 금요일, 토요일에 수영장에 가요. 수영장에 (          ) 가요.' },
    choices: ['별로', '자주', '아직', '벌써'], correctChoiceId: 'b',
    explanation: 'Four days a week is often: 자주. 별로 (not really) needs a negative verb, 아직 means still or not yet, and 벌써 means already.',
  }),
  q({
    id: 'ch18-q003', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '“실외”의 반대말을 고르십시오.',
    choices: ['주로', '취미', '실내', '인터넷'], correctChoiceId: 'c',
    explanation: '실내 means indoors, the opposite of 실외, outdoors. The other words mean mainly, hobby, and internet.',
  }),
  q({
    id: 'ch18-q004', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '이 사람은 무엇을 하려고 해요?', context: { kind: 'sentence', text: '어제 도서관에서 책을 빌렸어요. 오늘 저녁에 그 책을 읽을 거예요.' },
    choices: ['여행하다', '외국어를 배우다', '사진을 찍다', '독서하다'], correctChoiceId: 'd',
    explanation: 'Reading a book is 독서하다. The other choices are traveling, learning a foreign language, and taking photos.',
  }),
  q({
    id: 'ch18-q005', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '다음 설명과 관계있는 활동을 고르십시오.',
    context: { kind: 'sentence', text: '회사 동료하고 태국어를 배워요. 일주일에 두 번 같이 공부해요.' },
    choices: ['외국어를 배우다', '그림을 그리다', '등산하다', '기타를 치다'], correctChoiceId: 'a',
    explanation: 'Studying Thai is learning a foreign language. The other choices describe drawing, hiking, and playing the guitar.',
  }),
  q({
    id: 'ch18-q006', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '다음 설명과 관계있는 활동을 고르십시오.', context: { kind: 'sentence', text: '토요일에 친구하고 산에 가요. 산 위에서 김밥을 먹고 내려와요.' },
    choices: ['낚시하다', '등산하다', '피아노를 치다', '춤을 추다'], correctChoiceId: 'b',
    explanation: 'Going up a mountain and back down is hiking, 등산하다. The other choices are fishing, playing the piano, and dancing.',
  }),
  // Naming an activity with -는 것: six questions.
  q({
    id: 'ch18-q007', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '동생이 피아노를 배워요. 피아노 (          )이 아직 어려워요.' },
    choices: ['치은 것', '쳐는 것', '치는 것', '치으는 것'], correctChoiceId: 'c',
    explanation: 'Attach 는 straight to 치-, with no 으. 쳐 is the 아요/어요 form, so it does not go before 는.',
  }),
  q({
    id: 'ch18-q008', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '노래 (          )이 힘들어요. 옆방이 너무 시끄러워요.' },
    choices: ['들는 것', '듣은 것', '들으는 것', '듣는 것'], correctChoiceId: 'd',
    explanation: 'ㄷ changes to ㄹ only before a vowel, as in 들어요. 는 starts with ㄴ, so the stem stays 듣-.',
  }),
  q({
    id: 'ch18-q009', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '의자 (          )은 제 일이에요. 회사에서 의자를 만들어요.' },
    choices: ['만드는 것', '만들는 것', '만들은 것', '만드은 것'], correctChoiceId: 'a',
    explanation: '만들- loses ㄹ before 는. Verbs take 는 here, not 은.',
  }),
  q({
    id: 'ch18-q010', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '밖에 비가 와요. 오늘은 아이하고 집에서 (          )이 좋아요.' },
    choices: ['놀는 것', '노는 것', '놀은 것', '놀으는 것'], correctChoiceId: 'b',
    explanation: '놀- loses ㄹ before 는. No 으 is added.',
  }),
  q({
    id: 'ch18-q011', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '제 취미는 빵을 만드는 (          ).' },
    choices: ['게예요', '걸이에요', '거예요', '것예요'], correctChoiceId: 'c',
    explanation: '것이에요 shortens to 거예요. 게 is short for 것이 and 걸 is short for 것을, so neither goes before 이에요/예요. The full form 것 needs 이에요, not 예요.',
  }),
  q({
    id: 'ch18-q012', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '저는 여행을 좋아해요. 여행할 때 사진 (          )이 재미있어요.' },
    choices: ['찍으는 것', '찍어는 것', '찡는 것', '찍는 것'], correctChoiceId: 'd',
    explanation: '찍- takes 는 directly, without 으 or 어. It sounds like [찡는], but the spelling keeps ㄱ.',
  }),
  // Sports and their usual verbs: six questions.
  q({
    id: 'ch18-q013', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'sentence-completion', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '일요일에 운동장에서 축구를 (          ).' },
    choices: ['해요', '타요', '쳐요', '들어요'], correctChoiceId: 'a',
    explanation: '축구 goes with 하다. 타다 is for riding, as with 자전거, and 치다 is for sports like 테니스. 들다 means to lift.',
  }),
  q({
    id: 'ch18-q014', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'vocabulary', difficulty: 1,
    prompt: '다음 설명과 관계있는 운동을 고르십시오.',
    context: { kind: 'sentence', text: '물이 필요해요. 수영장에서 해요.' },
    choices: ['농구', '수영', '야구', '축구'], correctChoiceId: 'b',
    explanation: 'The activity is swimming: it needs water and takes place in a swimming pool. None of the ball sports listed fits those clues.',
  }),
  q({
    id: 'ch18-q015', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'sentence-completion', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '퇴근 후에 볼링장에 가요. 거기에서 볼링을 (          ).' },
    choices: ['타요', '들어요', '쳐요', '찍어요'], correctChoiceId: 'c',
    explanation: '볼링 goes with 치다. 타다 is for riding, 들다 is for lifting, and 찍다 is for taking photos.',
  }),
  q({
    id: 'ch18-q016', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'vocabulary', difficulty: 1,
    prompt: '“to ride a bicycle”의 뜻에 알맞은 표현을 고르십시오.',
    choices: ['자전거를 쳐요.', '자전거를 해요.', '자전거를 들어요.', '자전거를 타요.'], correctChoiceId: 'd',
    explanation: '타다 expresses riding a bicycle. 치다 is hitting, 하다 is doing, and 들다 can mean lifting; those do not express riding it.',
  }),
  q({
    id: 'ch18-q017', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'vocabulary', difficulty: 1,
    prompt: '“동호회”의 뜻을 고르십시오.',
    choices: ['club', 'stadium', 'ticket', 'vacation'], correctChoiceId: 'a',
    explanation: 'A 동호회 is a club: people who meet to do the same hobby or sport.',
  }),
  q({
    id: 'ch18-q018', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'vocabulary', difficulty: 1,
    prompt: '“ski”에 알맞은 말을 고르십시오.',
    choices: ['스케이트', '스키', '볼링', '골프'], correctChoiceId: 'b',
    explanation: '스키 is the Korean loanword for skis and skiing. 스케이트 refers to skates or skating, while the other words name bowling and golf.',
  }),
  // Suggestions with -(으)ㄹ까요?: six questions.
  q({
    id: 'ch18-q019', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '오늘은 날씨가 좋아요. 공원에서 같이 (          )?' },
    choices: ['조깅하을까요', '조깅할가요', '조깅할까요', '조깅하까요'], correctChoiceId: 'c',
    explanation: '하 ends in a vowel, so ㄹ joins it, then 까요. It sounds like ㄲ and is written with ㄲ too.',
  }),
  q({
    id: 'ch18-q020', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '자전거를 팔려고 해요. 먼저 자전거 사진을 (          )?' },
    choices: ['찍을가요', '찍까요', '찌글까요', '찍을까요'], correctChoiceId: 'd',
    explanation: '찍- ends in a consonant, so it takes 을까요. Keep ㄱ in 찍- even though the sound moves to the next syllable.',
  }),
  q({
    id: 'ch18-q021', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '방이 너무 더워요. 제가 창문을 (          )?' },
    choices: ['열까요', '열을까요', '여을까요', '열가요'], correctChoiceId: 'a',
    explanation: '열- already ends in ㄹ, so add only 까요. 제가 makes this an offer to open the window.',
  }),
  q({
    id: 'ch18-q022', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '시간이 조금 있어요. 한국어 책을 함께 (          )?' },
    choices: ['읽까요', '읽을까요', '일글까요', '읽을가요'], correctChoiceId: 'b',
    explanation: '읽- ends in a consonant, so it takes 을까요. Keep ㄺ together in the spelling.',
  }),
  q({
    id: 'ch18-q023', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '밖에 비가 와요. 집에서 같이 (          )?' },
    choices: ['놀을까요', '놀가요', '놀까요', '노을까요'], correctChoiceId: 'c',
    explanation: '놀- already ends in ㄹ, so it keeps ㄹ and adds only 까요.',
  }),
  q({
    id: 'ch18-q024', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '기타 동호회에 자리가 있어요. 우리도 기타를 (          )?' },
    choices: ['배우을까요', '배우까요', '배울가요', '배울까요'], correctChoiceId: 'd',
    explanation: '배우- ends in a vowel, so ㄹ joins the last syllable, then 까요.',
  }),
  // Culture: facts about leisure in Korea, taught in the lesson's note.
  q({
    id: 'ch18-q025', reviewStatus: 'draft', conceptId: 'culture.leisure-in-korea', format: 'dialogue-completion', difficulty: 2,
    prompt: BLANK, context: { kind: 'dialogue', text: '가: 축구하고 비슷해요. 작은 경기장에서 해요. 한 팀이 다섯 명이에요.\n나: 아, (          )이에요?' },
    choices: ['풋살', '볼링', '수영', '등산'], correctChoiceId: 'a',
    explanation: '풋살 (futsal) is like soccer on a small court, with five players on each team. Bowling, swimming, and hiking are not played that way.',
  }),
  q({
    id: 'ch18-q026', reviewStatus: 'draft', conceptId: 'culture.leisure-in-korea', format: 'dialogue-completion', difficulty: 2,
    prompt: BLANK, context: { kind: 'dialogue', text: '가: 서울에서 자전거를 타고 싶어요. 어디가 좋아요?\n나: (          )에 가세요. 강 옆에 자전거 길이 있어요.' },
    choices: ['노래방', '한강공원', 'PC방', '경복궁'], correctChoiceId: 'b',
    explanation: 'The Hangang parks have bicycle paths along the river. A 노래방 is for singing, a PC방 is for computer games, and 경복궁 is a palace.',
  }),
  q({
    id: 'ch18-q027', conceptId: 'culture.leisure-in-korea', format: 'dialogue-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'dialogue', text: '가: 비가 와요. 어디에 갈까요?\n나: (          )에 가요. 같이 노래해요.' },
    choices: ['노래방', '한강공원', '산', '수영장'], correctChoiceId: 'a',
    explanation: 'In a 노래방 you rent a room and sing with friends, so it is good on a rainy day.',
  }),
  q({
    id: 'ch18-q028', conceptId: 'culture.leisure-in-korea', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '저는 회사 등산 동호회에 다녀요. 토요일에 동료들하고 산에 가요. 산에서 같이 김밥도 먹어요. 동호회에서 친구를 많이 만났어요.' },
    choices: ['혼자 산에 가요.', '회사 사람들하고 등산을 해요.', '월요일에 산에 가요.', '산에서 음식을 안 먹어요.'], correctChoiceId: 'b',
    explanation: '동료들하고 산에 가요: they hike with coworkers from the company club, on Saturdays.',
  }),
]
