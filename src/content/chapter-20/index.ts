import type { ChapterContent } from '../schemas'
import { chapter20Lesson } from './lesson'
import { chapter20Questions } from './questions'
import { chapter20Drills } from './drills'
import { chapter20Listening } from './listening'
import { chapter20Roleplays } from './roleplays'

export const chapterContent: ChapterContent = { lesson: chapter20Lesson, questions: chapter20Questions, drills: chapter20Drills, roleplays: chapter20Roleplays, listening: chapter20Listening }
