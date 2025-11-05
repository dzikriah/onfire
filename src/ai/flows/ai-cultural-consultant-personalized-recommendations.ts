'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing personalized recommendations
 *   to users based on their performance in cultural role-play scenarios.
 *
 * - aiCulturalConsultantPersonalizedRecommendations -  A function that triggers the personalized recommendation flow.
 * - PersonalizedRecommendationsInput - The input type for the aiCulturalConsultantPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The output type for the aiCulturalConsultantPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {
  PersonalizedRecommendationsInputSchema,
  PersonalizedRecommendationsOutputSchema,
  type PersonalizedRecommendationsInput,
  type PersonalizedRecommendationsOutput,
} from '@/ai/schemas';

export async function aiCulturalConsultantPersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return aiCulturalConsultantPersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI cultural consultant providing personalized recommendations to users based on their performance in cultural role-play scenarios.

  Analyze the user's history and provide specific, actionable recommendations for improvement. Consider the user's desired cultural context if provided.

  User History:
  {{#each userHistory}}
  - Scenario ID: {{this.scenarioId}}
    - Score: {{this.score}}
    - Responses: {{JSONstringify this.responses}}
  {{/each}}

  {{#if desiredCulturalContext}}
  The user wants to improve their cultural intelligence in: {{desiredCulturalContext}}
  {{/if}}

  Provide recommendations and a summary of the user's strengths and weaknesses.
  Format the responses as bullet points for recommendations and a paragraph for the summary.
  `,
});

const aiCulturalConsultantPersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'aiCulturalConsultantPersonalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
