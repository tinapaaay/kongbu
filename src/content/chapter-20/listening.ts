import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 20 (The Internet and Smartphones, issue #21). Original scripts using only grammar taught
 * through Chapter 20; none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice.
 * All draft.
 */
const l = listeningMaker('ch20')

export const chapter20Listening: ListeningItem[] = [
  l({
    id: 'ch20-l001', conceptId: 'vocabulary.internet-use',
    promptEn: 'Listen. What did the woman do on the bank’s homepage?',
    script: [{ speaker: 'woman', ko: '저는 어제 은행 홈페이지에서 회원 가입을 했어요. 아이디하고 비밀번호도 만들었어요.' }],
    scriptEn: 'Yesterday I signed up on the bank’s homepage. I made an ID and a password too.',
    choices: ['로그아웃을 했어요.', '회원 가입을 했어요.', '이메일을 보냈어요.', '회원 탈퇴를 했어요.'], correctChoiceId: 'b',
    explanation: '회원 가입 is signing up. 회원 탈퇴, deleting an account, is the opposite.',
  }),
  l({
    id: 'ch20-l002', conceptId: 'grammar.go-itda-progressive',
    promptEn: 'Listen. What is the man doing now?',
    script: [{ speaker: 'woman', ko: '점심을 먹었어요?' }, { speaker: 'man', ko: '아니요, 아직 못 먹었어요. 지금 고향 친구한테 이메일을 쓰고 있어요.' }],
    scriptEn: 'Woman: Did you eat lunch? Man: No, I haven’t been able to yet. I’m writing an email to a friend back home now.',
    choices: ['점심을 먹고 있어요.', '친구를 만나고 있어요.', '전화를 하고 있어요.', '이메일을 쓰고 있어요.'], correctChoiceId: 'd',
    explanation: '쓰고 있어요 describes an action in progress: he is writing an email. He hasn’t had lunch yet.',
  }),
  l({
    id: 'ch20-l003', conceptId: 'vocabulary.smartphone-use',
    promptEn: 'Listen. What did the woman do with the photo?',
    script: [{ speaker: 'woman', ko: '언니가 메신저로 아기 사진을 보냈어요. 사진이 정말 예뻐서 스마트폰에 저장했어요.' }],
    scriptEn: 'My older sister sent a baby photo by messenger. The photo was so pretty that I saved it on my smartphone.',
    choices: ['스마트폰에 저장했어요.', 'SNS에 올렸어요.', '친구한테 보냈어요.', '사진에 댓글을 달았어요.'], correctChoiceId: 'a',
    explanation: '저장하다 is to save. Her sister sent the photo (보냈어요); the woman saved it.',
  }),
  l({
    id: 'ch20-l004', conceptId: 'grammar.eul-laeyo-intention',
    promptEn: 'Listen. What does the man want to do during the break?',
    script: [{ speaker: 'woman', ko: '쉬는 시간에 커피를 마실래요?' }, { speaker: 'man', ko: '아니요, 저는 이 앱으로 한국어 단어를 공부할래요.' }],
    scriptEn: 'Woman: Would you like to have coffee during the break? Man: No, I want to study Korean words with this app.',
    choices: ['커피를 마셔요.', '음악을 들어요.', '한국어 단어를 공부해요.', '친구한테 전화해요.'], correctChoiceId: 'c',
    explanation: '마실래요? asks what he wants. He says no and states his own choice with 공부할래요.',
  }),
  l({
    id: 'ch20-l005', conceptId: 'grammar.eul-laeyo-intention',
    promptEn: 'Listen to the question. Choose the best reply.',
    script: [{ speaker: 'man', ko: '내일 일이 끝나고 같이 탁구를 칠래요?' }],
    scriptEn: 'Would you like to play table tennis together after work tomorrow?',
    choices: ['네, 어제 탁구를 쳤어요.', '아니요, 탁구가 아니에요.', '탁구를 치고 있어요.', '좋아요. 몇 시에 만날까요?'], correctChoiceId: 'd',
    explanation: '같이 칠래요? invites you to play, so 좋아요 accepts and 몇 시에 만날까요? settles the time.',
  }),
  l({
    id: 'ch20-l006', conceptId: 'grammar.go-itda-progressive',
    promptEn: 'Listen. What is the man doing these days?',
    script: [{ speaker: 'man', ko: '저는 요즘 인터넷으로 컴퓨터 수업을 듣고 있어요. 수업은 화요일하고 금요일에 있어요.' }],
    scriptEn: 'These days I’m taking a computer class online. The class is on Tuesdays and Fridays.',
    choices: ['컴퓨터 수업을 듣고 있어요.', '컴퓨터를 팔고 있어요.', '컴퓨터를 가르치고 있어요.', '컴퓨터 회사에 다니고 있어요.'], correctChoiceId: 'a',
    explanation: 'With 요즘, 듣고 있어요 describes something that continues over a period, not only at this moment. 수업을 듣다 is to take a class.',
  }),
  l({
    id: 'ch20-l007', conceptId: 'culture.delivery-apps',
    promptEn: 'Listen. What does the man say he will use for the order?',
    script: [{ speaker: 'woman', ko: '배달 앱으로 치킨을 주문할까요?' }, { speaker: 'man', ko: '좋아요. 저한테 할인 쿠폰이 있어요. 오늘은 그 쿠폰을 쓸게요.' }],
    scriptEn: 'Woman: Shall we order chicken with a delivery app? Man: Sounds good. I have a discount coupon. I’ll use that coupon today.',
    choices: ['현금', '신용 카드', '할인 쿠폰', '이모티콘'], correctChoiceId: 'c',
    explanation: '할인 쿠폰 is a discount coupon. Some delivery apps offer them, though not for every order.',
  }),
  l({
    id: 'ch20-l008', conceptId: 'vocabulary.smartphone-use',
    promptEn: 'Listen. What will the woman do at home?',
    script: [{ speaker: 'woman', ko: '여기에는 와이파이가 없어요. 그래서 집에 가서 앱을 다운로드할 거예요.' }],
    scriptEn: 'There’s no wifi here. So I’ll go home and download the app.',
    choices: ['메시지를 확인해요.', '앱을 내려받아요.', '사진을 올려요.', '댓글을 달아요.'], correctChoiceId: 'b',
    explanation: '다운로드하다 and 내려받다 both mean to download. 올리다 goes the other way: to upload.',
  }),
]
