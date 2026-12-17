import type { ChapterContent } from '../schemas'
import { chapter8Drills } from './drills'
import { chapter8Lesson } from './lesson'
import { chapter8Listening } from './listening'
import { chapter8Questions } from './questions'
import { chapter8Roleplays } from './roleplays'

/** Draft Chapter 8 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter8Lesson, questions: chapter8Questions, drills: chapter8Drills, roleplays: chapter8Roleplays, listening: chapter8Listening }
