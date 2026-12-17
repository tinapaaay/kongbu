import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 11: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter11Roleplays: RoleplayPreset[] = [
  {
    id: 'ch11-r01',
    chapterId: 'ch11',
    titleEn: 'Sharing dorm chores',
    situationEn: 'You share a dormitory room. This week you and your roommate split the cleaning, laundry and cooking.',
    agentRole: '기숙사 룸메이트',
    learnerGoal: '룸메이트와 이번 주 집안일을 나눠요. 내가 할 일을 말해요.',
    focus: '-(으)ㄹ게요',
  },
]
