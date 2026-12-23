import type { Lesson } from '../schemas'

/** Original draft content; pending Korean teacher review. */
export const chapter19Lesson: Lesson = {
  chapterId: 'ch19',
  objectives: [
    {
      ko: '음식의 맛을 설명해요.',
      en: 'Describe how food tastes.'
    },
    {
      ko: '재료와 조리법을 이야기해요.',
      en: 'Talk about ingredients and cooking methods.'
    },
    {
      ko: '새로운 것을 해 보라고 말해요.',
      en: 'Encourage someone to try something new.'
    }
  ],
  vocabulary: [
    {
      titleKo: '음식의 맛',
      titleEn: 'Taste of Food',
      conceptId: 'vocabulary.food-tastes',
      textbookRef: {
        volume: 1,
        page: 231
      },
      items: [
        {
          ko: '맛이 좋다',
          en: 'to be tasty'
        },
        {
          ko: '맵다',
          en: 'to be spicy'
        },
        {
          ko: '달다',
          en: 'to be sweet'
        },
        {
          ko: '짜다',
          en: 'to be salty'
        },
        {
          ko: '싱겁다',
          en: 'to be bland'
        },
        {
          ko: '쓰다',
          en: 'to be bitter'
        },
        {
          ko: '시다',
          en: 'to be sour'
        },
        {
          ko: '고소하다',
          en: 'to be nutty'
        }
      ]
    },
    {
      titleKo: '함께 익힐 말',
      titleEn: 'More words',
      conceptId: 'vocabulary.food-tastes',
      textbookRef: {
        volume: 1,
        page: 231
      },
      items: [
        {
          ko: '레몬',
          en: 'lemon'
        },
        {
          ko: '한번',
          en: 'once'
        },
        {
          ko: '요리법',
          en: 'cooking method'
        },
        {
          ko: '요리 교실',
          en: 'cooking class'
        },
        {
          ko: '다니다',
          en: 'to attend'
        },
        {
          ko: '떡볶이',
          en: 'tteokbokki'
        }
      ]
    },
    {
      titleKo: '재료',
      titleEn: 'Ingredients',
      conceptId: 'vocabulary.cooking-methods',
      textbookRef: {
        volume: 1,
        page: 234
      },
      items: [
        {
          ko: '재료',
          en: 'ingredient'
        },
        {
          ko: '고기',
          en: 'meat'
        },
        {
          ko: '생선',
          en: 'fish'
        },
        {
          ko: '소고기',
          en: 'beef'
        },
        {
          ko: '돼지고기',
          en: 'pork'
        },
        {
          ko: '닭고기',
          en: 'chicken'
        },
        {
          ko: '채소',
          en: 'vegetables'
        },
        {
          ko: '파',
          en: 'green onion'
        },
        {
          ko: '양파',
          en: 'onion'
        },
        {
          ko: '마늘',
          en: 'garlic'
        },
        {
          ko: '당근',
          en: 'carrot'
        },
        {
          ko: '양념',
          en: 'seasonings'
        },
        {
          ko: '소금',
          en: 'salt'
        },
        {
          ko: '설탕',
          en: 'sugar'
        },
        {
          ko: '후추',
          en: 'pepper'
        },
        {
          ko: '간장',
          en: 'soy sauce'
        }
      ]
    },
    {
      titleKo: '조리법',
      titleEn: 'Cooking methods',
      conceptId: 'vocabulary.cooking-methods',
      textbookRef: {
        volume: 1,
        page: 234
      },
      items: [
        {
          ko: '조리법',
          en: 'cooking method'
        },
        {
          ko: '깎다',
          en: 'to peel'
        },
        {
          ko: '썰다',
          en: 'to slice'
        },
        {
          ko: '끓이다',
          en: 'to boil (in broth)'
        },
        {
          ko: '삶다',
          en: 'to boil (in water)'
        },
        {
          ko: '찌다',
          en: 'to steam'
        },
        {
          ko: '굽다',
          en: 'to grill'
        },
        {
          ko: '볶다',
          en: 'to stir fry'
        },
        {
          ko: '튀기다',
          en: 'to deep fry'
        },
        {
          ko: '만두',
          en: 'dumplings'
        },
        {
          ko: '데우다',
          en: 'to reheat'
        },
        {
          ko: '계란',
          en: 'egg'
        },
        {
          ko: '떡',
          en: 'rice cake'
        }
      ]
    }
  ],
  grammar: [
    {
      conceptId: 'grammar.a-eo-boda-try',
      pattern: '-아/어 보다',
      meaningEn: 'try doing something',
      explanationEn: 'Attach the 아/어 form of an action verb to 보다 to try an action and see how it goes. Use 보세요 to encourage someone to try it.',
      rules: [
        {
          when: 'Last stem vowel is ㅏ or ㅗ',
          form: '-아 보다',
          example: '찾다 → 찾아 보다'
        },
        {
          when: 'Other stem vowels',
          form: '-어 보다',
          example: '입다 → 입어 보다'
        },
        {
          when: '하다 verbs',
          form: '-해 보다',
          example: '연습하다 → 연습해 보다'
        }
      ],
      examples: [
        {
          ko: '이 모자를 써 보세요.',
          en: 'Try wearing this hat.',
          highlight: '써 보세요'
        },
        {
          ko: '다른 길로 걸어 봐요.',
          en: 'Try walking along a different road.',
          highlight: '걸어 봐요'
        },
        {
          ko: '새 양념으로 요리해 보고 싶어요.',
          en: 'I want to try cooking with a new seasoning.',
          highlight: '요리해 보고'
        }
      ],
      notes: [
        '보다 here expresses trying an action, rather than seeing an object.',
        'Normal vowel changes still apply: 굽다 → 구워 보다, 쓰다 → 써 보다.',
        'Use spaced spelling for these drills. 보아요 may contract to 봐요; neither is a wrong-answer alternative to the other.'
      ],
      textbookRef: {
        volume: 1,
        page: 232
      }
    },
    {
      conceptId: 'grammar.a-eoseo-sequence',
      pattern: '-아서/어서 (순차)',
      meaningEn: 'do one action, then a closely connected action',
      explanationEn: 'Join actions when the first leads directly into the second, such as preparing something and using it. This is the sequence meaning; a separate use of the same ending gives a reason.',
      rules: [
        {
          when: 'Last stem vowel is ㅏ or ㅗ',
          form: '-아서',
          example: '사다 → 사서'
        },
        {
          when: 'Other stem vowels',
          form: '-어서',
          example: '씻다 → 씻어서'
        },
        {
          when: '하다 verbs',
          form: '-해서',
          example: '준비하다 → 준비해서'
        }
      ],
      examples: [
        {
          ko: '양파를 씻어서 썰어요.',
          en: 'Wash the onion, then slice it.',
          highlight: '씻어서'
        },
        {
          ko: '도시락을 준비해서 회사에 가져가요.',
          en: 'Prepare a packed lunch and take it to work.',
          highlight: '준비해서'
        },
        {
          ko: '가게에 들러서 우유를 샀어요.',
          en: 'I stopped at a shop and bought milk.',
          highlight: '들러서'
        }
      ],
      notes: [
        'In this sequence pattern, put past or future tense on the final predicate: 씻어서 썰었어요.',
        '-고 can list actions and can also connect actions in order. Not every -고 alternative is wrong.',
        'Normal contractions and irregular stems apply: 오다 → 와서, 만들다 → 만들어서, 굽다 → 구워서.'
      ],
      textbookRef: {
        volume: 1,
        page: 235
      }
    }
  ],
  culture: {
    conceptId: 'culture.special-occasion-food',
    titleKo: '특별한 날 먹는 음식',
    titleEn: 'Food for special occasions',
    paragraphs: [
      'Birthday meals in Korea often include 미역국, seaweed soup. The custom is associated with gratitude to one’s mother; the soup is also traditionally served after childbirth.',
      '삼계탕 is chicken soup associated with 복날, summer days traditionally regarded as especially hot. Common ingredients include ginseng, glutinous rice, garlic, and chestnuts.',
      'At 설날, the Lunar New Year, families commonly share 떡국, rice cake soup, and exchange wishes for the coming year. These are customs rather than rules for every household.'
    ],
    textbookRef: {
      volume: 1,
      page: 237
    }
  }
}
