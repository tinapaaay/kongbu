import { listeningMaker } from '../questionBuilder'
import type { ListeningItem } from '../schemas'

/**
 * Listening practice for Chapter 8 (Family and Friends). Original scripts using only grammar taught through
 * Chapter 8; none reuse the book's dialogues or its p.129 listening items. Read aloud by the device's own Korean
 * voice. All draft.
 */
const l = listeningMaker('ch8')

export const chapter8Listening: ListeningItem[] = [
  l({
    id: 'ch8-l001', conceptId: 'vocabulary.family-members',
    promptEn: 'Listen. Who is in the man’s family, apart from him?',
    script: [{ speaker: 'man', ko: '저는 누나가 있어요. 그리고 남동생이 있어요.' }],
    scriptEn: 'I have an older sister. And I have a younger brother.',
    choices: ['An older sister and a younger brother', 'Two older brothers', 'A younger sister only', 'An older brother and a son'], correctChoiceId: 'a',
    explanation: '누나 is a man’s older sister, and 남동생 is a younger brother.',
  }),
  l({
    id: 'ch8-l002', conceptId: 'grammar.eusi-honorific',
    promptEn: 'Listen. What is the grandmother doing now?',
    script: [{ speaker: 'woman', ko: '할머니께서 지금 방에서 주무세요.' }],
    scriptEn: 'Grandmother is sleeping in her room now.',
    choices: ['Eating', 'Sleeping', 'Talking', 'Working'], correctChoiceId: 'b',
    explanation: '주무세요 is the respectful form of 자다 (to sleep).',
  }),
  l({
    id: 'ch8-l003', conceptId: 'vocabulary.looks',
    promptEn: 'Listen. What does the man’s friend look like?',
    script: [{ speaker: 'man', ko: '제 친구는 키가 작고 머리가 짧아요.' }],
    scriptEn: 'My friend is short and has short hair.',
    choices: ['Tall with long hair', 'Tall with short hair', 'Short with short hair', 'Short with long hair'], correctChoiceId: 'c',
    explanation: '키가 작고 is short (in height), and 머리가 짧아요 is short hair.',
  }),
  l({
    id: 'ch8-l004', conceptId: 'vocabulary.personality',
    promptEn: 'Listen. What is the teacher like?',
    script: [{ speaker: 'woman', ko: '한국어 선생님은 정말 친절하고 재미있어요.' }],
    scriptEn: 'The Korean teacher is really kind and interesting.',
    choices: ['Impatient and smart', 'Calm and diligent', 'Cute and active', 'Kind and interesting'], correctChoiceId: 'd',
    explanation: '친절하다 is kind and 재미있다 is interesting, joined with -고.',
  }),
  l({
    id: 'ch8-l005', conceptId: 'vocabulary.honorific-nouns',
    promptEn: 'Listen. Where is the woman’s father now?',
    script: [
      { speaker: 'man', ko: '아버지께서 지금 댁에 계세요?' },
      { speaker: 'woman', ko: '아니요, 회사에 계세요.' },
    ],
    scriptEn: 'Man: Is your father at home now? Woman: No, he’s at work.',
    choices: ['At home', 'At work', 'In the yard', 'At the market'], correctChoiceId: 'b',
    explanation: '댁 is the respectful word for house, but she says 아니요: he is at 회사 (work).',
  }),
  l({
    id: 'ch8-l006', conceptId: 'grammar.go-and',
    promptEn: 'Listen. What did the woman do first yesterday?',
    script: [{ speaker: 'woman', ko: '어제 창문을 닦고 친구를 만났어요.' }],
    scriptEn: 'Yesterday I wiped the windows and then met a friend.',
    choices: ['She wiped the windows', 'She met a friend', 'She slept', 'She went to work'], correctChoiceId: 'a',
    explanation: '-고 joins actions in order: first 창문을 닦고, then 친구를 만났어요.',
  }),
  l({
    id: 'ch8-l007', conceptId: 'vocabulary.home-and-food-words',
    promptEn: 'Listen. What did the man eat for lunch?',
    script: [{ speaker: 'man', ko: '저는 점심에 피자를 먹었어요. 남동생은 비빔밥을 먹었어요.' }],
    scriptEn: 'I ate pizza for lunch. My younger brother ate bibimbap.',
    choices: ['Bibimbap', 'Bread', 'Rice', 'Pizza'], correctChoiceId: 'd',
    explanation: '저는 … 피자를 먹었어요: he ate pizza. Bibimbap was his younger brother’s.',
  }),
  l({
    id: 'ch8-l008', conceptId: 'grammar.go-and',
    promptEn: 'Listen. What does the man do?',
    script: [{ speaker: 'man', ko: '제 형은 회사원이고 저는 학생이에요.' }],
    scriptEn: 'My older brother is a company employee, and I am a student.',
    choices: ['He’s a police officer', 'He’s a company employee', 'He’s a student', 'He’s a nurse'], correctChoiceId: 'c',
    explanation: '저는 학생이에요: he is a student. 회사원 is his older brother.',
  }),
]
