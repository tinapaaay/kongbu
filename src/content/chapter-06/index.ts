import type { ChapterContent } from '../schemas'
import { chapter6Drills } from './drills'
import { chapter6Lesson } from './lesson'
import { chapter6Listening } from './listening'
import { chapter6Questions } from './questions'
import { chapter6Roleplays } from './roleplays'

/** Draft Chapter 6 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter6Lesson, questions: chapter6Questions, drills: chapter6Drills, roleplays: chapter6Roleplays, listening: chapter6Listening }
