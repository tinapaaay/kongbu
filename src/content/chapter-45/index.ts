import type { ChapterContent } from '../schemas'
import { chapter45Lesson } from './lesson'
import { chapter45Questions } from './questions'
import { chapter45Drills } from './drills'
import { chapter45Listening } from './listening'
import { chapter45Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter45Lesson, questions: chapter45Questions, drills: chapter45Drills, roleplays: chapter45Roleplays, listening: chapter45Listening }
