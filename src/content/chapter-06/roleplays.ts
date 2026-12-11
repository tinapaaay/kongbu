import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 6: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter6Roleplays: RoleplayPreset[] = [
  {
    id: 'ch6-r01',
    chapterId: 'ch6',
    titleEn: 'Your first day: the team leader asks about your routine',
    situationEn: 'It is your first day at a new factory. The team leader asks, in formal Korean, what time you get up, how you come to work and where you eat lunch. Answer in the same formal style.',
    agentRole: '공장 반장님',
    learnerGoal: '저는 여섯 시에 일어납니다. 매점에서 점심을 먹습니다.',
    focus: '-(스)ㅂ니다, -(스)ㅂ니까?',
  },
]
