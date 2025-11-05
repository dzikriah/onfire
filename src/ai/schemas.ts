import {z} from 'genkit';

export const AnalyzeScenarioInputSchema = z.object({
  title: z.string().describe('The title of the scenario.'),
  description: z.string().describe('The description of the scenario.'),
  question: z.string().describe('The core question or decision the user must make.'),
  culturalContext: z.string().describe('The cultural context of the scenario.'),
});
export type AnalyzeScenarioInput = z.infer<typeof AnalyzeScenarioInputSchema>;

export const AnalyzeScenarioOutputSchema = z.object({
  feedback: z.string().describe('Constructive feedback on the scenario design.'),
  suggestions: z
    .array(z.string())
    .describe('Specific suggestions for improving the scenario.'),
});
export type AnalyzeScenarioOutput = z.infer<
  typeof AnalyzeScenarioOutputSchema
>;

export const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type Message = z.infer<typeof MessageSchema>;


export const ConversationInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history.'),
  prompt: z.string().describe('The latest user prompt.'),
  userId: z.string().describe("The user's unique ID."),
});
export type ConversationInput = z.infer<typeof ConversationInputSchema>;

export const ConversationOutputSchema = z.object({
  response: z.string().describe("The AI's response."),
});
export type ConversationOutput = z.infer<typeof ConversationOutputSchema>;

export const AnalyzeResponseInputSchema = z.object({
  scenario: z.string().describe('The description of the cultural role-play scenario.'),
  response: z.string().describe('The user response to be analyzed.'),
  culturalContext: z.string().describe('The relevant cultural context for the scenario.'),
});
export type AnalyzeResponseInput = z.infer<typeof AnalyzeResponseInputSchema>;

export const AnalyzeResponseOutputSchema = z.object({
  feedback: z.string().describe('A concise, to-the-point analysis of why the chosen response is or isn\'t effective in the given cultural context. Explain the cultural reasoning directly.'),
  suggestions: z.array(z.string()).describe('A list of specific, actionable suggestions for improving communication in similar scenarios. Each suggestion should be a clear, practical tip.'),
});
export type AnalyzeResponseOutput = z.infer<typeof AnalyzeResponseOutputSchema>;

export const PersonalizedRecommendationsInputSchema = z.object({
  userHistory: z
    .array(z.object({
      scenarioId: z.string(),
      score: z.number().min(0).max(100).describe('The user\'s score in the scenario (0-100).'),
      responses: z.record(z.string(), z.string()).describe('The user\'s responses in the scenario.'),
    }))
    .describe('The user\'s history of interactions with different scenarios.'),
  desiredCulturalContext: z.string().optional().describe('The cultural context the user wants to improve in.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

export const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('Personalized recommendations for improving cultural intelligence.'),
  summary: z.string().describe('A summary of the user\'s strengths and weaknesses.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export const GenerateCulturalScenarioInputSchema = z.object({
  prompt: z.string().describe('A description of the desired role-play scenario.'),
});
export type GenerateCulturalScenarioInput = z.infer<
  typeof GenerateCulturalScenarioInputSchema
>;

export const GenerateCulturalScenarioOutputSchema = z.object({
  scenario: z.string().describe('The generated role-play scenario.'),
});
export type GenerateCulturalScenarioOutput = z.infer<
  typeof GenerateCulturalScenarioOutputSchema
>;
