import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 4: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter4Roleplays: RoleplayPreset[] = [
  {
    id: 'ch4-r01',
    chapterId: 'ch4',
    titleEn: 'A video call on your day off',
    situationEn: 'It is your day off. A friend from your hometown video-calls you and wants to know what you are doing right now and what you are eating and drinking.',
    agentRole: '고향 친구',
    learnerGoal: '지금 뭐 해요? 저는 지금 빵을 먹어요.',
    focus: '-아요/어요',
  },
]
