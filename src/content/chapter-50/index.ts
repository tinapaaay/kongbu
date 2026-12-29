import type { ChapterContent } from '../schemas'
import { chapter50Lesson } from './lesson'
import { chapter50Questions } from './questions'
import { chapter50Drills } from './drills'
import { chapter50Listening } from './listening'
import { chapter50Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter50Lesson, questions: chapter50Questions, drills: chapter50Drills, roleplays: chapter50Roleplays, listening: chapter50Listening }
