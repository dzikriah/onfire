'use server';
/**
 * @fileOverview Provides feedback on user responses in cultural role-play simulations.
 *
 * - analyzeResponse - Analyzes a user's response and provides feedback on cultural appropriateness and effectiveness.
 * - AnalyzeResponseInput - The input type for the analyzeResponse function.
 * - AnalyzeResponseOutput - The return type for the analyzeResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResponseInputSchema = z.object({
  scenario: z.string().describe('The description of the cultural role-play scenario.'),
  response: z.string().describe('The user response to be analyzed.'),
  culturalContext: z.string().describe('The relevant cultural context for the scenario.'),
});
export type AnalyzeResponseInput = z.infer<typeof AnalyzeResponseInputSchema>;

const AnalyzeResponseOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the cultural appropriateness and effectiveness of the response.'),
  suggestions: z.string().describe('Suggestions for improving communication in similar scenarios.'),
});
export type AnalyzeResponseOutput = z.infer<typeof AnalyzeResponseOutputSchema>;

export async function analyzeResponse(input: AnalyzeResponseInput): Promise<AnalyzeResponseOutput> {
  return analyzeResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culturalConsultantFeedbackPrompt',
  input: {schema: AnalyzeResponseInputSchema},
  output: {schema: AnalyzeResponseOutputSchema},
  prompt: `You are an AI cultural consultant. Analyze the user's response in the context of the given cultural scenario and provide feedback on its cultural appropriateness and effectiveness. Also, provide specific suggestions for improvement.

Scenario: {{{scenario}}}
Response: {{{response}}}
Cultural Context: {{{culturalContext}}}

Feedback:
`, // Ensure the LLM responds with feedback.
});

const analyzeResponseFlow = ai.defineFlow(
  {
    name: 'analyzeResponseFlow',
    inputSchema: AnalyzeResponseInputSchema,
    outputSchema: AnalyzeResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
