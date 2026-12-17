import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 13: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter13Roleplays: RoleplayPreset[] = [
  {
    id: 'ch13-r01',
    chapterId: 'ch13',
    titleEn: 'Weekend plans',
    situationEn: 'It is Friday after work. A coworker asks what you will do this weekend.',
    agentRole: '회사 동료',
    learnerGoal: '이번 주말 계획을 이야기해요. 못 하는 일도 이유와 같이 말해요.',
    focus: '-(으)ㄹ 거예요',
  },
]
