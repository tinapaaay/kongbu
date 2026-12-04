import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 2: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter2Roleplays: RoleplayPreset[] = [
  {
    id: 'ch2-r01',
    chapterId: 'ch2',
    titleEn: 'Packing up the shared room',
    situationEn: 'You are moving out of a shared dormitory room. Your roommate holds up items one by one and asks what each one is and whether it is yours.',
    agentRole: '기숙사 룸메이트',
    learnerGoal: '물건 이름을 말합니다. 제 물건이에요. 제 물건이 아니에요.',
    focus: '이/가 아니에요',
  },
]
