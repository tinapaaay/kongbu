import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 16: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter16Roleplays: RoleplayPreset[] = [
  {
    id: 'ch16-r01',
    chapterId: 'ch16',
    titleEn: 'Looking for a room',
    situationEn: 'You visit a real estate office near your company to find an affordable one-room.',
    agentRole: '부동산 직원',
    learnerGoal: '회사 근처의 저렴한 원룸을 찾는 외국인 근로자',
    focus: '-고 싶다',
  },
]
