import { PROMPTS, questionMaker } from '../questionBuilder'
import type { Question } from '../schemas'

/** Original Chapter 18 practice. All items remain draft pending human review. */
const q = questionMaker('ch18')
const BLANK = PROMPTS.blank
const READ_MATCH = PROMPTS.readMatch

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
    id: 'ch18-q002', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '“often”의 뜻에 알맞은 말을 고르십시오.',
    choices: ['주로', '자주', '실내', '실외'], correctChoiceId: 'b',
    explanation: '자주 describes how frequently something happens. 주로 means mainly; 실내 and 실외 refer to indoor and outdoor settings.',
  }),
  q({
    id: 'ch18-q003', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '“실외”의 반대말을 고르십시오.',
    choices: ['주로', '취미', '실내', '인터넷'], correctChoiceId: 'c',
    explanation: '실내 means indoors, the opposite of 실외, outdoors. The other words mean mainly, hobby, and internet.',
  }),
  q({
    id: 'ch18-q004', reviewStatus: 'draft', conceptId: 'vocabulary.hobby-activities', format: 'vocabulary', difficulty: 1,
    prompt: '이 사람은 무엇을 하려고 해요?',
    context: { kind: 'sentence', text: '오늘 저녁에 노래방에 갈 거예요. 친구하고 노래를 할 거예요.' },
    choices: ['여행하다', '낚시하다', '사진을 찍다', '노래하다'], correctChoiceId: 'd',
    explanation: 'The plan is to sing with a friend at a karaoke room. 노래하다 names that activity; the text does not describe travel, fishing, or photography.',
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
    prompt: '“mainly”의 뜻에 알맞은 말을 고르십시오.',
    choices: ['자주', '주로', '실내', '실외'], correctChoiceId: 'b',
    explanation: '주로 identifies what someone does mainly or primarily. It does not by itself tell you how often the activity happens.',
  }),
  // Naming an activity with -는 것: six questions.
  q({
    id: 'ch18-q007', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '동생이 피아노를 배워요. 피아노 (          )이 아직 어려워요.' },
    choices: ['치으는 것', '치느 것', '치는 것', '치는으 것'], correctChoiceId: 'c',
    explanation: 'After the vowel-final stem 치-, attach 는 directly. The resulting activity phrase is the subject of 어려워요; no 으 is needed.',
  }),
  q({
    id: 'ch18-q008', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '노래 (          )이 힘들어요. 옆방이 너무 시끄러워요.' },
    choices: ['들는 것', '듣으는 것', '듣느 것', '듣는 것'], correctChoiceId: 'd',
    explanation: 'The ending begins with ㄴ, so keep the stem 듣- and add 는 without 으. The next room’s noise makes listening difficult.',
  }),
  q({
    id: 'ch18-q009', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '의자 (          )은 제 일이에요. 회사에서 의자를 만들어요.' },
    choices: ['만드는 것', '만들는 것', '만드으는 것', '만드느 것'], correctChoiceId: 'a',
    explanation: 'A ㄹ-final stem loses ㄹ before 는. The activity phrase, followed by 은, introduces the speaker’s job of making chairs.',
  }),
  q({
    id: 'ch18-q010', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '밖에 비가 와요. 오늘은 아이하고 집에서 (          )이 좋아요.' },
    choices: ['놀는 것', '노는 것', '노으는 것', '노느 것'], correctChoiceId: 'b',
    explanation: 'Remove the final ㄹ of 놀- before adding 는. The subject phrase refers to playing at home with a child on a rainy day.',
  }),
  q({
    id: 'ch18-q011', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: '“제 일은 가방을 파는 것이에요.”와 뜻이 같은 문장을 고르십시오.',
    choices: ['제 일은 가방을 사는 거예요.', '제 취미는 가방을 파는 거예요.', '제 일은 가방을 파는 거예요.', '제 일은 가방을 파는 게 아니에요.'], correctChoiceId: 'c',
    explanation: '것이에요 contracts to 거예요 while preserving the statement that selling bags is the speaker’s job. Buying, a hobby, and a negative statement each change that meaning.',
  }),
  q({
    id: 'ch18-q012', reviewStatus: 'draft', conceptId: 'grammar.neun-geot', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '비가 와서 오늘은 집에서 쉬어요. 밖에서 (          )은 내일 할 거예요.' },
    choices: ['사진 찍으는 것', '사진 찍느 것', '사진 찍는으 것', '사진 찍는 것'], correctChoiceId: 'd',
    explanation: 'Attach 는 directly to 찍-. The noun phrase names the outdoor activity the speaker is postponing until tomorrow because of rain.',
  }),
  // Sports and their usual verbs: six questions.
  q({
    id: 'ch18-q013', reviewStatus: 'draft', conceptId: 'vocabulary.sports-actions', format: 'sentence-completion', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '일요일에 운동장에서 축구를 (          ).' },
    choices: ['해요', '타요', '입어요', '마셔요'], correctChoiceId: 'a',
    explanation: '축구 takes 하다 when naming the sport you play. Riding, wearing, and drinking do not express playing soccer.',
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
    choices: ['타요', '마셔요', '쳐요', '불러요'], correctChoiceId: 'c',
    explanation: '치다 is the usual verb for bowling. The other choices mean ride, drink, and call or sing; none expresses playing this sport.',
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
    choices: ['A club for people with a shared interest', 'A place to buy train tickets', 'A room booked for a trip', 'Clothes worn for exercise'], correctChoiceId: 'a',
    explanation: 'A 동호회 connects people through an interest such as a hobby or sport. It is a group, rather than a ticket office, a room, or clothing.',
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
    choices: ['조깅하을까요', '조깅할가요', '조깅할까요', '조깅하ㄹ까요'], correctChoiceId: 'c',
    explanation: 'The stem ends in the vowel 하. Attach ㄹ as its final consonant, followed by 까요, to suggest jogging together.',
  }),
  q({
    id: 'ch18-q020', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 1,
    prompt: BLANK, context: { kind: 'sentence', text: '자전거를 팔려고 해요. 먼저 자전거 사진을 (          )?' },
    choices: ['찍ㄹ까요', '찍으을까요', '찍을가요', '찍을까요'], correctChoiceId: 'd',
    explanation: '찍- ends in a consonant other than ㄹ, so the suggestion ending needs 을 before 까요. The speaker proposes taking a photo before selling a bicycle.',
  }),
  q({
    id: 'ch18-q021', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '방이 너무 더워요. 제가 창문을 (          )?' },
    choices: ['열까요', '열을까요', '여를까요', '열으을까요'], correctChoiceId: 'a',
    explanation: '열- already ends in ㄹ. Keep that consonant and attach 까요 without 을; 제가 makes this an offer to open the window.',
  }),
  q({
    id: 'ch18-q022', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '시간이 조금 있어요. 한국어 책을 함께 (          )?' },
    choices: ['읽ㄹ까요', '읽을까요', '읽으을까요', '읽을가요'], correctChoiceId: 'b',
    explanation: 'The final consonant cluster of 읽- requires 을 before 까요. Having a little time provides a reason to suggest reading together.',
  }),
  q({
    id: 'ch18-q023', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '밖에 비가 와요. 집에서 같이 (          )?' },
    choices: ['놀을까요', '놀으을까요', '놀까요', '노을까요'], correctChoiceId: 'c',
    explanation: 'A ㄹ-final stem keeps its ㄹ before 까요. The suggestion is to spend time together at home rather than go out in the rain.',
  }),
  q({
    id: 'ch18-q024', reviewStatus: 'draft', conceptId: 'grammar.eul-kkayo-suggestion', format: 'grammar', difficulty: 2,
    prompt: BLANK, context: { kind: 'sentence', text: '기타 동호회에 자리가 있어요. 우리도 기타를 (          )?' },
    choices: ['배우을까요', '배워ㄹ까요', '배울가요', '배울까요'], correctChoiceId: 'd',
    explanation: '배우- ends in a vowel, so ㄹ attaches directly to the last syllable before 까요. The speaker invites the other person to learn too.',
  }),
  // Culture: a factual check on the original note and a fictional leisure notice.
  q({
    id: 'ch18-q025', reviewStatus: 'draft', conceptId: 'culture.leisure-in-korea', format: 'reading', difficulty: 2,
    prompt: 'Which pair appears as group-sport examples in this chapter’s culture note?',
    choices: ['파크골프 / 풋살', '호텔 / 민박', '기타 / 피아노', '스키 / 자전거'], correctChoiceId: 'a',
    explanation: 'The culture note names park golf and futsal as group-sport examples. It does not claim that everyone in Korea plays them or give current facility availability.',
  }),
  q({
    id: 'ch18-q026', reviewStatus: 'draft', conceptId: 'culture.leisure-in-korea', format: 'reading', difficulty: 2,
    prompt: READ_MATCH,
    context: { kind: 'passage', text: '퇴근 후에 친구하고 공원을 걸어요. 비가 올 때는 집에서 텔레비전을 봐요. 저는 두 가지 활동을 좋아해요.' },
    choices: ['비가 올 때 밖에서 걸어요.', '산책하고 텔레비전 보는 것을 좋아해요.', '공원에서 텔레비전을 봐요.', '집에서 친구하고 축구를 해요.'], correctChoiceId: 'b',
    explanation: 'The writer enjoys both walking and watching television, illustrating active and quiet leisure. Rain means staying home to watch; the text does not put a television in the park or soccer at home.',
  }),
]
