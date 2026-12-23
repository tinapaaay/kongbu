import type { ChapterContent } from '../schemas'
import { chapter23Lesson } from './lesson'
import { chapter23Questions } from './questions'
import { chapter23Drills } from './drills'
import { chapter23Listening } from './listening'
import { chapter23Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter23Lesson, questions: chapter23Questions, drills: chapter23Drills, roleplays: chapter23Roleplays, listening: chapter23Listening }
