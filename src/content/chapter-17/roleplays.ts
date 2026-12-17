import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 17: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter17Roleplays: RoleplayPreset[] = [
  {
    id: 'ch17-r01',
    chapterId: 'ch17',
    titleEn: 'Planning your vacation days',
    situationEn: 'Your team leader asks about your summer vacation so the team can plan the schedule.',
    agentRole: '회사 팀장님',
    learnerGoal: '여름휴가 계획을 이야기하고 휴가 날짜를 정해요.',
    focus: '-(으)려고 하다',
  },
]
