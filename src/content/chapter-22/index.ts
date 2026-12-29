import type { ChapterContent } from '../schemas'
import { chapter22Lesson } from './lesson'
import { chapter22Listening } from './listening'
import { chapter22Questions } from './questions'
import { chapter22Drills } from './drills'
import { chapter22Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter22Lesson, questions: chapter22Questions, drills: chapter22Drills, roleplays: chapter22Roleplays, listening: chapter22Listening }
