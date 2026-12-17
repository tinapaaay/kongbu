import type { ChapterContent } from '../schemas'
import { chapter5Drills } from './drills'
import { chapter5Lesson } from './lesson'
import { chapter5Listening } from './listening'
import { chapter5Questions } from './questions'
import { chapter5Roleplays } from './roleplays'

/** Draft Chapter 5 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter5Lesson, questions: chapter5Questions, drills: chapter5Drills, roleplays: chapter5Roleplays, listening: chapter5Listening }
