'use server';
/**
 * @fileOverview Provides feedback on user responses in cultural role-play simulations.
 *
 * - analyzeResponse - Analyzes a user's response and provides feedback on cultural appropriateness and effectiveness.
 * - AnalyzeResponseInput - The input type for the analyzeResponse function.
 * - AnalyzeResponseOutput - The return type for the analyzeResponse function.
 */

import {ai} from '@/ai/genkit';
import {
  AnalyzeResponseInputSchema,
  AnalyzeResponseOutputSchema,
  type AnalyzeResponseInput,
  type AnalyzeResponseOutput,
} from '@/ai/schemas';

export async function analyzeResponse(input: AnalyzeResponseInput): Promise<AnalyzeResponseOutput> {
  return analyzeResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culturalConsultantFeedbackPrompt',
  input: {schema: AnalyzeResponseInputSchema},
  output: {schema: AnalyzeResponseOutputSchema},
  prompt: `You are an AI cultural consultant. Your feedback must be direct, concise, and to-the-point.

Analyze the user's response in the context of the given cultural scenario and provide feedback on its cultural appropriateness and effectiveness.

Scenario: {{{scenario}}}
User's chosen response: {{{response}}}
Cultural Context: {{{culturalContext}}}

1.  **Feedback**: Directly explain *why* the user's response is effective or ineffective based on the cultural context. Be blunt but helpful.
2.  **Suggestions**: Provide a list of 3-5 specific, actionable suggestions for what to do instead or how to improve.

Your response must be in the specified JSON format.
`,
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
