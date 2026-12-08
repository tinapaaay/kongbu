import type { ChapterContent } from '../schemas'
import { chapter11Roleplays } from './roleplays'
import { chapter11Drills } from './drills'
import { chapter11Lesson } from './lesson'
import { chapter11Listening } from './listening'
import { chapter11Questions } from './questions'

/**
 * Chapter 11's lesson, questions, and form drills. This file is loaded only when Chapter 11 is needed,
 * so it becomes its own small download instead of part of the main app file.
 * (Its concepts stay in the main file, because every screen shows concept names.)
 */
export const chapterContent: ChapterContent = { lesson: chapter11Lesson, questions: chapter11Questions, drills: chapter11Drills, roleplays: chapter11Roleplays, listening: chapter11Listening }
