import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 15: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter15Roleplays: RoleplayPreset[] = [
  {
    id: 'ch15-r01',
    chapterId: 'ch15',
    titleEn: 'Finding a friend in the park',
    situationEn: 'You lost your friend in a crowded park. A park guard helps you look, so you describe your friend’s clothes.',
    agentRole: '공원 경비원',
    learnerGoal: '공원에서 친구를 잃어버렸어요. 친구가 입고 있는 옷과 신발을 설명해요.',
    focus: '-고 있다 (상태)',
  },
]
