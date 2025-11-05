
export type ResponseOption = {
  id: string;
  text: string;
  culturalNote: string;
};

export type Scene = {
  sceneId: number;
  sceneDescription: string;
  characterPrompt: string;
  options: ResponseOption[];
};

export type ScenarioCharacter = {
  name: string;
  role: string;
  emoji: string;
  trait: string;
};

export type KeyPhrase = {
  phrase: string;
  translation: string;
};

export type Scenario = {
  id: string;
  title: string;
  image: string;
  description: string;
  culturalContext: string;
  character: ScenarioCharacter;
  keyPhrases?: KeyPhrase[];
  scenes: Scene[];
};


export const scenarios: Scenario[] = [
  {
    id: 'negotiation-japan',
    title: 'Contract Negotiation in Japan',
    image: 'scenario-1',
    description: 'You are in Tokyo, leading a crucial negotiation for a multi-year partnership with a prestigious Japanese firm. Your counterpart, Mr. Kenji Tanaka, the head of their division, listens intently.',
    culturalContext: 'In Japan, harmony (Wa) is paramount. Direct questions or pressure can be seen as confrontational. Silence is often a sign of thoughtful consideration, not rejection. Decisions are typically made through group consensus (nemawashi), which requires time and internal discussion.',
    character: {
        name: 'Kenji Tanaka',
        role: 'Division Head',
        emoji: '👨‍💼',
        trait: 'Reserved'
    },
    keyPhrases: [
        { phrase: 'こちらこそ、よろしくお願いします。', translation: 'Kochira koso, yoroshiku onegaishimasu. (I look forward to working with you.)' },
        { phrase: '前向きに検討させていただきます。', translation: 'Maemuki ni kentō sasete itadakimasu. (We will consider it positively.)' }
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'After you present your final offer, Mr. Tanaka falls silent, looking thoughtfully at his team.',
        characterPrompt: 'Thank you for your detailed proposal. It is very comprehensive.',
        options: [
          {
            id: 'A',
            text: 'So, do we have a deal? What are your immediate thoughts on the terms?',
            culturalNote: 'This response is direct and presses for an immediate decision, which can be seen as aggressive.'
          },
          {
            id: 'B',
            text: 'Thank you. Please take the time you need to discuss this with your team. We are available for any clarifications.',
            culturalNote: 'This response is patient and respects the Japanese group decision-making process (nemawashi).'
          }
        ]
      },
      {
        sceneId: 2,
        sceneDescription: 'Mr. Tanaka nods slightly after your patient response.',
        characterPrompt: 'There is one small point of concern regarding the implementation timeline. It seems very ambitious.',
        options: [
            {
                id: 'A',
                text: 'We are confident we can meet it. Our team is the best in the business, and we have a track record of delivering on time.',
                culturalNote: 'This can be perceived as overly boastful and dismissive of his valid concern.'
            },
            {
                id: 'B',
                text: 'I understand your concern. Could you elaborate on which parts of the timeline you see as the biggest challenge? We are open to discussing adjustments.',
                culturalNote: 'This shows respect for his opinion and opens a collaborative dialogue, reinforcing the partnership spirit.'
            }
        ]
      }
    ]
  },
   {
    id: 'presentation-to-japanese-leadership',
    title: 'Project Presentation to Japanese Leadership',
    image: 'scenario-4',
    description: 'You are an employee at a factory in Cikarang. You are presenting a quarterly project update to your C-level executive from the headquarters in Japan, Mr. Sato, who is visiting.',
    culturalContext: 'When reporting to Japanese leadership, structure, humility, and respect for hierarchy are crucial. They value data-driven reports and a clear acknowledgment of both successes and challenges. Avoid making overly bold promises; instead, focus on realistic projections and countermeasures (kaizen) for any issues. Apologizing for any inconvenience, even minor ones, is a sign of respect.',
    character: {
      name: 'Mr. Sato',
      role: 'C-Level Executive',
      emoji: '👔',
      trait: 'Detail-oriented',
    },
    keyPhrases: [
      {
        phrase: 'ご報告させていただきます。',
        translation: 'Gohōkoku sasete itadakimasu. (I will begin my report.)',
      },
      {
        phrase: '何かご質問はございますか？',
        translation: 'Nani ka goshitsumon wa gozaimasu ka? (Are there any questions?)',
      },
       {
        phrase: 'ご迷惑をおかけして申し訳ありません。',
        translation: 'Gomeiwaku o okake shite mōshiwake arimasen. (I apologize for the inconvenience.)',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'You are about to start your presentation. Mr. Sato is sitting directly in front of you with a neutral expression.',
        characterPrompt: 'Please begin.',
        options: [
            {
                id: 'A',
                text: 'Alright everyone, let\'s get started. As you can see from the agenda...',
                culturalNote: 'This opening is very direct and may be seen as lacking deference in a formal Japanese setting.'
            },
            {
                id: 'B',
                text: 'Good morning, Sato-sama, and colleagues. Thank you for your valuable time. I will now begin my report.',
                culturalNote: 'This opening is formal, respectful, and uses appropriate honorifics, setting a proper tone for the meeting.'
            }
        ]
      },
      {
        sceneId: 2,
        sceneDescription: 'You have just explained a minor production delay that is now resolved.',
        characterPrompt: 'What measures are you taking to prevent such a delay from happening again?',
        options: [
          {
            id: 'A',
            text: 'It was a minor issue and it’s already resolved. We don’t expect it to happen again.',
            culturalNote: 'This response can be seen as dismissive and overconfident, lacking a concrete countermeasure (kaizen).'
          },
          {
            id: 'B',
            text: 'I apologize for the inconvenience. We have identified the root cause and implemented a new checklist for our pre-production process to prevent similar issues.',
            culturalNote: 'This response shows accountability, apologizes for the trouble (a sign of respect), and provides a concrete solution.'
          }
        ],
      },
      {
        sceneId: 3,
        sceneDescription: 'Mr. Sato considers your countermeasure.',
        characterPrompt: 'Regarding your next quarter\'s forecast, the growth projection seems quite high. What is the basis for this optimism?',
        options: [
          {
            id: 'A',
            text: 'We are sure we can achieve it. We plan to work harder and longer hours if needed to hit the target.',
            culturalNote: 'This lacks a data-driven basis and relies on effort alone, which may not be convincing or seem well-planned.'
          },
          {
            id: 'B',
            text: 'The forecast is based on a new marketing campaign and competitor analysis. Here is the supporting data.',
            culturalNote: 'This provides a logical, data-backed rationale for the forecast, which is highly valued in Japanese business culture.'
          }
        ]
      },
      {
          sceneId: 4,
          sceneDescription: 'You have reached the end of your presentation. The room is quiet.',
          characterPrompt: 'Thank you for your report.',
          options: [
              {
                  id: 'A',
                  text: 'Great! So, are there any questions? If not, we\'re all done here.',
                  culturalNote: 'This closing is abrupt and might be perceived as rushing the leadership.'
              },
              {
                  id: 'B',
                  text: 'Thank you for your attention. I am happy to answer any questions you may have. We appreciate your guidance.',
                  culturalNote: 'This closing is respectful, shows openness to questions, and reinforces deference to the leadership.'
              }
          ]
      }
    ]
  },
  {
    id: 'presentation-korea',
    title: 'Presenting to Korean Executives',
    image: 'scenario-4',
    description: 'You are presenting a new marketing strategy to a group of senior executives in Seoul. After your presentation, the most senior executive, Mr. Park, asks a very challenging question.',
    culturalContext: 'In South Korea, respect for hierarchy and seniority is extremely important. Questions from senior leaders are not just for information; they are also a test of your preparation and respect. It is crucial to show deference, listen carefully, and respond thoughtfully, even if the question seems aggressive.',
    character: {
      name: 'Mr. Park',
      role: 'Senior Vice President',
      emoji: '👨‍⚖️',
      trait: 'Authoritative',
    },
    keyPhrases: [
      {
        phrase: 'Annyeong haseyo',
        translation: 'Hello (formal).',
      },
      {
        phrase: 'Kamsahamnida',
        translation: 'Thank you (formal).',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'Mr. Park looks at you sternly after your presentation.',
        characterPrompt: 'Your sales projections seem overly optimistic. What evidence do you have that this will succeed in the Korean market?',
        options: [
          {
            id: 'A',
            text: 'I am confident in our numbers. We have a great team and a great product.',
            culturalNote: 'This sounds defensive and lacks the data and deference expected. It may come across as arrogant.',
          },
          {
            id: 'B',
            text: 'Thank you for your important question, Mr. Park. Our projections are based on local market research, which I can show you on slide 25. We are also prepared to launch a pilot program to validate these assumptions.',
            culturalNote: 'This response is respectful, addresses the question directly with data, and shows preparedness, which is highly valued.',
          },
        ],
      },
    ],
  },
  {
    id: 'guanxi-china',
    title: 'Building "Guanxi" in China',
    image: 'scenario-2',
    description: 'You are in Shanghai for a first meeting with a potential partner, Mr. Li. He has invited you to a long banquet dinner before any formal business discussions have taken place.',
    culturalContext: '"Guanxi" (关系) is a core concept in Chinese business, emphasizing personal trust and a strong network. Business is often done with people you know and like. Social events like dinners are crucial for building this rapport. Rushing to business can be seen as rude and untrustworthy.',
    character: {
      name: 'Mr. Li',
      role: 'Potential Partner',
      emoji: '🍵',
      trait: 'Hospitable',
    },
    keyPhrases: [
      { phrase: '你好 (Nǐ hǎo)', translation: 'Hello.' },
      {
        phrase: '干杯 (Gān bēi)',
        translation: 'Cheers! (Literally "dry cup").',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'During the dinner, Mr. Li asks you about your family and hobbies, showing little interest in talking about the contract terms.',
        characterPrompt: 'So, tell me about your hometown. What is it famous for?',
        options: [
          {
            id: 'A',
            text: 'That\'s kind of you to ask, but I\'m really here to discuss our partnership. Perhaps we can review the terms now?',
            culturalNote: 'This deflects the personal question and tries to force the business topic, which can damage the process of building "guanxi".',
          },
          {
            id: 'B',
            text: 'It\'s a beautiful place, famous for its history. I\'d be happy to share some photos. What about your hometown?',
            culturalNote: 'This embraces the personal conversation, showing you are willing to build a relationship before talking business. This is key to building trust.',
          },
        ],
      },
    ],
  },
];

export const countryGuides = {
  japan: {
    name: 'Japan',
    etiquette: [
      {
        title: 'Bowing',
        description: 'Bowing is the traditional greeting. The depth of the bow depends on the status of the person you are greeting. A simple nod of the head is acceptable for foreigners.',
      },
      {
        title: 'Business Cards (Meishi)',
        description: 'Exchanging business cards is a formal ritual. Receive a card with both hands, study it carefully, and place it on the table in front of you. Never write on it or put it in your back pocket.',
      },
      {
        title: 'Gift Giving',
        description: 'Gift-giving is a central part of Japanese business culture. The presentation (wrapping) is as important as the gift itself. Gifts are often given at the end of a meeting.',
      },
      {
        title: 'Communication Style',
        description: 'Communication is often indirect. "No" is rarely said directly. Instead, phrases like "it is difficult" or "we will consider it" are used. Silence is a normal part of conversation and used for contemplation.',
      }
    ],
  },
  korea: {
    name: 'South Korea',
    etiquette: [
      {
        title: 'Hierarchy',
        description: 'Respect for age and seniority is paramount. Always greet the most senior person first. Use formal language and titles unless invited to be casual.',
      },
      {
        title: 'Business Cards',
        description: 'Similar to Japan, exchange business cards with both hands. It is a sign of respect.',
      },
      {
        title: 'Drinking Culture (Hoesik)',
        description: 'After-work dinners and drinks (hoesik) are important for team bonding. It is respectful to accept a drink when offered by a senior, and to pour drinks for others, especially elders.',
      },
      {
        title: '"Nunchi"',
        description: 'Having good "nunchi" (눈치), or the subtle art of reading a room and understanding the mood and dynamics, is a critical social skill.',
      }
    ],
  },
  china: {
    name: 'China',
    etiquette: [
      {
        title: 'Guanxi (关系)',
        description: 'Building a network of personal relationships is fundamental to doing business. Trust and rapport are often established through social activities before business is finalized.',
      },
      {
        title: 'Saving Face (面子)',
        description: 'Causing someone to lose face, or public dignity, can be very damaging. Avoid public criticism or putting someone in an awkward position. Give compliments to give face.',
      },
      {
        title: 'Banquets and Toasting',
        description: 'Business banquets are common. The host typically makes the first toast. It is polite to toast others at the table. "Gān bēi!" (cheers) means you are expected to empty your glass.',
      },
      {
        title: 'Negotiation Style',
        description: 'Negotiations can be long and detailed. Chinese negotiators are often skilled at using time and patience to their advantage. A signed contract is often seen as the beginning of a relationship, not the end of negotiation.',
      }
    ],
  },
};

export const progressData = {
  scoreHistory: [
    { name: 'Jan', score: 65 },
    { name: 'Feb', score: 72 },
    { name: 'Mar', score: 70 },
    { name: 'Apr', score: 78 },
    { name: 'May', score: 82 },
    { name: 'Jun', score: 85 },
  ],
  keyMetrics: [
    { title: 'Cultural Fluency Score', value: '85', change: '+3' },
    { title: 'Scenarios Completed', value: '12', change: '+2' },
    { title: 'Average Score', value: '79%', change: '+1.5%' },
    { title: 'Most Improved Culture', value: 'Japan', change: '' },
  ],
  userHistoryForAI: [
    {
        scenarioId: 'negotiation-japan',
        score: 75,
        responses: {
            'How do you proceed?': 'I ask directly if they agree with the proposal terms.'
        }
    },
    {
        scenarioId: 'feedback-germany',
        score: 90,
        responses: {
            'How do you give feedback?': 'I schedule a brief meeting and state, "Klaus, your work is great, but the last deliverable was late. This impacts the timeline. How can we ensure the next deadlines are met?"'
        }
    }
  ]
};

    