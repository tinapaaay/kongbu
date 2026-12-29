import type { ChapterContent } from '../schemas'
import { chapter4Drills } from './drills'
import { chapter4Lesson } from './lesson'
import { chapter4Listening } from './listening'
import { chapter4Questions } from './questions'
import { chapter4Roleplays } from './roleplays'

/** Draft Chapter 4 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter4Lesson, questions: chapter4Questions, drills: chapter4Drills, roleplays: chapter4Roleplays, listening: chapter4Listening }
