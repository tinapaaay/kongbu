import type { ChapterContent } from '../schemas'
import { chapter30Lesson } from './lesson'
import { chapter30Questions } from './questions'
import { chapter30Drills } from './drills'
import { chapter30Listening } from './listening'
import { chapter30Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter30Lesson, questions: chapter30Questions, drills: chapter30Drills, roleplays: chapter30Roleplays, listening: chapter30Listening }
