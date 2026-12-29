import type { ChapterContent } from '../schemas'
import { chapter3Drills } from './drills'
import { chapter3Lesson } from './lesson'
import { chapter3Listening } from './listening'
import { chapter3Questions } from './questions'
import { chapter3Roleplays } from './roleplays'

/** Draft Chapter 3 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter3Lesson, questions: chapter3Questions, drills: chapter3Drills, roleplays: chapter3Roleplays, listening: chapter3Listening }
