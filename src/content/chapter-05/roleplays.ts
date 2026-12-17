import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 5: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter5Roleplays: RoleplayPreset[] = [
  {
    id: 'ch5-r01',
    chapterId: 'ch5',
    titleEn: 'Monday morning at work',
    situationEn: 'It is Monday morning. A friendly coworker asks what you did over the weekend and when your day off is this month. Tell them what you did and give a date.',
    agentRole: '같은 회사 동료',
    learnerGoal: '주말에 쉬었어요. 다음 주 금요일에 쉬어요.',
    focus: '-았/었-',
  },
]
