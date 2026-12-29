import type { ChapterContent } from '../schemas'
import { chapter60Lesson } from './lesson'
import { chapter60Questions } from './questions'
import { chapter60Drills } from './drills'
import { chapter60Listening } from './listening'
import { chapter60Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter60Lesson, questions: chapter60Questions, drills: chapter60Drills, roleplays: chapter60Roleplays, listening: chapter60Listening }
