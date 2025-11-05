export type ScenarioOption = {
  text: string;
  isCorrect: boolean;
  feedback: string;
};

export type Scenario = {
  id: string;
  title: string;
  image: string;
  description: string;
  question: string;
  culturalContext: string;
  options: ScenarioOption[];
};


export const scenarios: Scenario[] = [
  {
    id: 'negotiation-japan',
    title: 'Contract Negotiation in Japan',
    image: 'scenario-1',
    description: 'You are in Tokyo, leading a crucial negotiation for a multi-year partnership with a prestigious Japanese firm, Marubeni Corporation. Your counterpart, Mr. Kenji Tanaka, the head of their division, listens intently to your presentation. He is flanked by his senior team. You have just presented your final offer. The air is thick with anticipation when Mr. Tanaka simply says, "Thank you for your detailed proposal. It is very comprehensive." He then falls silent, looking at his team, and the room is quiet except for the gentle hum of the air conditioner.',
    question: 'The silence is stretching on. What is your immediate next move to advance the negotiation without causing offense?',
    culturalContext: 'In Japan, harmony (Wa) is paramount. Direct questions or pressure can be seen as confrontational. Silence is often a sign of thoughtful consideration, not rejection. Decisions are typically made through group consensus (nemawashi), which requires time and internal discussion. A non-committal response is common as the group needs to align before giving a final answer.',
    options: [
      {
        text: 'Politely state, "I understand you need time to consider. We are here to answer any questions you may have."',
        isCorrect: true,
        feedback: 'Excellent choice. This shows patience and respect for their decision-making process, acknowledging the need for internal consensus without applying pressure.'
      },
      {
        text: 'Break the silence by asking directly, "So, do we have an agreement on the terms?"',
        isCorrect: false,
        feedback: 'This approach is too direct for this cultural context. It can be perceived as pressure and may cause your counterparts to "lose face," potentially harming the negotiation.'
      },
      {
        text: 'Start presenting additional benefits of your offer to fill the silence.',
        isCorrect: false,
        feedback: 'While well-intentioned, this may interrupt their thought process. It\'s better to allow them the space to deliberate as a group first.'
      }
    ]
  },
  {
    id: 'feedback-germany',
    title: 'Giving Feedback to a German Colleague',
    image: 'scenario-2',
    description: 'You are managing a high-stakes project with a deadline for a major client. Your German colleague, Klaus, a brilliant but very structured engineer, has delivered his part of the project. The quality of the work is outstanding, but he submitted it a day late without prior warning, which has a knock-on effect on the rest of the team\'s schedule. You need to address this to prevent future delays.',
    question: 'You need to talk to Klaus about the missed deadline. How do you start the conversation to ensure the feedback is received constructively?',
    culturalContext: 'German business culture values directness, punctuality, and clear, fact-based communication. Feedback is expected to be honest and objective. "Sugar-coating" or indirectness can be perceived as insincere or confusing. It is best to be straightforward but professional, focusing on the issue and its impact rather than personal feelings.',
    options: [
      {
        text: 'Ask him to coffee and say, "Klaus, I wanted to chat about the project. Generally, everything is going well, but maybe we can think about timing for next time?"',
        isCorrect: false,
        feedback: 'This approach is too indirect. Klaus may find it confusing and insincere. It\'s better to be clear and to the point while remaining professional.'
      },
      {
        text: 'In a private meeting, state, "Klaus, thank you for the high-quality work. However, the one-day delay has impacted our schedule. Can we discuss how to ensure future deadlines are met?"',
        isCorrect: true,
        feedback: 'Perfect. This feedback is direct, fact-based, and professional. It acknowledges his good work while clearly addressing the problem and seeking a solution.'
      },
      {
        text: 'Send a team-wide email reminding everyone about the importance of deadlines, without mentioning Klaus specifically.',
        isCorrect: false,
        feedback: 'This is an indirect approach that avoids the issue. Klaus may not even realize the message is for him, and it could create unnecessary anxiety among other team members.'
      }
    ]
  },
  {
    id: 'meeting-brazil',
    title: 'Team Meeting in Brazil',
    image: 'scenario-3',
    description: 'You are in São Paulo, leading your first team meeting with your new Brazilian reports. The meeting was scheduled for 9:00 AM. It is now 9:15 AM, and people are still arriving, greeting each other warmly with handshakes and conversation. As you try to start, you notice a couple of team members are having a quiet but animated side-conversation about a weekend football match. You have a packed agenda to get through.',
    question: 'How do you effectively begin the meeting, capture everyone\'s attention, and build rapport without appearing overly rigid?',
    culturalContext: 'In Brazil, building personal relationships (pessoalidade) is often as important as the business itself. Punctuality can be more relaxed, and meetings are often lively and fluid. Side-conversations can be a sign of engagement and enthusiasm. A successful leader is often one who is both personable and can gently guide the conversation back to the agenda.',
    options: [
      {
        text: 'Immediately interrupt the side-conversation and say, "Everyone, let\'s focus. We have a lot to cover."',
        isCorrect: false,
        feedback: 'This could be perceived as too abrupt and authoritarian, potentially damaging the rapport you need to build with your new team.'
      },
      {
        text: 'Ignore the side-conversation and start talking loudly about the agenda to talk over them.',
        isCorrect: false,
        feedback: 'This creates a competitive atmosphere and doesn\'t foster the collaborative, relationship-focused environment that is effective in Brazilian business culture.'
      },
      {
        text: 'Acknowledge the energy by saying, "Great to see everyone! Hope you all had a good weekend. Let\'s get started so we can finish on time." Then, gently guide the topic to the first agenda item.',
        isCorrect: true,
        feedback: 'This is an excellent approach. You build rapport by acknowledging the personal connection, while smoothly transitioning to the business at hand in a friendly and respectful manner.'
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
