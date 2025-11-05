
export type ResponseOption = {
  id: string;
  text: string;
  culturalNote: string;
};

export type Scene = {
  sceneId: number;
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
        characterPrompt: 'After weeks of preparation, you have just presented your final offer for a multi-million dollar partnership. The success of your company\'s expansion hinges on this deal. The room is quiet. Mr. Tanaka looks at your proposal, then glances at his team members who offer subtle, unreadable nods. He then turns back to you and says, "Thank you for your detailed proposal. It is very comprehensive." He then falls silent, his expression calm and unreadable.',
        options: [
          {
            id: 'A',
            text: 'So, do we have a deal? What are your immediate thoughts on the terms?',
            culturalNote: 'This response is direct and presses for an immediate decision, which can be seen as aggressive.'
          },
          {
            id: 'B',
            text: 'Thank you for your time. Please take the time you need to discuss this with your team. We are available for any clarifications.',
            culturalNote: 'This response is patient and respects the Japanese group decision-making process (nemawashi).'
          }
        ]
      },
      {
        sceneId: 2,
        characterPrompt: 'Mr. Tanaka nods slightly in response to your patience. He then says, "There is one small point of concern regarding the implementation timeline. It seems very ambitious."',
        options: [
            {
                id: 'A',
                text: 'We are confident we can meet it. Our team is the best in the business, and we have a track record of delivering on time.',
                culturalNote: 'This can be perceived as overly boastful and dismissive of his valid concern.'
            },
            {
                id: 'B',
                text: 'I understand your concern. Could you elaborate on which parts of the timeline you see as the biggest challenge? We are open to discussing adjustments to ensure a smooth start.',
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
        characterPrompt: 'You are about to start your presentation. The room is silent, and all eyes are on you. Mr. Sato is sitting directly in front of you, with a neutral expression. How do you begin?',
        options: [
            {
                id: 'A',
                text: 'Alright everyone, let\'s get started. As you can see from the agenda...',
                culturalNote: 'This opening is very direct and may be seen as lacking deference in a formal Japanese setting.'
            },
            {
                id: 'B',
                text: 'Good morning, Sato-sama, and esteemed colleagues. Thank you for your valuable time. I will now begin my report on the quarterly project status.',
                culturalNote: 'This opening is formal, respectful, and uses appropriate honorifics, setting a proper tone for the meeting.'
            }
        ]
      },
      {
        sceneId: 2,
        characterPrompt: 'You are halfway through your presentation. You have just finished explaining a recent challenge where your team faced a minor production delay but managed to get back on schedule. Mr. Sato listens intently, without expression, and then asks: "Thank you for the detailed explanation. What measures are you taking to prevent such a delay from happening again in the future?"',
        options: [
          {
            id: 'A',
            text: 'It was a minor issue and it’s already resolved. We are very confident in our process and don’t expect it to happen again.',
            culturalNote: 'This response can be seen as dismissive and overconfident, lacking a concrete countermeasure (kaizen).'
          },
          {
            id: 'B',
            text: 'I sincerely apologize for the inconvenience caused by the delay. We have identified the root cause and implemented a new checklist for our pre-production process. We project this will prevent similar issues.',
            culturalNote: 'This response shows accountability, apologizes for the trouble (a sign of respect), and provides a concrete solution.'
          }
        ],
      },
      {
        sceneId: 3,
        characterPrompt: 'Mr. Sato considers your countermeasure. He then asks, "Regarding your next quarter\'s forecast, the growth projection seems quite high. What is the basis for this optimism?"',
        options: [
          {
            id: 'A',
            text: 'We are sure we can achieve it. We plan to work harder and longer hours if needed to hit the target.',
            culturalNote: 'This lacks a data-driven basis and relies on effort alone, which may not be convincing or seem well-planned.'
          },
          {
            id: 'B',
            text: 'The forecast is based on a new marketing campaign launching next month and recent competitor analysis. Here is the supporting data for that projection.',
            culturalNote: 'This provides a logical, data-backed rationale for the forecast, which is highly valued in Japanese business culture.'
          }
        ]
      },
      {
          sceneId: 4,
          characterPrompt: 'You have reached the end of your presentation. Mr. Sato gives a slight nod. "Thank you for your report," he says. The room is quiet. What is your closing statement?',
          options: [
              {
                  id: 'A',
                  text: 'Great! So, are there any questions? If not, we\'re all done here.',
                  culturalNote: 'This closing is abrupt and might be perceived as rushing the leadership.'
              },
              {
                  id: 'B',
                  text: 'Thank you for your attention. I am happy to answer any questions you may have now or at a later time. We appreciate your guidance.',
                  culturalNote: 'This closing is respectful, shows openness to questions, and reinforces deference to the leadership.'
              }
          ]
      }
    ],
  },
  {
    id: 'feedback-germany',
    title: 'Giving Feedback to a German Colleague',
    image: 'scenario-2',
    description: 'You are managing a high-stakes project. Your German colleague, Klaus, a brilliant but very structured engineer, has delivered his part of the project one day late.',
    culturalContext: 'German business culture values directness, punctuality, and clear, fact-based communication. Feedback is expected to be honest and objective. "Sugar-coating" or indirectness can be perceived as insincere or confusing.',
     character: {
        name: 'Klaus',
        role: 'Senior Engineer',
        emoji: '👨‍💻',
        trait: 'Punctual'
    },
     keyPhrases: [
        { phrase: 'Können wir kurz sprechen?', translation: 'Can we talk for a moment?' },
        { phrase: 'Das ist ein wichtiger Punkt.', translation: 'That is an important point.' }
    ],
    scenes: [
       {
        sceneId: 1,
        characterPrompt: 'You need to talk to Klaus about the missed deadline. You see him by the coffee machine and ask to speak with him privately. He responds, "Guten Tag! Yes, what is it?"',
        options: [
          {
            id: 'A',
            text: 'Hi Klaus, how was your weekend? Look, about the project... everything is great, but maybe we can try to be a bit faster next time?',
            culturalNote: 'This response is indirect and uses "sugar-coating", which might be perceived as unclear or insincere.'
          },
          {
            id: 'B',
            text: 'Klaus, I need to talk about the deadline. Your part was delivered a day late, which impacts the project timeline. Can you explain what happened and how we can ensure the next deadline is met?',
            culturalNote: 'This response is direct, fact-based, and focuses on the problem and solution, which is typically appreciated.'
          }
        ]
      },
      {
        sceneId: 2,
        characterPrompt: 'Klaus considers your direct feedback. He explains a technical issue that caused the delay. He then says, "I have fixed the issue, but I believe the initial time estimate for that task was not realistic."',
        options: [
            {
                id: 'A',
                text: 'Everyone else is managing their time. We all have to stick to the schedule.',
                culturalNote: 'This is dismissive of his valid point and may create resentment.'
            },
            {
                id: 'B',
                text: 'Thank you for the explanation. Let\'s review the time estimates for future tasks together to ensure they are accurate. Your expertise is valuable here.',
                culturalNote: 'This is collaborative and shows you value his professional opinion, turning a problem into a process improvement.'
            }
        ]
      }
    ]
  },
  {
    id: 'meeting-brazil',
    title: 'Team Meeting in Brazil',
    image: 'scenario-3',
    description: 'You are in São Paulo, leading your first team meeting with your new Brazilian reports. It is now 9:15 AM, and people are still arriving and chatting warmly.',
    culturalContext: 'In Brazil, building personal relationships (pessoalidade) is often as important as the business itself. Punctuality can be more relaxed, and meetings are often lively and fluid. A successful leader is one who is both personable and can gently guide the conversation back to the agenda.',
    character: {
        name: 'Sofia',
        role: 'Marketing Lead',
        emoji: '👩‍💼',
        trait: 'Expressive'
    },
    keyPhrases: [
        { phrase: 'Tudo bem?', translation: 'How are you?' },
        { phrase: 'Vamos começar!', translation: 'Let\'s begin!' }
    ],
    scenes: [
       {
        sceneId: 1,
        characterPrompt: 'As you try to start, you notice a couple of team members are having a quiet but animated side-conversation about a weekend football match. The agenda is full, and you need to get started. One of them says, "...and then he scored in the last minute! Unbelievable!"',
        options: [
          {
            id: 'A',
            text: 'Excuse me! We have a lot to cover, so let\'s focus on the agenda, please.',
            culturalNote: 'This response is very direct and may come across as abrupt or rude, potentially damaging team rapport.'
          },
          {
            id: 'B',
            text: 'Sounds like an exciting match! Who scored? ... Alright everyone, glad to see the energy today! Let\'s channel that into our first agenda item.',
            culturalNote: 'This response acknowledges the personal conversation, builds rapport, and then gently transitions back to the business agenda.'
          }
        ]
      },
      {
        sceneId: 2,
        characterPrompt: 'The team settles down, and you begin the first agenda item. Sofia, the marketing lead, passionately disagrees with a point in your plan, interrupting you to make her case. "I don\'t think this will work for our customers here," she says emphatically.',
        options: [
            {
                id: 'A',
                text: 'Sofia, please wait until I have finished speaking. We will have a Q&A at the end.',
                culturalNote: 'This enforces rigid turn-taking, which can be seen as stifling in a culture where interruptions signify engagement.'
            },
            {
                id: 'B',
                text: 'That\'s an interesting perspective, Sofia. Thank you for sharing. Tell me more about why you think that is.',
                culturalNote: 'This embraces the interruption as a sign of engagement and encourages open discussion, showing you value her input.'
            }
        ]
      }
    ]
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
  germany: {
    name: 'Germany',
    etiquette: [
      {
        title: 'Punctuality',
        description: 'Being on time is extremely important in German business culture. Arrive a few minutes early for any appointment.',
      },
      {
        title: 'Greetings',
        description: 'A firm, brief handshake is the standard greeting. Maintain eye contact. Use formal titles (Herr/Frau) and last names until invited to use first names.',
      },
      {
        title: 'Communication',
        description: 'Germans are typically direct and value honesty. There is a clear separation between work life and private life. Small talk is less common in business settings.',
      },
      {
        title: 'Planning',
        description: 'Business is well-planned and organized. Agendas are followed strictly, and decisions are made based on facts and data.',
      }
    ],
  },
  brazil: {
    name: 'Brazil',
    etiquette: [
      {
        title: 'Personal Relationships',
        description: 'Building a personal relationship is key to successful business. Expect to spend time on informal conversation before discussing business matters.',
      },
      {
        title: 'Punctuality',
        description: 'While you should be punctual, your Brazilian counterparts may be late. A flexible approach to time is common, especially for social gatherings.',
      },
      {
        title: 'Communication Style',
        description: 'Brazilians are expressive and often use gestures. It is common to interrupt one another, which is a sign of engagement, not rudeness. Physical touch (e.g., a tap on the arm) is common in conversation.',
      },
      {
        title: 'Meetings',
        description: 'Meetings can be lively and may not follow a strict agenda. Decisions may not be made during the meeting itself, but rather after further discussion among colleagues.',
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
