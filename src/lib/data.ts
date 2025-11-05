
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
        sceneDescription: 'After you present your final offer, Mr. Tanaka falls silent for a noticeable period, looking thoughtfully at his team before turning back to you.',
        characterPrompt: 'Thank you for your detailed proposal. It is very comprehensive.',
        options: [
          {
            id: 'A',
            text: 'So, do we have a deal? What are your immediate thoughts on the terms?',
            culturalNote: 'This response is direct and presses for an immediate decision, which can be seen as aggressive in Japan.'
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
        sceneDescription: 'Mr. Tanaka nods slightly after your patient response. His team member whispers something to him.',
        characterPrompt: 'There is one small point of concern regarding the implementation timeline. It seems very ambitious.',
        options: [
            {
                id: 'A',
                text: 'We are confident we can meet it. Our team is the best in the business, and we have a track record of delivering on time.',
                culturalNote: 'This can be perceived as overly boastful and dismissive of his valid concern, potentially causing a loss of face.'
            },
            {
                id: 'B',
                text: 'I understand your concern. Could you elaborate on which parts of the timeline you see as the biggest challenge? We are open to discussing adjustments.',
                culturalNote: 'This shows respect for his opinion and opens a collaborative dialogue, reinforcing the partnership spirit.'
            }
        ]
      },
      {
        sceneId: 3,
        sceneDescription: 'Your willingness to adjust is well-received. The discussion turns to after-sales support.',
        characterPrompt: 'Your proposal mentions standard support. For a partnership of this scale, we would hope for a more dedicated channel.',
        options: [
            {
                id: 'A',
                text: 'Our standard support is excellent and sufficient for all our clients. Adding a dedicated channel would significantly increase the cost.',
                culturalNote: 'This is a rigid response that shuts down negotiation and focuses negatively on cost, rather than value.'
            },
            {
                id: 'B',
                text: 'A strong partnership is our priority. Let’s define what ideal support looks like for you. We can explore creating a customized plan that fits your needs.',
                culturalNote: 'This response is flexible and customer-centric, reinforcing the long-term relationship over short-term costs.'
            }
        ]
      },
      {
        sceneId: 4,
        sceneDescription: 'The meeting concludes on a positive note. Mr. Tanaka walks you to the elevator.',
        characterPrompt: 'We will discuss this internally and be in touch. Thank you again for your visit.',
        options: [
            {
                id: 'A',
                text: 'Great. I\'ll follow up with an email tomorrow morning to get an update on your decision.',
                culturalNote: 'This puts undue pressure on their internal consensus-building process (nemawashi) and may seem impatient.'
            },
            {
                id: 'B',
                text: 'Thank you for your hospitality. We greatly value this potential partnership and look forward to hearing from you at your convenience.',
                culturalNote: 'This is a polite, patient closing that respects their timeline and emphasizes the relationship.'
            }
        ]
      }
    ]
  },
  {
    id: 'team-dinner-korea',
    title: 'Team Dinner in Korea (Hoesik)',
    image: 'scenario-3',
    description: 'You are a new manager at a tech company in Seoul. Your team has invited you to your first "hoesik" (회식), a company-sponsored dinner and drinks gathering. The CEO, Mr. Kim, is also present.',
    culturalContext: 'Hoesik is a critical part of Korean work culture for team bonding and building relationships. It is hierarchical; you must show respect to seniors (sunbae) and pour drinks for them. Rejecting a drink from a senior, especially the CEO, can be a serious sign of disrespect.',
    character: {
        name: 'Mr. Kim',
        role: 'CEO',
        emoji: '👨‍⚖️',
        trait: 'Authoritative'
    },
    keyPhrases: [
        { phrase: '건배 (Geonbae)', translation: 'Cheers!' },
        { phrase: '잘 먹겠습니다 (Jal meokgesseumnida)', translation: 'I will eat well (said before a meal).' }
    ],
    scenes: [
      {
        sceneId: 1,
        sceneDescription: 'You arrive at the Korean BBQ restaurant. The team is already seated. Mr. Kim, the CEO, is at the head of the table. A seat next to him is empty.',
        characterPrompt: '(Your team lead gestures to the empty seat) "Please, have a seat here."',
        options: [
          {
            id: 'A',
            text: 'You take the empty seat next to the CEO, as offered.',
            culturalNote: 'Taking the seat of honor next to the most senior person without being directly invited by them can be seen as presumptuous.'
          },
          {
            id: 'B',
            text: 'You politely decline, saying "Thank you, but I should sit here," and choose a seat further down the table among more junior members.',
            culturalNote: 'This shows humility and respect for the hierarchy, which is highly valued. A senior person may then insist you sit closer.'
          }
        ]
      },
      {
        sceneId: 2,
        sceneDescription: 'The grilling begins. Mr. Kim, the CEO, picks up a piece of grilled meat with his chopsticks and places it in your bowl.',
        characterPrompt: 'Please, try this. It’s the best cut.',
        options: [
            {
                id: 'A',
                text: 'You say "Thank you, but I can get it myself," and pass the piece back or to someone else.',
                culturalNote: 'Rejecting food offered by a senior is a sign of disrespect. It is a gesture of goodwill and should be accepted graciously.'
            },
            {
                id: 'B',
                text: 'You bow your head slightly, say "Kamsahamnida (Thank you), I will enjoy it," and eat the piece of meat.',
                culturalNote: 'This is the correct way to show gratitude and respect for a senior\'s gesture of care.'
            }
        ]
      },
      {
        sceneId: 3,
        sceneDescription: 'Mr. Kim fills a soju glass and offers it to you with both hands. You don\'t enjoy drinking alcohol.',
        characterPrompt: 'Let’s have a drink together. Geonbae!',
        options: [
            {
                id: 'A',
                text: 'You politely say, "No thank you, I don\'t drink alcohol."',
                culturalNote: 'Directly refusing a drink from a senior, especially the CEO, can severely damage the relationship and be seen as a major offense.'
            },
            {
                id: 'B',
                text: 'You accept the glass with both hands, turn your head slightly away from him as you sip a small amount, and then place the glass down.',
                culturalNote: 'Accepting the drink is crucial. Receiving with two hands and turning away while drinking are key signs of respect for a senior.'
            }
        ]
      },
      {
        sceneId: 4,
        sceneDescription: 'Your glass is now empty. The CEO\'s glass is also nearly empty. You pick up the soju bottle.',
        characterPrompt: '',
        options: [
            {
                id: 'A',
                text: 'You refill your own glass first, then offer to pour for the CEO.',
                culturalNote: 'In Korea, you should never pour your own drink. You pour for others, and others pour for you. Refilling your own glass is a faux pas.'
            },
            {
                id: 'B',
                text: 'Using both hands, you pour a drink for the CEO first, then wait for someone else (likely a junior or colleague) to fill your glass.',
                culturalNote: 'This correctly follows etiquette: pour for seniors first (using two hands), and allow others to pour for you.'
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
    id: 'lunch-meeting-japan',
    title: 'Business Lunch in Japan',
    image: 'scenario-5',
    description: 'You are having a business lunch with a potential client, Mr. Sato, in Tokyo. The goal is to build rapport before discussing business details.',
    culturalContext: 'Business lunches in Japan are often more about relationship-building than decision-making. Topics tend to be neutral and light. Hierarchy is still present, and a junior person should not initiate business talk.',
    character: {
        name: 'Mr. Sato',
        role: 'Potential Client',
        emoji: '🙂',
        trait: 'Polite'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'You are seated at a traditional Japanese restaurant. After ordering, there is a quiet moment.',
            characterPrompt: 'Have you had a chance to enjoy any of the sights in Tokyo?',
            options: [
                {
                    id: 'A',
                    text: 'Not really, I\'ve been focused on preparing for our business deal. Speaking of which, shall we discuss the proposal?',
                    culturalNote: 'This is too direct and dismisses the attempt at small talk. It can make your counterpart uncomfortable by rushing into business.'
                },
                {
                    id: 'B',
                    text: 'Yes, I visited the Meiji Shrine this morning. It was beautiful. Have you been there recently?',
                    culturalNote: 'This response engages in the small talk, shows interest in the local culture, and keeps the conversation light and personal.'
                }
            ]
        }
    ]
  },
  {
    id: 'feedback-korea',
    title: 'Giving Feedback in Korea',
    image: 'scenario-6',
    description: 'You are a manager in a Korean company. A junior team member, Min-jun, has made several mistakes on a recent report.',
    culturalContext: 'In Korea, "saving face" (chaemyeon) is crucial. Public or direct criticism can be deeply humiliating. Feedback is often given indirectly or in a private, one-on-one setting, and is usually softened with positive comments.',
    character: {
        name: 'Min-jun',
        role: 'Junior Team Member',
        emoji: '🧑‍💻',
        trait: 'Eager to please'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'You need to address the errors in Min-jun\'s report to prevent them from happening again.',
            characterPrompt: '(Min-jun approaches your desk) "Team-jang-nim (Manager), do you have a moment?"',
            options: [
                {
                    id: 'A',
                    text: 'Yes, Min-jun. I need to talk to you about the report. There are many mistakes, and you need to be more careful. Let\'s go over them now.',
                    culturalNote: 'This approach is too blunt and direct. It will likely cause Min-jun to lose face and feel shame, which is counterproductive.'
                },
                {
                    id: 'B',
                    text: 'Of course, Min-jun. You\'ve been working hard. Let\'s grab a coffee later this afternoon to chat about the project. How about 3 PM?',
                    culturalNote: 'This response is appropriate. It suggests a private, informal setting and prefaces the meeting in a positive way, which helps preserve face.'
                }
            ]
        }
    ]
  },
  {
    id: 'nomikai-japan',
    title: 'A Japanese Drinking Party (Nomikai)',
    image: 'scenario-7',
    description: 'You are at a "nomikai" (drinking party) with your Japanese colleagues and your manager, Mr. Suzuki. These events are crucial for team bonding.',
    culturalContext: 'Nomikai are important for building informal relationships. Etiquette is key: always pour drinks for others, especially seniors, and never for yourself. The seating arrangement is also important, with the most senior person (shacho or bucho) at the seat of honor (kamiza).',
    character: {
        name: 'Mr. Suzuki',
        role: 'Department Manager (Bucho)',
        emoji: '🍻',
        trait: 'Sociable'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'You notice your manager\'s beer glass is nearly empty. The table is lively with conversation.',
            characterPrompt: '',
            options: [
                {
                    id: 'A',
                    text: 'You continue your conversation, assuming he will refill his own glass or ask someone.',
                    culturalNote: 'It is considered impolite to let a senior\'s glass remain empty. A junior member is expected to be attentive and offer to refill it.'
                },
                {
                    id: 'B',
                    text: 'You pick up the beer bottle, approach your manager, and ask, "Suzuki-bucho, may I pour you another drink?"',
                    culturalNote: 'This is the correct and respectful action. It shows attentiveness and respect for your superior\'s status.'
                }
            ]
        }
    ]
  },
  {
    id: 'mistake-handling-korea',
    title: 'Handling a Mistake in Korea',
    image: 'scenario-8',
    description: 'You made a significant error in a financial report that was just sent to the client. Your team leader, Ms. Park, has called an urgent team meeting.',
    culturalContext: 'In Korean work culture, taking responsibility is important, but it\'s often done in the context of the team. Blaming others is heavily frowned upon. A sincere apology and a focus on a solution, rather than excuses, are expected.',
    character: {
        name: 'Ms. Park',
        role: 'Team Leader',
        emoji: '👩‍💼',
        trait: 'Demanding'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'Ms. Park enters the meeting room, looking very serious. She holds up a copy of the report.',
            characterPrompt: 'There is a major error in this report that was sent to our most important client. Who is responsible for this section?',
            options: [
                {
                    id: 'A',
                    text: 'You immediately say, "It was my fault. I apologize. I will fix it right away."',
                    culturalNote: 'Taking immediate and full responsibility is highly valued. This shows sincerity and a commitment to resolving the issue.'
                },
                {
                    id: 'B',
                    text: 'You explain, "While I wrote that section, the data I received from the other team was incorrect."',
                    culturalNote: 'Shifting blame, even if partially true, is seen as making excuses and avoiding responsibility. It can damage team harmony.'
                }
            ]
        }
    ]
  },
  {
    id: 'project-meeting-japan',
    title: 'Project Meeting Dynamics in Japan',
    image: 'scenario-9',
    description: 'You are in a project meeting in Tokyo. You propose a new, innovative idea that deviates from the original plan.',
    culturalContext: 'Japanese meetings are often for sharing information and formally approving decisions already made through informal, one-on-one discussions (nemawashi). Introducing a surprise idea can disrupt harmony and put others in an awkward position.',
    character: {
        name: 'Mr. Abe',
        role: 'Project Manager',
        emoji: '🤔',
        trait: 'Traditional'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'You present your new idea. Instead of enthusiastic discussion, the room falls silent. Your manager, Mr. Abe, looks thoughtful but says little.',
            characterPrompt: 'That is an interesting perspective. We will take it into consideration.',
            options: [
                {
                    id: 'A',
                    text: 'You press the issue, asking "What does everyone think? Do you see the potential? I really think this is the better way forward."',
                    culturalNote: 'This is too confrontational. The silence indicates they are uncomfortable or need to discuss it privately. Pushing for an immediate public opinion is poor form.'
                },
                {
                    id: 'B',
                    text: 'You acknowledge his comment, saying "Thank you." Later, you approach Mr. Abe privately to explain your idea in more detail and ask for his guidance on how to best socialize it with the team.',
                    culturalNote: 'This respects the process. Discussing it privately (nemawashi) is the correct way to build support for a new idea without causing public discord.'
                }
            ]
        }
    ]
  },
  {
    id: 'gift-giving-japan',
    title: 'Gift Giving with a Japanese Client',
    image: 'scenario-10',
    description: 'At the end of a successful series of meetings in Osaka, you want to present a gift to your main client, Mr. Yoshida, to show appreciation.',
    culturalContext: 'In Japan, gift-giving is an important ritual. The presentation and thoughtfulness are more important than the cost. A gift should be presented with two hands and a slight bow, often at the end of a visit. It is polite to downplay the gift\'s significance.',
    character: {
        name: 'Mr. Yoshida',
        role: 'Client Executive',
        emoji: '🎁',
        trait: 'Gracious'
    },
    scenes: [
        {
            sceneId: 1,
            sceneDescription: 'As you are about to leave Mr. Yoshida\'s office, you pull out a beautifully wrapped gift.',
            characterPrompt: '(He looks pleasantly surprised) "Oh, you shouldn\'t have!"',
            options: [
                {
                    id: 'A',
                    text: 'You say, "It\'s a very special item from my home country. I hope you like it," and hand it to him with one hand.',
                    culturalNote: 'Handing a gift with one hand can be seen as too casual. Also, highlighting the gift\'s value can make the receiver feel obligated.'
                },
                {
                    id: 'B',
                    text: 'With a slight bow, you present the gift with both hands and say, "This is just a small token of our appreciation. I hope it is not too burdensome for you to accept."',
                    culturalNote: 'This is the correct etiquette. Presenting with two hands and using humble language ("tsumaranai mono desu ga...") shows respect and politeness.'
                }
            ]
        }
    ]
  }
];

export const countryGuides = {
  japan: {
    name: 'Japan',
    image: 'guide-japan',
    etiquette: [
      {
        title: 'Bowing (Ojigi)',
        image: 'guide-japan-bowing',
        description: 'Bowing is the traditional greeting and a sign of respect. The depth and duration of the bow depend on the status of the person you are greeting. A simple nod of the head is often sufficient for foreigners in casual situations, but a deeper bow is expected in formal business settings.',
      },
      {
        title: 'Business Cards (Meishi)',
        image: 'guide-japan-meishi',
        description: 'Exchanging business cards is a formal ritual. Present your card with both hands, facing towards the recipient. Receive a card with both hands, study it carefully as a sign of respect, and place it on the table in front of you during the meeting. Never write on it or put it in your back pocket.',
      },
      {
        title: 'Gift Giving (Omiyage)',
        image: 'guide-japan-gift',
        description: 'Gift-giving is a central part of Japanese business culture, symbolizing appreciation and the desire to build a relationship. The presentation (wrapping) is as important as the gift itself. It is polite to present the gift with both hands and downplay its value by saying something like, "This is just a small token."',
      },
      {
        title: 'Punctuality',
        image: 'guide-japan-punctuality',
        description: 'Being on time is crucial. Arriving 5-10 minutes early for a business meeting is standard practice. Being late is considered a serious sign of disrespect.',
      },
      {
        title: 'Communication Style',
        image: 'guide-japan-communication',
        description: 'Communication is often indirect and high-context. "No" is rarely said directly. Instead, phrases like "it is difficult" (muzukashii) or "we will consider it" (kentou shimasu) are used to signal disagreement or refusal. Silence is a normal part of conversation and is used for thoughtful consideration.',
      },
      {
        title: 'Hierarchy and Seating (Kamiza/Shimoza)',
        image: 'guide-japan-seating',
        description: 'Understanding hierarchy is key. In meeting rooms or at dinners, the seat of honor (kamiza) is furthest from the door, reserved for the most senior person. The most junior person sits closest to the door (shimoza).',
      },
      {
        title: 'Consensus Building (Nemawashi)',
        image: 'guide-japan-nemawashi',
        description: '"Nemawashi" is the informal process of laying the groundwork and building consensus before a formal decision is made. Important decisions are rarely made in a meeting itself; the meeting is for the formal announcement. Discuss proposals one-on-one with key stakeholders beforehand to gain their support.',
      },
      {
        title: 'Chopstick Etiquette (Ohashi)',
        image: 'guide-japan-chopsticks',
        description: 'There are many rules for using chopsticks. Never stick them upright in a bowl of rice, as this resembles a funeral rite. Do not pass food from your chopsticks to another person\'s chopsticks. Rest them on a chopstick rest (hashioki) when not in use.',
      },
      {
        title: 'Drinking Etiquette (Nomikai)',
        image: 'guide-japan-drinking',
        description: 'At social gatherings, it is customary to pour drinks for others but not for yourself. Pay attention to your superiors\' glasses and refill them when they are getting empty. When someone pours for you, it is polite to hold your glass with both hands.',
      },
      {
        title: 'Honne and Tatemae (Private vs. Public Self)',
        image: 'guide-japan-honne-tatemae',
        description: 'This refers to the contrast between a person\'s true feelings (honne) and the public face they present (tatemae). In business, people may agree publicly to maintain harmony, while their true opinion is more complex. Understanding this duality is key to interpreting communication accurately.',
      }
    ],
  },
  korea: {
    name: 'South Korea',
    image: 'guide-korea',
    etiquette: [
      {
        title: 'Hierarchy and Respect for Elders (Jeong)',
        image: 'guide-korea-hierarchy',
        description: 'Respect for age and seniority is paramount. This concept, tied to "jeong" (a deep, emotional connection), dictates social interactions. Always greet the most senior person first. Use formal language and titles (like -nim) unless specifically invited to be casual. This hierarchy extends to all aspects of business, including who speaks first in meetings.',
      },
      {
        title: 'Business Cards (Myeongham)',
        image: 'guide-korea-meishi',
        description: 'Similar to Japan, the exchange of business cards (myeongham) is a formal ritual. Present and receive cards with both hands. Take a moment to read the card carefully, acknowledging their name and title, before placing it on the table. This shows respect for their position.',
      },
      {
        title: 'Drinking Culture (Hoesik)',
        image: 'guide-korea-hoesik',
        description: 'After-work dinners and drinks (hoesik) are crucial for team bonding and are often considered an extension of the workday. It is extremely important to accept a drink when offered by a senior. When drinking, turn your head to the side as a sign of respect. Never pour your own drink; always pour for others, starting with the most senior, and allow others to pour for you.',
      },
      {
        title: 'Nunchi (눈치)',
        image: 'guide-korea-nunchi',
        description: 'Having good "nunchi," or the subtle art of "reading the air," is a critical social skill. It involves being aware of the mood and dynamics of a group, understanding unspoken cues, and anticipating others\' needs to maintain harmony. It\'s about emotional intelligence and situational awareness.',
      },
      {
        title: 'Kibun (기분)',
        image: 'guide-korea-kibun',
        description: 'This refers to one\'s mood or state of mind. Maintaining a positive "kibun" for everyone in a group is important. Avoid causing someone to "lose face" or feel embarrassed, as this will damage their kibun and negatively impact the relationship and group harmony.',
      },
      {
        title: 'Personal Connections (Inmaek)',
        image: 'guide-korea-inmaek',
        description: '"Inmaek" refers to the network of personal connections that are vital for business success. These connections are often built on shared backgrounds like hometown, university (hakyeon), or military service. Business is often conducted based on these trusted relationships.',
      },
      {
        title: 'Palli-Palli (빨리빨리) Culture',
        image: 'guide-korea-palli-palli',
        description: 'The "hurry-hurry" culture emphasizes speed and efficiency. Expect things to move quickly, from project deadlines to internet speeds. While it drives productivity, it can also create a high-pressure environment. Being fast and responsive is highly valued.',
      },
      {
        title: 'Importance of Appearance',
        image: 'guide-korea-appearance',
        description: 'A professional and polished appearance is extremely important in the Korean business world. Dress is typically formal and conservative. How you present yourself is seen as a reflection of your respect for the company and the people you meet.',
      },
      {
        title: 'The Concept of "Uri" (우리)',
        image: 'guide-korea-uri',
        description: 'Meaning "we" or "our," the concept of "uri" reflects the collectivist nature of Korean society. Decisions are often made with the group\'s best interest in mind, and loyalty to the "in-group" (like one\'s company or team) is paramount. Teamwork and harmony are prized over individual ambition.',
      },
      {
        title: 'Gift Giving',
        image: 'guide-korea-gift',
        description: 'Gifts are a common way to build and maintain relationships. They should be of good quality and are always given and received with two hands. It is polite to refuse a gift once or twice before accepting. Unlike in some cultures, gifts are often opened later in private.',
      }
    ],
  },
  china: {
    name: 'China',
    image: 'guide-china',
    etiquette: [
      {
        title: 'Guanxi (关系)',
        image: 'guide-china-guanxi',
        description: 'Building a network of personal relationships and mutual obligation is fundamental to doing business. Trust and rapport are often established through social activities like dinners and banquets before business is finalized. Guanxi is a long-term investment.',
      },
      {
        title: 'Saving Face (面子, Mianzi)',
        image: 'guide-china-face',
        description: 'Causing someone to lose face—their public dignity, reputation, and prestige—can be very damaging. Avoid public criticism, showing excessive emotion, or putting someone in an awkward position. Give compliments and show respect to give face. It is a social currency.',
      },
      {
        title: 'Banquets and Toasting',
        image: 'guide-china-banquet',
        description: 'Business banquets are common and follow a specific protocol. The host gives the first toast. You should reciprocate by toasting your host later. When toasting someone of higher status, hold your glass lower than theirs. "Gān bēi!" (cheers) means you are expected to empty your glass.',
      },
      {
        title: 'Negotiation Style',
        image: 'guide-china-negotiation',
        description: 'Negotiations can be long, detailed, and non-linear. Chinese negotiators are often skilled at using time and patience to their advantage, and may revisit points already agreed upon. A signed contract is often seen as the beginning of a relationship that can be adapted, not the final word.',
      },
      {
        title: 'Gift Giving',
        image: 'guide-china-gift',
        description: 'Gifts are given to show respect and build guanxi. The gift should be of good quality, but not overly expensive to avoid any appearance of bribery. Refusing a gift several times before accepting is a common act of politeness. Gifts are generally not opened in front of the giver.',
      },
      {
        title: 'Seniority and Hierarchy',
        image: 'guide-china-seniority',
        description: 'Respect for age and rank is crucial. The most senior person in a room should always be acknowledged first and treated with the most deference. They will lead meetings, make final decisions, and be seated in the position of honor. Always address them by their formal title.',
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
