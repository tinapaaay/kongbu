import type { ChapterContent } from '../schemas'
import { chapter9Drills } from './drills'
import { chapter9Lesson } from './lesson'
import { chapter9Listening } from './listening'
import { chapter9Questions } from './questions'
import { chapter9Roleplays } from './roleplays'

/** Draft Chapter 9 content, discovered automatically and loaded on demand. */
export const chapterContent: ChapterContent = { lesson: chapter9Lesson, questions: chapter9Questions, drills: chapter9Drills, roleplays: chapter9Roleplays, listening: chapter9Listening }
