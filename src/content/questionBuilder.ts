import type { ChapterId, ChoiceId, Drill, ListeningItem, Question } from './schemas'

/*
  Shared by every chapter's questions.ts, so all chapters build questions the same way.
  Only chapter files import this; it holds no study content itself.
*/

/** A question as a chapter writes it: four plain strings for choices, and the shared fields left out. */
export type QuestionInput = Omit<Question, 'choices' | 'source' | 'reviewStatus' | 'chapterId'> & {
  reviewStatus?: Question['reviewStatus']
  choices: [string, string, string, string]
}

const ids: ChoiceId[] = ['a', 'b', 'c', 'd']

/** Standard EPS-TOPIK instructions, written once so every chapter words them identically. */
export const PROMPTS = {
  blank: '빈칸에 들어갈 가장 알맞은 것을 고르십시오.',
  correctSentence: '다음 중 맞는 문장을 고르십시오.',
  readMatch: '다음 글을 읽고 내용과 같은 것을 고르십시오.',
} as const

/**
 * Returns a function that fills in the fields every question in one chapter shares
 * and turns four strings into choices a–d. Questions are original and start as drafts.
 */
export function questionMaker(chapterId: ChapterId): (input: QuestionInput) => Question {
  return (input) => ({
    ...input,
    chapterId,
    choices: input.choices.map((text, i) => ({ id: ids[i], text })),
    source: 'original',
    reviewStatus: input.reviewStatus ?? 'draft',
  })
}

/** A drill as a chapter writes it: the shared fields are filled in by drillMaker. */
export type DrillInput = Omit<Drill, 'chapterId' | 'source' | 'reviewStatus' | 'wrong'> & {
  reviewStatus?: Drill['reviewStatus']
  wrong: [string, string, string]
}

/** Like questionMaker, for form drills: fills in the chapter, marks them original, and starts them as drafts. */
export function drillMaker(chapterId: ChapterId): (input: DrillInput) => Drill {
  return (input) => ({ ...input, chapterId, source: 'original', reviewStatus: input.reviewStatus ?? 'draft' })
}

/** A listening item as a chapter writes it: four plain strings for choices; drillMaker-style shared fields left out. */
export type ListeningInput = Omit<ListeningItem, 'chapterId' | 'choices' | 'audio' | 'source' | 'reviewStatus'> & {
  reviewStatus?: ListeningItem['reviewStatus']
  choices: [string, string, string, string]
}

/** Every listening item so far is read by the device's own Korean voice (ADR-003): nothing is recorded or redistributed. */
export const DEVICE_SPEECH_AUDIO = {
  source: 'device-speech',
  licence: 'No recording. The original script is read aloud on the learner’s own device by its built-in Korean voice.',
} as const

/** Like questionMaker, for listening items: fills in the chapter and audio record, marks them original, starts them as drafts. */
export function listeningMaker(chapterId: ChapterId): (input: ListeningInput) => ListeningItem {
  return (input) => ({
    ...input,
    chapterId,
    choices: input.choices.map((text, i) => ({ id: ids[i], text })),
    audio: DEVICE_SPEECH_AUDIO,
    source: 'original',
    reviewStatus: input.reviewStatus ?? 'draft',
  })
}
