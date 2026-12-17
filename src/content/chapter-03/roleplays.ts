import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 3: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter3Roleplays: RoleplayPreset[] = [
  {
    id: 'ch3-r01',
    chapterId: 'ch3',
    titleEn: 'First night in the company dorm',
    situationEn: 'You have just moved into the company dormitory. A coworker who has lived there longer shows you around, and you ask what there is and where things are.',
    agentRole: '기숙사에 사는 회사 동료',
    learnerGoal: '세탁기가 있어요? 화장실이 어디에 있어요?',
    focus: '에(장소)',
  },
]
