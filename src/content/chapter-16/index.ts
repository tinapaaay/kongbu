import type { ChapterContent } from '../schemas'
import { chapter16Roleplays } from './roleplays'
import { chapter16Drills } from './drills'
import { chapter16Lesson } from './lesson'
import { chapter16Listening } from './listening'
import { chapter16Questions } from './questions'

/**
 * Chapter 16's lesson, questions, form drills and listening practice. This file is loaded only when Chapter 16 is needed,
 * so it becomes its own small download instead of part of the main app file.
 * (Its concepts stay in the main file, because every screen shows concept names.)
 */
export const chapterContent: ChapterContent = { lesson: chapter16Lesson, questions: chapter16Questions, drills: chapter16Drills, roleplays: chapter16Roleplays, listening: chapter16Listening }
