import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 1: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter1Roleplays: RoleplayPreset[] = [
  {
    id: 'ch1-r01',
    chapterId: 'ch1',
    titleEn: 'First day at work',
    situationEn: 'It is your first morning at a new factory. The team leader asks your name and where you are from.',
    agentRole: '공장 반장님',
    learnerGoal: '외국인 근로자입니다. 이름과 나라를 소개합니다.',
    focus: '입니다, 입니까?',
  },
]
