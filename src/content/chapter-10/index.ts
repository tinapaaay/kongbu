import type { ChapterContent } from '../schemas'
import { chapter10Drills } from './drills'
import { chapter10Lesson } from './lesson'
import { chapter10Listening } from './listening'
import { chapter10Questions } from './questions'
import { chapter10Roleplays } from './roleplays'

/** Draft Chapter 10 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter10Lesson, questions: chapter10Questions, drills: chapter10Drills, roleplays: chapter10Roleplays, listening: chapter10Listening }
