import type { ChapterContent } from '../schemas'
import { chapter7Drills } from './drills'
import { chapter7Lesson } from './lesson'
import { chapter7Listening } from './listening'
import { chapter7Questions } from './questions'
import { chapter7Roleplays } from './roleplays'

/** Draft Chapter 7 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter7Lesson, questions: chapter7Questions, drills: chapter7Drills, roleplays: chapter7Roleplays, listening: chapter7Listening }
