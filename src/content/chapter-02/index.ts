import type { ChapterContent } from '../schemas'
import { chapter2Drills } from './drills'
import { chapter2Lesson } from './lesson'
import { chapter2Listening } from './listening'
import { chapter2Questions } from './questions'
import { chapter2Roleplays } from './roleplays'

/** Draft Chapter 2 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter2Lesson, questions: chapter2Questions, drills: chapter2Drills, roleplays: chapter2Roleplays, listening: chapter2Listening }
