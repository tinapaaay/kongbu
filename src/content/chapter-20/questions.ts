import type { Question } from '../schemas'
import { questionMaker, PROMPTS } from '../questionBuilder'
const make = questionMaker('ch20')

/** Original draft practice; pending teacher review. */
export const chapter20Questions: Question[] = [
make({
  id: 'ch20-q001',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“홈페이지”의 뜻을 고르십시오.',
  choices: [
    'homepage',
    'password',
    'emoticon',
    'message'
  ],
  correctChoiceId: 'a',
  explanation: '홈페이지 means homepage, rather than a password or message.'
}),
make({
  id: 'ch20-q002',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“회원 탈퇴”의 뜻을 고르십시오.',
  choices: [
    'sign up',
    'delete one’s account',
    'log in',
    'search'
  ],
  correctChoiceId: 'b',
  explanation: '회원 탈퇴 means deleting an account. Logging out alone does not delete it.'
}),
make({
  id: 'ch20-q003',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“비밀번호”의 뜻을 고르십시오.',
  choices: [
    'website',
    'post',
    'password',
    'video chat'
  ],
  correctChoiceId: 'c',
  explanation: '비밀번호 is a password; 아이디 is the account ID.'
}),
make({
  id: 'ch20-q004',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'sentence-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '채팅',
    '로그아웃',
    '회원 탈퇴',
    '검색'
  ],
  correctChoiceId: 'd',
  explanation: '검색 means a search for information, here to look up an unfamiliar word.',
  context: {
    kind: 'sentence',
    text: '이 단어를 몰라요. 인터넷에서 (          )을 할래요.'
  }
}),
make({
  id: 'ch20-q005',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“로그인”의 뜻을 고르십시오.',
  choices: [
    'log in',
    'log out',
    'to save',
    'to download'
  ],
  correctChoiceId: 'a',
  explanation: '로그인 means logging in to an account. 로그아웃 means logging out.'
}),
make({
  id: 'ch20-q006',
  conceptId: 'vocabulary.internet-use',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '민수 씨는 이메일을 받았습니다.',
    '민수 씨는 이메일을 보냈습니다.',
    '민수 씨는 회원 탈퇴를 했습니다.',
    '민수 씨는 비밀번호를 바꿨습니다.'
  ],
  correctChoiceId: 'b',
  explanation: 'Minsu sent the schedule by email. The passage does not say he received an email.',
  context: {
    kind: 'passage',
    text: '민수 씨는 내일 일정을 이메일로 보냈습니다. 동료가 그 이메일을 읽었습니다.'
  }
}),
make({
  id: 'ch20-q007',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '찾아고 있어요',
    '찾으고 있어요',
    '찾고 있어요',
    '찾을고 있어요'
  ],
  correctChoiceId: 'c',
  explanation: 'Remove 다 and add 고 있어요 directly to 찾: 찾고 있어요.',
  context: {
    kind: 'sentence',
    text: '지금 인터넷에서 회사 주소를 (          ).'
  }
}),
make({
  id: 'ch20-q008',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '읽으고 있어요',
    '읽어고 있어요',
    '읽을고 있어요',
    '읽고 있어요'
  ],
  correctChoiceId: 'd',
  explanation: 'The consonant-ending stem 읽 takes 고 있어요 without an extra vowel.',
  context: {
    kind: 'sentence',
    text: '지금 화면에 있는 안내문을 (          ).'
  }
}),
make({
  id: 'ch20-q009',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '듣고 있어요',
    '들고 있어요',
    '들으고 있어요',
    '들어고 있어요'
  ],
  correctChoiceId: 'a',
  explanation: '듣다 keeps ㄷ before 고. 들고 있어요 means holding something, not listening.',
  context: {
    kind: 'sentence',
    text: '지금 이어폰으로 노래를 (          ).'
  }
}),
make({
  id: 'ch20-q010',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '저장해고 있어요',
    '저장하고 있어요',
    '저장하으고 있어요',
    '저장할고 있어요'
  ],
  correctChoiceId: 'b',
  explanation: '저장하다 becomes 저장하고 있어요 to describe saving in progress.',
  context: {
    kind: 'sentence',
    text: '잠깐만요. 지금 사진을 (          ).'
  }
}),
make({
  id: 'ch20-q011',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'dialogue-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '메시지를 쓸래요?',
    '메시지를 쓰세요.',
    '메시지를 쓰고 있어요.',
    '메시지를 썼어요.'
  ],
  correctChoiceId: 'c',
  explanation: 'The question asks about now. 쓰고 있어요 describes writing in progress.',
  context: {
    kind: 'dialogue',
    text: '가: 지금 뭐 하고 있어요?\n나: (          )'
  }
}),
make({
  id: 'ch20-q012',
  conceptId: 'grammar.go-itda-progressive',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '한국어 공부를 모두 끝냈습니다.',
    '한국어를 가르칩니다.',
    '한국어를 배우지 않습니다.',
    '요즘 한국어 공부를 계속합니다.'
  ],
  correctChoiceId: 'd',
  explanation: '배우고 있어요 can describe ongoing learning these days, beyond this exact moment.',
  context: {
    kind: 'passage',
    text: '저는 요즘 한국어를 배우고 있어요. 월요일과 목요일에 수업이 있어요.'
  }
}),
make({
  id: 'ch20-q013',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“저장하다”의 뜻을 고르십시오.',
  choices: [
    'to save',
    'to upload',
    'to teach',
    'to show'
  ],
  correctChoiceId: 'a',
  explanation: '저장하다 means to save, such as saving a photo or file.'
}),
make({
  id: 'ch20-q014',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“댓글을 달다”의 뜻을 고르십시오.',
  choices: [
    'to check a message',
    'to post a comment',
    'to download',
    'to send a message'
  ],
  correctChoiceId: 'b',
  explanation: '댓글을 달다 means posting a comment under a post or other content.'
}),
make({
  id: 'ch20-q015',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“내려받다/다운로드하다”의 뜻을 고르십시오.',
  choices: [
    'to upload',
    'to write',
    'to download',
    'to log out'
  ],
  correctChoiceId: 'c',
  explanation: 'Both 내려받다 and 다운로드하다 mean downloading. Uploading goes in the other direction.'
}),
make({
  id: 'ch20-q016',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“와이파이”의 뜻을 고르십시오.',
  choices: [
    'mobile messenger',
    'emoticon',
    'ID',
    'wifi'
  ],
  correctChoiceId: 'd',
  explanation: '와이파이 is wifi, a wireless network connection.'
}),
make({
  id: 'ch20-q017',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'sentence-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '올렸어요',
    '내려받았어요',
    '읽었어요',
    '샀어요'
  ],
  correctChoiceId: 'a',
  explanation: '올리다 means uploading. SNS에 shows that the photo is being posted there.',
  context: {
    kind: 'sentence',
    text: '제 사진을 친구들에게 보여 주고 싶었어요. 그래서 SNS에 사진을 (          ).'
  }
}),
make({
  id: 'ch20-q018',
  conceptId: 'vocabulary.smartphone-use',
  reviewStatus: 'draft',
  format: 'vocabulary',
  difficulty: 1,
  prompt: '“메시지를 확인하다”의 뜻을 고르십시오.',
  choices: [
    'to send a message',
    'to check a message',
    'to post a comment',
    'to save'
  ],
  correctChoiceId: 'b',
  explanation: '메시지를 확인하다 means checking a message, rather than sending one.'
}),
make({
  id: 'ch20-q019',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '보을래요',
    '보래요',
    '볼래요',
    '보아래요'
  ],
  correctChoiceId: 'c',
  explanation: '보다 ends in a vowel, so add ㄹ래요 to make 볼래요.',
  context: {
    kind: 'sentence',
    text: '저는 오늘 이 동영상을 (          ).'
  }
}),
make({
  id: 'ch20-q020',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '찾래요',
    '찾아래요',
    '찾으래요',
    '찾을래요'
  ],
  correctChoiceId: 'd',
  explanation: '찾 ends in a consonant other than ㄹ, so add 을래요.',
  context: {
    kind: 'sentence',
    text: '저는 인터넷에서 새 일자리를 (          ).'
  }
}),
make({
  id: 'ch20-q021',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '만들래요',
    '만들을래요',
    '만드을래요',
    '만들아래요'
  ],
  correctChoiceId: 'a',
  explanation: '만들 already ends in ㄹ. Keep it and add 래요, without an extra 을.',
  context: {
    kind: 'sentence',
    text: '저는 우리 모임의 웹사이트를 (          ).'
  }
}),
make({
  id: 'ch20-q022',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'grammar',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '듣을래요',
    '들을래요',
    '듣래요',
    '들래요'
  ],
  correctChoiceId: 'b',
  explanation: '듣다 changes ㄷ to ㄹ before the vowel in 을래요: 들을래요.',
  context: {
    kind: 'sentence',
    text: '저는 쉬는 시간에 라디오를 (          ).'
  }
}),
make({
  id: 'ch20-q023',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'dialogue-completion',
  difficulty: 1,
  prompt: PROMPTS.blank,
  choices: [
    '어제 연습했어요.',
    '인터넷이 아니에요.',
    '네, 같이 연습해요.',
    '제 비밀번호예요.'
  ],
  correctChoiceId: 'c',
  explanation: '같이 연습할래요? invites someone to practice. 같이 연습해요 accepts.',
  context: {
    kind: 'dialogue',
    text: '가: 저하고 한국어 발음을 같이 연습할래요?\n나: (          )'
  }
}),
make({
  id: 'ch20-q024',
  conceptId: 'grammar.eul-laeyo-intention',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '지수 씨는 사진을 모두 지웠습니다.',
    '지수 씨는 사진을 찍지 않았습니다.',
    '지수 씨는 사진을 팔고 있습니다.',
    '지수 씨는 사진을 저장하려고 합니다.'
  ],
  correctChoiceId: 'd',
  explanation: '저장할래요 states Jisu’s intention to save the photo, rather than a completed action.',
  context: {
    kind: 'passage',
    text: '지수 씨가 말했어요. “이 사진이 마음에 들어요. 제 스마트폰에 저장할래요.”'
  }
}),
make({
  id: 'ch20-q025',
  conceptId: 'culture.delivery-apps',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '주문 전에 다른 사람의 평가를 봤습니다.',
    '식당 이름을 보지 못했습니다.',
    '앱으로는 메뉴를 볼 수 없었습니다.',
    '음식을 직접 만들었습니다.'
  ],
  correctChoiceId: 'a',
  explanation: 'The person read other users’ reviews before deciding on a menu.',
  context: {
    kind: 'passage',
    text: '저는 배달 앱에서 식당을 골랐습니다. 다른 사람들이 쓴 리뷰를 먼저 읽고 메뉴를 정했습니다.'
  }
}),
make({
  id: 'ch20-q026',
  conceptId: 'culture.delivery-apps',
  reviewStatus: 'draft',
  format: 'reading',
  difficulty: 2,
  prompt: PROMPTS.readMatch,
  choices: [
    '음식이 이미 도착했습니다.',
    '음식이 아직 배달 중은 아닙니다.',
    '주문을 취소했습니다.',
    '음식을 모두 먹었습니다.'
  ],
  correctChoiceId: 'b',
  explanation: 'Preparation is still in progress. The passage explicitly says delivery has not started.',
  context: {
    kind: 'passage',
    text: '배달 앱에 “조리 중”이라고 나와요. 식당에서 지금 음식을 만들고 있어요. 아직 배달은 시작하지 않았어요.'
  }
}),
  make({
    id: 'ch20-q027', conceptId: 'culture.delivery-apps', format: 'sentence-completion', difficulty: 1,
    prompt: PROMPTS.blank,
    context: { kind: 'sentence', text: '이 식당은 (          )가 좋아요. 사람들이 “정말 맛있어요.”라고 썼어요.' },
    choices: ['리뷰', '주소', '전화번호', '날씨'], correctChoiceId: 'a',
    explanation: 'People wrote that the food is good, and that is a review: 리뷰.',
  }),
  make({
    id: 'ch20-q028', conceptId: 'culture.delivery-apps', format: 'reading', difficulty: 2,
    prompt: PROMPTS.readMatch,
    context: { kind: 'passage', text: '어제 저녁에 배달 앱으로 치킨을 시켰습니다. 쿠폰을 써서 이천 원 싸게 샀습니다. 음식은 사십 분 후에 왔습니다. 따뜻하고 맛있었습니다.' },
    choices: ['식당에 가서 먹었습니다.', '쿠폰으로 더 싸게 주문했습니다.', '음식이 한 시간 후에 왔습니다.', '치킨이 차가웠습니다.'], correctChoiceId: 'b',
    explanation: '쿠폰을 써서 이천 원 싸게 샀습니다: the coupon took 2,000 won off.',
  }),
]
