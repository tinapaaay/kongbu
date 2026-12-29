import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 34 (preventing workplace harassment, issue #21). Original scripts;
 * none reuse the book's dialogues or its listening items. Read aloud by the device's own Korean voice. All draft.
 */
const l = listeningMaker('ch34')

export const chapter34Listening: ListeningItem[] = [
  l({
    id: 'ch34-l001', conceptId: 'grammar.deondeyo',
    promptEn: 'Listen. What does the woman say about the movie?',
    script: [{ speaker: 'man', ko: '어제 그 영화 봤어요?' }, { speaker: 'woman', ko: '네, 좀 길지만 재미있던데요.' }],
    scriptEn: 'Man: Did you watch that movie yesterday? Woman: Yes, it was a bit long, but it was fun.',
    choices: ['짧고 재미있었어요.', '길지만 재미있었어요.', '길고 재미없었어요.', '아직 안 봤어요.'], correctChoiceId: 'b',
    explanation: '좀 길지만 재미있던데요: long, but fun.',
  }),
  l({
    id: 'ch34-l002', conceptId: 'grammar.dago-hada',
    promptEn: 'Listen. What did the group leader say?',
    script: [{ speaker: 'woman', ko: '반장님이 뭐라고 하셨어요?' }, { speaker: 'man', ko: '내일은 여덟 시에 시작한다고 하셨어요.' }],
    scriptEn: 'Woman: What did the group leader say? Man: He said that we start at 8 tomorrow.',
    choices: ['내일은 쉬어요.', '내일은 일곱 시에 끝나요.', '내일은 여덟 시에 시작해요.', '오늘은 여덟 시에 시작해요.'], correctChoiceId: 'c',
    explanation: '내일은 여덟 시에 시작한다고 하셨어요: work starts at eight tomorrow.',
  }),
  l({
    id: 'ch34-l003', conceptId: 'vocabulary.sexual-harassment',
    promptEn: 'Listen. Why was the woman upset?',
    script: [{ speaker: 'man', ko: '아까 회의 시간에 왜 나갔어요?' }, { speaker: 'woman', ko: '과장님이 제 몸에 대해서 농담을 해서 불쾌했어요.' }],
    scriptEn: 'Man: Why did you leave during the meeting earlier? Woman: The manager made a joke about my body, and it made me uncomfortable.',
    choices: ['회의가 너무 길어서', '몸이 아파서', '회의에 늦어서', '불쾌한 농담을 들어서'], correctChoiceId: 'd',
    explanation: '제 몸에 대해서 농담을 해서 불쾌했어요: the joke made her uncomfortable.',
  }),
  l({
    id: 'ch34-l004', conceptId: 'vocabulary.harassment-response',
    promptEn: 'Listen. Where will the man go with the woman?',
    script: [{ speaker: 'woman', ko: '신고하고 싶은데 어디로 가야 돼요?' }, { speaker: 'man', ko: '3층 상담실로 가면 돼요. 저하고 같이 가요.' }],
    scriptEn: 'Woman: I want to report it, but where should I go? Man: You can go to the counseling office on the 3rd floor. Let’s go together.',
    choices: ['상담실', '병원', '경찰서', '휴게실'], correctChoiceId: 'a',
    explanation: '3층 상담실로 가면 돼요: they will go to the counseling office.',
  }),
  l({
    id: 'ch34-l005', conceptId: 'vocabulary.sexual-harassment',
    promptEn: 'Listen to the woman. Choose the best reply.',
    script: [{ speaker: 'woman', ko: '그런 농담은 하지 마세요. 불쾌해요.' }],
    scriptEn: 'Please don’t make jokes like that. It makes me uncomfortable.',
    choices: ['네, 재미있지요?', '아니요, 안 추워요.', '네, 다음에 또 할게요.', '죄송합니다. 앞으로는 조심하겠습니다.'], correctChoiceId: 'd',
    explanation: 'When someone says your words upset them, apologize and promise to be careful.',
  }),
  l({
    id: 'ch34-l006', conceptId: 'grammar.dago-hada',
    promptEn: 'Listen. Why isn’t Minho coming?',
    script: [{ speaker: 'man', ko: '민호 씨는 안 와요?' }, { speaker: 'woman', ko: '네, 감기에 걸려서 집에서 쉰다고 해요.' }],
    scriptEn: 'Man: Isn’t Minho coming? Woman: No, Minho says they have a cold and are resting at home.',
    choices: ['감기에 걸려서', '일이 많아서', '길이 막혀서', '약속이 있어서'], correctChoiceId: 'a',
    explanation: '감기에 걸려서 집에서 쉰다고 해요: Minho has a cold.',
  }),
  l({
    id: 'ch34-l007', conceptId: 'vocabulary.harassment-response',
    promptEn: 'Listen. What should you do first?',
    script: [{ speaker: 'man', ko: '이런 일을 당하면 뭐부터 해야 돼요?' }, { speaker: 'woman', ko: '먼저 날짜하고 장소를 써 놓으세요. 그다음에 회사에 이야기하세요.' }],
    scriptEn: 'Man: If something like this happens to you, what should you do first? Woman: First, write down the date and the place. Then tell the company.',
    choices: ['회사를 그만둬요.', '날짜와 장소를 써요.', '회사에 이야기해요.', '문자를 지워요.'], correctChoiceId: 'b',
    explanation: '먼저 날짜하고 장소를 써 놓으세요: write down the date and place first.',
  }),
  l({
    id: 'ch34-l008', conceptId: 'culture.workplace-harassment',
    promptEn: 'Listen. When is the training?',
    script: [{ speaker: 'woman', ko: '성희롱 예방 교육이 언제예요?' }, { speaker: 'man', ko: '수요일 오후 세 시예요. 모두 들어야 돼요.' }],
    scriptEn: 'Woman: When is the sexual harassment prevention training? Man: It’s Wednesday at 3 p.m. Everyone has to attend.',
    choices: ['수요일 오전 세 시', '목요일 오후 세 시', '수요일 오후 세 시', '수요일 오후 네 시'], correctChoiceId: 'c',
    explanation: '수요일 오후 세 시예요: Wednesday at 3 p.m.',
  }),
]
