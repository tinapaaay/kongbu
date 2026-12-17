import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 9: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter9Roleplays: RoleplayPreset[] = [
  {
    id: 'ch9-r01',
    chapterId: 'ch9',
    titleEn: 'Lunch break: order for your team',
    situationEn: 'You and two coworkers sit down at a small restaurant near the factory. The server comes to your table. Order for everyone with 주세요, say how many of each dish, and ask for anything else the table needs.',
    agentRole: '식당 점원',
    learnerGoal: '김치찌개 두 그릇하고 불고기 한 접시 주세요.',
    focus: '주세요',
  },
]
