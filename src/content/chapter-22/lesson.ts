import type { Lesson } from '../schemas'

/** Original draft content; pending teacher review. */
export const chapter22Lesson: Lesson = {
  chapterId: 'ch22',
  objectives: [
    {
      ko: '약국에서 증상을 말해요.',
      en: 'Describe your symptoms at a pharmacy.'
    },
    {
      ko: '약을 언제, 어떻게 쓰는지 묻고 이해해요.',
      en: 'Ask and understand when and how to use medicine.'
    },
    {
      ko: '이유를 말하고 조언하거나 제안해요.',
      en: 'Give a reason with advice or a suggestion.'
    }
  ],
  vocabulary: [
    {
      titleKo: '증상 관련 어휘 2',
      titleEn: 'Symptoms 2',
      conceptId: 'vocabulary.pharmacy-symptoms',
      textbookRef: {
        volume: 1,
        page: 261
      },
      items: [
        {
          ko: '열이 나다/있다',
          en: 'to have a fever'
        },
        {
          ko: '콧물이 나다',
          en: 'to have a runny nose'
        },
        {
          ko: '목이 붓다',
          en: 'to have a sore throat'
        },
        {
          ko: '기침을 하다',
          en: 'to cough'
        },
        {
          ko: '어지럽다',
          en: 'to feel dizzy'
        },
        {
          ko: '가렵다',
          en: 'to feel itchy'
        },
        {
          ko: '소화가 안 되다',
          en: 'to have indigestion'
        },
        {
          ko: '배탈이 나다',
          en: 'to have an upset stomach'
        },
        {
          ko: '설사를 하다',
          en: 'to have diarrhea'
        },
        {
          ko: '토하다',
          en: 'to vomit'
        },
        {
          ko: '뼈가 부러지다',
          en: 'to have a broken bone'
        },
        {
          ko: '손이 베이다',
          en: 'to cut one’s hand'
        }
      ]
    },
    {
      titleKo: '함께 익힐 말',
      titleEn: 'More words',
      conceptId: 'vocabulary.pharmacy-symptoms',
      textbookRef: {
        volume: 1,
        page: 261
      },
      items: [
        {
          ko: '마스크',
          en: 'mask'
        },
        {
          ko: '비상약',
          en: 'emergency medicine'
        },
        {
          ko: '졸리다',
          en: 'to feel drowsy'
        },
        {
          ko: '보관하다',
          en: 'to store'
        }
      ]
    },
    {
      titleKo: '의약품 및 치료법',
      titleEn: 'Medications and Treatments',
      conceptId: 'vocabulary.medicines-and-treatments',
      textbookRef: {
        volume: 1,
        page: 264
      },
      items: [
        {
          ko: '연고',
          en: 'ointment'
        },
        {
          ko: '파스',
          en: 'pain relief patch'
        },
        {
          ko: '붕대',
          en: 'gauze bandage'
        },
        {
          ko: '밴드',
          en: 'band-aid'
        },
        {
          ko: '알약',
          en: 'pill'
        },
        {
          ko: '영양제',
          en: 'nutritional supplements'
        },
        {
          ko: '반창고',
          en: 'adhesive plaster'
        },
        {
          ko: '소독약',
          en: 'disinfectant'
        },
        {
          ko: '약을 먹다',
          en: 'to take medicine'
        },
        {
          ko: '약을 뿌리다',
          en: 'to spray medicine'
        },
        {
          ko: '소독을 하다',
          en: 'to disinfect'
        },
        {
          ko: '연고를 바르다',
          en: 'to apply ointment'
        },
        {
          ko: '밴드를 붙이다',
          en: 'to apply a band-aid'
        },
        {
          ko: '파스를 붙이다',
          en: 'to apply a pain relief patch'
        },
        {
          ko: '찜질을 하다',
          en: 'to apply a heat compress'
        },
        {
          ko: '붕대를 감다',
          en: 'to wrap a bandage'
        }
      ]
    }
  ],
  grammar: [
    {
      conceptId: 'grammar.eu-nikka-reason',
      pattern: '-(으)니까',
      meaningEn: 'Because / since…',
      explanationEn: 'Attach -(으)니까 to a verb or adjective stem to give the reason for what you say next. Unlike -아서/어서, it can come before a command (-(으)세요) or a suggestion (-(으)ㄹ까요?), so it suits advice.',
      rules: [
        {
          when: 'Stem ends in a consonant other than ㄹ',
          form: '-으니까',
          example: '많다 → 많으니까'
        },
        {
          when: 'Stem ends in a vowel',
          form: '-니까',
          example: '졸리다 → 졸리니까'
        },
        {
          when: 'Stem ends in ㄹ',
          form: '-니까 (drop ㄹ)',
          example: '멀다 → 머니까'
        }
      ],
      examples: [
        {
          ko: '약국이 곧 문을 닫으니까 빨리 가세요.',
          en: 'The pharmacy closes soon, so go quickly.',
          highlight: '닫으니까'
        },
        {
          ko: '밖이 추우니까 안에서 기다릴까요?',
          en: 'It is cold outside, so shall we wait inside?',
          highlight: '추우니까'
        }
      ],
      notes: [
        'Before a command or suggestion, choose -(으)니까: 아프니까 쉬세요, not 아파서 쉬세요. For a plain statement of cause, -아서/어서 also works: 아파서 쉬었어요.',
        'Some stems change before 으: 덥다 → 더우니까, 듣다 → 들으니까, 붓다 → 부으니까.'
      ],
      textbookRef: {
        volume: 1,
        page: 262
      }
    },
    {
      conceptId: 'grammar.eun-hue-after',
      pattern: '-(으)ㄴ 후에',
      meaningEn: 'After doing something',
      explanationEn: 'Attach -(으)ㄴ 후에 to an action verb stem to show that one action finishes before the next begins. The last verb shows the time of the sentence, so this form stays the same for past, present, and future.',
      rules: [
        {
          when: 'Stem ends in a consonant other than ㄹ',
          form: '-은 후에',
          example: '씻다 → 씻은 후에'
        },
        {
          when: 'Stem ends in a vowel',
          form: '-ㄴ 후에',
          example: '바르다 → 바른 후에'
        },
        {
          when: 'Stem ends in ㄹ',
          form: '-ㄴ 후에 (drop ㄹ)',
          example: '만들다 → 만든 후에'
        }
      ],
      examples: [
        {
          ko: '손을 씻은 후에 연고를 바르세요.',
          en: 'Apply the ointment after washing your hands.',
          highlight: '씻은 후에'
        },
        {
          ko: '일이 끝난 후에 약국에 갔어요.',
          en: 'I went to the pharmacy after work ended.',
          highlight: '끝난 후에'
        }
      ],
      notes: [
        'After a noun, use 후에 by itself: 수업 후에 (after class). With an amount of time, it means that much later: 십 분 후에 (ten minutes later).',
        'In 듣다, ㄷ changes to ㄹ before 은: 들은 후에.'
      ],
      textbookRef: {
        volume: 1,
        page: 265
      }
    }
  ],
  culture: {
    conceptId: 'culture.buying-medicine',
    titleKo: '의약품 구입',
    titleEn: 'Purchasing medications',
    paragraphs: [
      'In Korea, a hospital gives you a prescription (처방전), and you take it to a pharmacy (약국) to get the medicine. The pharmacist explains how to take it, and the medicine envelope lists directions and precautions. Some simple medicines need no prescription.',
      'If pharmacies near you are closed, the 휴일지킴이약국 website helps you find one open at night, on weekends, or on holidays. Convenience stores also sell a few basic medicines for mild symptoms, such as fever reducers, pain relievers, and digestive medicine.'
    ],
    textbookRef: {
      volume: 1,
      page: 267
    }
  }
}
