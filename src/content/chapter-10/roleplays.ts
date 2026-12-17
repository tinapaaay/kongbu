import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 10: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter10Roleplays: RoleplayPreset[] = [
  {
    id: 'ch10-r01',
    chapterId: 'ch10',
    titleEn: 'Market day: presents for your family back home',
    situationEn: 'Before a trip home, you visit a traditional market to buy presents for your family. React to what you see and to the prices with -네요, then ask the shop owner to do things for you with -아/어 주세요: give a small discount, wrap things up, put them in a bag.',
    agentRole: '가게 사장님',
    learnerGoal: '와, 정말 예쁘네요. 이것 좀 포장해 주세요.',
    focus: '-아/어 주세요',
  },
]
