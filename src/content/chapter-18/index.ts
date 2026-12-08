import type { ChapterContent } from '../schemas'
import { chapter18Roleplays } from './roleplays'
import { chapter18Drills } from './drills'
import { chapter18Lesson } from './lesson'
import { chapter18Listening } from './listening'
import { chapter18Questions } from './questions'

/** Draft Chapter 18 material, discovered and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter18Lesson, questions: chapter18Questions, drills: chapter18Drills, roleplays: chapter18Roleplays, listening: chapter18Listening }
