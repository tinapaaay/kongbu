import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 12: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter12Roleplays: RoleplayPreset[] = [
  {
    id: 'ch12-r01',
    chapterId: 'ch12',
    titleEn: 'Getting to the market',
    situationEn: 'On Saturday you want to go to a big market in the city. A coworker knows the buses and subway.',
    agentRole: '회사 동료',
    learnerGoal: '토요일에 시장에 가고 싶어요. 무엇으로 가요? 시간은 얼마나 걸려요? 물어봐요.',
    focus: '(으)로 (수단)',
  },
]
