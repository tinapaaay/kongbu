import type { ChapterContent } from '../schemas'
import { chapter15Roleplays } from './roleplays'
import { chapter15Drills } from './drills'
import { chapter15Lesson } from './lesson'
import { chapter15Listening } from './listening'
import { chapter15Questions } from './questions'

/**
 * Chapter 15's lesson, questions, and form drills. This file is loaded only when Chapter 15 is needed,
 * so it becomes its own small download instead of part of the main app file.
 * (Its concepts stay in the main file, because every screen shows concept names.)
 */
export const chapterContent: ChapterContent = { lesson: chapter15Lesson, questions: chapter15Questions, drills: chapter15Drills, roleplays: chapter15Roleplays, listening: chapter15Listening }
