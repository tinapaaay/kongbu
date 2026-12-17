import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 14: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter14Roleplays: RoleplayPreset[] = [
  {
    id: 'ch14-r01',
    chapterId: 'ch14',
    titleEn: 'Showing a new coworker the way',
    situationEn: 'A new coworker is lost near the company. You know the area and explain how to get to the restaurant.',
    agentRole: '길을 모르는 신입 직원',
    learnerGoal: '회사 근처를 잘 아는 직원. 식당에 가는 길을 알려 줘요.',
    focus: '(으)로 (방향)',
  },
]
