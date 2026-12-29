import type { ChapterContent } from '../schemas'
import { chapter42Lesson } from './lesson'
import { chapter42Questions } from './questions'
import { chapter42Drills } from './drills'
import { chapter42Listening } from './listening'
import { chapter42Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter42Lesson, questions: chapter42Questions, drills: chapter42Drills, roleplays: chapter42Roleplays, listening: chapter42Listening }
