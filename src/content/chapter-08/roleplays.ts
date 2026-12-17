import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 8: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter8Roleplays: RoleplayPreset[] = [
  {
    id: 'ch8-r01',
    chapterId: 'ch8',
    titleEn: 'Break time: a coworker asks about your family',
    situationEn: 'During a break, an older Korean coworker asks about your family back home: who they are, where they are and what they are like. Talk about your parents and grandparents with respect (-(으)시-), and describe your brothers and sisters.',
    agentRole: '회사 선배',
    learnerGoal: '어머니께서는 친절하세요. 형은 키가 크고 재미있어요.',
    focus: '-(으)시-',
  },
]
