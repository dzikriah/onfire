export const scenarios = [
  {
    id: 'negotiation-japan',
    title: 'Contract Negotiation in Japan',
    image: 'scenario-1',
    description: 'You are leading a negotiation for a new partnership with a Japanese company. Your counterpart, Mr. Tanaka, has been very polite but has not given a clear "yes" or "no" to your proposal. After your main presentation, the room goes silent.',
    question: 'How do you proceed to get a clear commitment?',
    culturalContext: 'In Japan, direct confrontation and putting someone on the spot is often avoided. Harmony (Wa) is highly valued. Silence is a time for consideration, not necessarily a negative sign. Decisions are often made by consensus, which takes time.',
  },
  {
    id: 'feedback-germany',
    title: 'Giving Feedback to a German Colleague',
    image: 'scenario-2',
    description: 'You are managing a project with a German colleague, Klaus. His work is excellent, but he missed a minor deadline. You need to address this to keep the project on track.',
    question: 'How do you approach giving feedback to Klaus?',
    culturalContext: 'German business culture is known for being direct and straightforward. Feedback is typically given honestly and is expected to be taken objectively, without being seen as a personal attack. Sugar-coating is often seen as insincere.',
  },
  {
    id: 'meeting-brazil',
    title: 'Team Meeting in Brazil',
    image: 'scenario-3',
    description: 'You are running your first team meeting with your new reports in São Paulo. You notice colleagues are having side conversations, and the meeting is starting 15 minutes late as people casually arrive.',
    question: 'How do you handle the meeting to ensure you cover the agenda while adapting to the local style?',
    culturalContext: 'Brazilian culture is often relationship-oriented. Punctuality can be more relaxed than in other cultures. Building rapport is important, and meetings can be more fluid and less formal, with relationship-building being as important as the agenda itself.',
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
