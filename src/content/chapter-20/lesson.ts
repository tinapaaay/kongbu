import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter20Lesson: Lesson = {
  chapterId: 'ch20',
  objectives: [
    {
      ko: '인터넷에서 하는 일을 말해요.',
      en: 'Describe activities on the internet.'
    },
    {
      ko: '스마트폰으로 하는 일을 설명해요.',
      en: 'Explain what you do with a smartphone.'
    },
    {
      ko: '하고 싶은 일을 말하고 친구의 생각을 물어요.',
      en: 'State your intentions and ask about a friend’s choices.'
    }
  ],
  vocabulary: [
    {
      titleKo: '인터넷 관련 어휘',
      titleEn: 'Internet',
      conceptId: 'vocabulary.internet-use',
      textbookRef: {
        volume: 1,
        page: 241
      },
      items: [
        {
          ko: '인터넷',
          en: 'internet'
        },
        {
          ko: '웹사이트',
          en: 'website'
        },
        {
          ko: '홈페이지',
          en: 'homepage'
        },
        {
          ko: '블로그',
          en: 'blog'
        },
        {
          ko: '이메일',
          en: 'e-mail'
        },
        {
          ko: '검색',
          en: 'search'
        },
        {
          ko: '채팅',
          en: 'chatting'
        },
        {
          ko: '화상 채팅',
          en: 'video chat'
        },
        {
          ko: '회원 가입/회원 탈퇴',
          en: 'sign up/delete one’s account'
        },
        {
          ko: '아이디/비밀번호',
          en: 'ID/password'
        },
        {
          ko: '로그인/로그아웃',
          en: 'log in/log out'
        },
        {
          ko: '인터넷 카페',
          en: 'internet cafe'
        }
      ]
    },
    {
      titleKo: '함께 익힐 말',
      titleEn: 'More words',
      conceptId: 'vocabulary.internet-use',
      textbookRef: {
        volume: 1,
        page: 241
      },
      items: [
        {
          ko: '글',
          en: 'post'
        },
        {
          ko: '쓰다',
          en: 'to write'
        },
        {
          ko: '보내다',
          en: 'to send'
        }
      ]
    },
    {
      titleKo: '스마트폰 관련 어휘',
      titleEn: 'Smartphones',
      conceptId: 'vocabulary.smartphone-use',
      textbookRef: {
        volume: 1,
        page: 244
      },
      items: [
        {
          ko: '스마트폰',
          en: 'smartphone'
        },
        {
          ko: '애플리케이션(앱)',
          en: 'phone application (app)'
        },
        {
          ko: '에스엔에스(SNS)',
          en: 'social media, social networking service (SNS)'
        },
        {
          ko: '모바일 메신저',
          en: 'mobile messenger'
        },
        {
          ko: '이모티콘',
          en: 'emoticon'
        },
        {
          ko: '와이파이',
          en: 'wifi'
        },
        {
          ko: '메시지를 보내다',
          en: 'to send a message'
        },
        {
          ko: '메시지를 확인하다',
          en: 'to check a message'
        },
        {
          ko: '댓글을 달다',
          en: 'to post a comment'
        },
        {
          ko: '올리다/업로드하다',
          en: 'to upload'
        },
        {
          ko: '내려받다/다운로드하다',
          en: 'to download'
        },
        {
          ko: '저장하다',
          en: 'to save'
        }
      ]
    },
    {
      titleKo: '함께 익힐 말',
      titleEn: 'More words',
      conceptId: 'vocabulary.smartphone-use',
      textbookRef: {
        volume: 1,
        page: 244
      },
      items: [
        {
          ko: '맛집',
          en: 'famous restaurant'
        },
        {
          ko: '가르치다',
          en: 'to teach'
        },
        {
          ko: '보이다',
          en: 'to show'
        },
        {
          ko: '이야기하다',
          en: 'to talk'
        }
      ]
    }
  ],
  grammar: [
    {
      conceptId: 'grammar.go-itda-progressive',
      pattern: '-고 있다',
      meaningEn: 'Be doing something',
      explanationEn: 'Attach -고 있다 to an action verb stem to describe an action in progress. In polite conversation, use -고 있어요. The stem stays unchanged before 고, including in 듣다 and 만들다.',
      rules: [
        {
          when: 'Any action verb stem',
          form: '-고 있어요',
          example: '찾다 → 찾고 있어요'
        },
        {
          when: '하다 verb',
          form: '-하고 있어요',
          example: '저장하다 → 저장하고 있어요'
        }
      ],
      examples: [
        {
          ko: '지금 앱에서 지도를 보고 있어요.',
          en: 'I am looking at a map in the app now.',
          highlight: '보고 있어요'
        },
        {
          ko: '요즘 한국어를 배우고 있어요.',
          en: 'I am learning Korean these days.',
          highlight: '배우고 있어요'
        }
      ],
      notes: [
        'This pattern can also describe an ongoing activity repeated over a period including the present.',
        'Use action verbs for this chapter’s progressive pattern. 인터넷 카페 in the vocabulary list refers to an online community, rather than a physical cafe.'
      ],
      textbookRef: {
        volume: 1,
        page: 242
      }
    },
    {
      conceptId: 'grammar.eul-laeyo-intention',
      pattern: '-(으)ㄹ래요',
      meaningEn: 'I intend to… / Would you like to…?',
      explanationEn: 'State your own choice or ask what the listener wants to do. With 같이, a question can invite someone to join you. This ending suits friendly, informal conversations; choose a more deferential expression when formal respect is needed.',
      rules: [
        {
          when: 'Stem ends in a vowel',
          form: '-ㄹ래요',
          example: '보다 → 볼래요'
        },
        {
          when: 'Stem ends in a consonant other than ㄹ',
          form: '-을래요',
          example: '찾다 → 찾을래요'
        },
        {
          when: 'Stem already ends in ㄹ',
          form: '-래요 (keep the existing ㄹ)',
          example: '놀다 → 놀래요'
        }
      ],
      examples: [
        {
          ko: '저는 이 사진을 저장할래요.',
          en: 'I want to save this photo.',
          highlight: '저장할래요'
        },
        {
          ko: '같이 한국어를 연습할래요?',
          en: 'Would you like to practice Korean together?',
          highlight: '연습할래요'
        }
      ],
      notes: [
        'A statement normally expresses the speaker’s intention; a question asks about the listener’s. This is not a general prediction about another person.',
        'Keep ㄹ in 만들다: 만들래요. In 듣다, ㄷ changes to ㄹ before 을: 들을래요.'
      ],
      textbookRef: {
        volume: 1,
        page: 245
      }
    }
  ],
  culture: {
    conceptId: 'culture.delivery-apps',
    titleKo: '배달 앱',
    titleEn: 'Delivery apps',
    paragraphs: [
      'The textbook introduces food delivery apps as a way to browse restaurants and choose a meal in Korea. Menus, ratings, and customer reviews help someone decide what to order.',
      'Its examples of app features include different payment methods, coupons, and preparation or delivery updates. These are chapter examples rather than a promise that every app or order offers the same features.'
    ],
    textbookRef: {
      volume: 1,
      page: 247
    }
  }
}
