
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
        sceneDescription: 'You need to talk to Klaus about the missed deadline. You see him by the coffee machine.',
        characterPrompt: 'Guten Tag! Yes, what is it?',
        options: [
          {
            id: 'A',
            text: 'Hi Klaus. About the project... everything is great, but maybe we can try to be a bit faster next time?',
            culturalNote: 'This response is indirect and uses "sugar-coating", which might be perceived as unclear or insincere.'
          },
          {
            id: 'B',
            text: 'Klaus, I need to talk about the deadline. Your part was a day late, which impacts the timeline. Can you explain what happened?',
            culturalNote: 'This response is direct, fact-based, and focuses on the problem, which is typically appreciated.'
          }
        ]
      },
      {
        sceneId: 2,
        sceneDescription: 'Klaus explains a technical issue caused the delay.',
        characterPrompt: 'I have fixed the issue, but I believe the initial time estimate for that task was not realistic.',
        options: [
            {
                id: 'A',
                text: 'Everyone else is managing their time. We all have to stick to the schedule.',
                culturalNote: 'This is dismissive of his valid point and may create resentment.'
            },
            {
                id: 'B',
                text: 'Thank you. Let\'s review the time estimates for future tasks together to ensure they are accurate. Your expertise is valuable.',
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
        sceneDescription: 'As you try to start, a couple of team members are having an animated side-conversation about a weekend football match.',
        characterPrompt: '...and what a goal it was!',
        options: [
          {
            id: 'A',
            text: 'Excuse me! We have a lot to cover, so let\'s focus on the agenda, please.',
            culturalNote: 'This response is very direct and may come across as abrupt or rude, potentially damaging team rapport.'
          },
          {
            id: 'B',
            text: 'Sounds like an exciting match! ... Alright everyone, glad to see the energy today! Let\'s channel that into our first agenda item.',
            culturalNote: 'This response acknowledges the personal conversation, builds rapport, and then gently transitions back to business.'
          }
        ]
      },
      {
        sceneId: 2,
        sceneDescription: 'Sofia, the marketing lead, passionately disagrees with a point in your plan, interrupting you to make her case.',
        characterPrompt: 'I don\'t think this will work for our customers here.',
        options: [
            {
                id: 'A',
                text: 'Sofia, please wait until I have finished. We will have a Q&A at the end.',
                culturalNote: 'This enforces rigid turn-taking, which can be seen as stifling in a culture where interruptions signify engagement.'
            },
            {
                id: 'B',
                text: 'That\'s an interesting perspective, Sofia. Tell me more about why you think that is.',
                culturalNote: 'This embraces the interruption as a sign of engagement and encourages open discussion, showing you value her input.'
            }
        ]
      }
    ]
  },
  {
    id: 'collaboration-india',
    title: 'Project Collaboration with an Indian Team',
    image: 'scenario-1',
    description: 'You are working remotely with a team in Bangalore, India. You notice that your colleague, Priya, is hesitant to say "no" directly, even when deadlines seem unrealistic.',
    culturalContext: 'In India, maintaining harmony and respecting hierarchy is important. A direct "no" can be seen as disrespectful. Colleagues may use phrases like "I will try" or "it will be difficult" instead of refusing a request outright. Building a friendly, personal connection can facilitate more open communication.',
    character: {
      name: 'Priya',
      role: 'Software Developer',
      emoji: '👩‍💻',
      trait: 'Accommodating',
    },
    keyPhrases: [
      { phrase: 'Namaste', translation: 'A respectful greeting.' },
      {
        phrase: 'Main koshish karungi/karunga',
        translation: 'I will try.',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'You have just assigned Priya a task with a tight deadline. You want to confirm if it is achievable.',
        characterPrompt: 'Yes, I will do my best.',
        options: [
          {
            id: 'A',
            text: 'Great. I\'ll expect it to be done by Friday then.',
            culturalNote: 'This ignores the indirect cue and may put Priya under undue pressure, risking a silent failure.',
          },
          {
            id: 'B',
            text: 'Thank you, Priya. To help me plan, could you share what challenges you might face with this timeline? It will help us support you better.',
            culturalNote: 'This provides a safe way for her to voice concerns without directly saying "no," framing it as a collaborative planning effort.',
          },
        ],
      },
      {
        sceneId: 2,
        sceneDescription: 'Priya admits that getting data from another department might cause delays.',
        characterPrompt: 'It depends on the data team. Sometimes they are slow to respond.',
        options: [
          {
            id: 'A',
            text: 'Okay, you need to be more proactive in following up with them.',
            culturalNote: 'This places the full responsibility on her and may sound like a reprimand.',
          },
          {
            id: 'B',
            text: 'I understand. Would it be helpful if I sent a follow-up email to their manager, cc\'ing you, to emphasize the priority?',
            culturalNote: 'This offers support and uses your hierarchical position to help solve the problem, showing you are a team player.',
          },
        ],
      },
    ],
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
    id: 'dinner-france',
    title: 'Business Dinner in France',
    image: 'scenario-2',
    description: 'You are at a business dinner in Paris with your French counterpart, Antoine. The conversation is lively and ranges from philosophy to food, but business has not been mentioned.',
    culturalContext: 'In France, business relationships are built on personal connection and intellectual engagement. A business meal is considered a social event, not a direct extension of the office. Bringing up business too early can be seen as rude. The meal is an opportunity to build rapport and trust.',
    character: {
      name: 'Antoine',
      role: 'Potential Partner',
      emoji: '🍷',
      trait: 'Cultured',
    },
    keyPhrases: [
      { phrase: 'Bon appétit', translation: 'Enjoy your meal.' },
      {
        phrase: 'C\'est un plaisir de vous rencontrer.',
        translation: 'It is a pleasure to meet you.',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'The main course has been served, and Antoine is passionately discussing a recent art exhibition.',
        characterPrompt: 'The use of color in that artist\'s work is simply revolutionary, don\'t you think?',
        options: [
          {
            id: 'A',
            text: 'That\'s interesting. Speaking of revolutionary, let\'s talk about the deal structure. I have some ideas that could really benefit us.',
            culturalNote: 'This is an abrupt and clumsy transition to business, showing you are not engaged in the social aspect of the meal.',
          },
          {
            id: 'B',
            text: 'I\'m not an art expert, but that sounds fascinating. What did you find most striking about it? I\'d love to hear your thoughts.',
            culturalNote: 'This shows genuine interest in the conversation, helping to build personal rapport, which is crucial for the business relationship.',
          },
        ],
      },
    ],
  },
  {
    id: 'communication-netherlands',
    title: 'Direct Communication in the Netherlands',
    image: 'scenario-5',
    description: 'You are a senior manager from Korea leading a team in Amsterdam. During a brainstorming session, a junior Dutch team member, Lars, openly disagrees with your proposed strategy.',
    culturalContext: 'Dutch business culture is famously egalitarian and direct. It is common for anyone, regardless of rank, to voice their opinion or critique an idea. This is seen as a constructive contribution, not a sign of disrespect. Consensus-building (polderen) is valued, but it is achieved through open debate.',
    character: {
      name: 'Lars',
      role: 'Junior Developer',
      emoji: '🙋‍♂️',
      trait: 'Outspoken',
    },
    keyPhrases: [
      {
        phrase: 'Ik ben het daar niet mee eens.',
        translation: 'I do not agree with that.',
      },
      {
        phrase: 'Laten we het bespreken.',
        translation: 'Let\'s discuss it.',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'You have just outlined your main strategy for the next quarter\'s project.',
        characterPrompt: 'With all due respect, I don\'t think that approach will work. It has a critical flaw. We tried something similar last year and it failed because of X.',
        options: [
          {
            id: 'A',
            text: 'Thank you for your input, but the decision has been made based on senior-level discussions.',
            culturalNote: 'This shuts down discussion and pulls rank, which can be demotivating in an egalitarian Dutch workplace.',
          },
          {
            id: 'B',
            text: 'That\'s a valid point, Lars. Thank you for bringing it up. Can you elaborate on the flaw and why the previous attempt failed? Let\'s discuss how we can avoid it this time.',
            culturalNote: 'This embraces the direct feedback as constructive and invites open debate, aligning with the Dutch value of consensus through discussion.',
          },
        ],
      },
    ],
  },
  {
    id: 'work-life-france',
    title: 'Work-Life Balance in France',
    image: 'scenario-6',
    description: 'You are an American manager of a team based in Lyon, France. It\'s 7 PM on a Friday, and you send an email asking for a quick review of a document for Monday morning.',
    culturalContext: 'France has strong legal protections and cultural norms around work-life balance. Contacting employees after work hours, especially on weekends, is often seen as an intrusion into their personal time. It can cause stress and be perceived as a lack of respect for their private lives.',
    character: {
      name: 'Amélie',
      role: 'Senior Project Manager',
      emoji: '👩‍🎨',
      trait: 'Principled',
    },
    keyPhrases: [
      {
        phrase: 'Bon week-end',
        translation: 'Have a good weekend.',
      },
      {
        phrase: 'Ce n\'est pas urgent.',
        translation: 'It is not urgent.',
      },
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'On Monday morning, you have a brief check-in with Amélie, your senior team member. She seems less enthusiastic than usual.',
        characterPrompt: 'Bonjour. I saw your email on Friday evening. Is the matter urgent?',
        options: [
          {
            id: 'A',
            text: 'Yes, I was hoping to get a head start for the week. Did you get a chance to look at it?',
            culturalNote: 'This confirms you expected her to work over the weekend and disregards the local work-life balance culture.',
          },
          {
            id: 'B',
            text: 'My apologies, Amélie. I sent it Friday so it would be in your inbox for Monday, but I did not expect a response over the weekend. It is not urgent. Let\'s discuss it this morning.',
            culturalNote: 'This shows respect for her personal time, clarifies expectations, and apologizes for any misunderstanding, which helps repair the cultural misstep.',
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
