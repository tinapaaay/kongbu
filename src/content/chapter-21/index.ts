import type { ChapterContent } from '../schemas'
import { chapter21Lesson } from './lesson'
import { chapter21Questions } from './questions'
import { chapter21Drills } from './drills'
import { chapter21Listening } from './listening'
import { chapter21Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter21Lesson, questions: chapter21Questions, drills: chapter21Drills, roleplays: chapter21Roleplays, listening: chapter21Listening }
