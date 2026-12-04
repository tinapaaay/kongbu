import type { RoleplayPreset } from '../schemas'

/**
 * Ready-made AI role-play for Chapter 18: an original situation (not a book dialogue), with the tutor's role,
 * your goal in Korean, and one of this chapter's grammar points as the focus. Choosing it sends nothing.
 */
export const chapter18Roleplays: RoleplayPreset[] = [
  {
    id: 'ch18-r01',
    chapterId: 'ch18',
    titleEn: 'Joining a photo club',
    situationEn: 'Your company has a photography club. You talk to a member about your hobbies and suggest going out together.',
    agentRole: '사진 동호회 회원',
    learnerGoal: '회사 사진 동호회에 들어가고 싶어요. 내 취미를 말해요. 그리고 주말에 같이 사진을 찍어요.',
    focus: '-(으)ㄹ까요?',
  },
]
