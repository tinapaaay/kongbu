import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 7: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter7Roleplays: RoleplayPreset[] = [
  {
    id: 'ch7-r01',
    chapterId: 'ch7',
    titleEn: 'A video call home: your friend asks about Korea’s weather',
    situationEn: 'A friend from your hometown video-calls you in Korea. They ask what the weather is like, whether it is snowing, and how your Korean study is going. Answer, and use 안 when something is not true.',
    agentRole: '친구',
    learnerGoal: '한국은 지금 겨울이에요. 너무 추워요. 눈은 안 와요.',
    focus: '안',
  },
]
