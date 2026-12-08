import type { ChapterContent } from '../schemas'
import { chapter13Roleplays } from './roleplays'
import { chapter13Drills } from './drills'
import { chapter13Lesson } from './lesson'
import { chapter13Listening } from './listening'
import { chapter13Questions } from './questions'

/**
 * Chapter 13's lesson, questions, and form drills. This file is loaded only when Chapter 13 is needed,
 * so it becomes its own small download instead of part of the main app file.
 * (Its concepts stay in the main file, because every screen shows concept names.)
 */
export const chapterContent: ChapterContent = { lesson: chapter13Lesson, questions: chapter13Questions, drills: chapter13Drills, roleplays: chapter13Roleplays, listening: chapter13Listening }
