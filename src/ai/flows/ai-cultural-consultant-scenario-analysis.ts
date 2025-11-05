'use server';
/**
 * @fileOverview Provides feedback on user-created cultural role-play scenarios.
 *
 * - analyzeCreatedScenario - Analyzes a user's created scenario and provides feedback.
 * - AnalyzeScenarioInput - The input type for the analyzeCreatedScenario function.
 * - AnalyzeScenarioOutput - The return type for the analyzeCreatedScenario function.
 */

import {ai} from '@/ai/genkit';
import {
  AnalyzeScenarioInputSchema,
  AnalyzeScenarioOutputSchema,
  type AnalyzeScenarioInput,
  type AnalyzeScenarioOutput,
} from '@/ai/schemas';

export async function analyzeCreatedScenario(
  input: AnalyzeScenarioInput
): Promise<AnalyzeScenarioOutput> {
  return analyzeScenarioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeScenarioPrompt',
  input: {schema: AnalyzeScenarioInputSchema},
  output: {schema: AnalyzeScenarioOutputSchema},
  prompt: `You are an AI cultural consultant and an expert in instructional design. Your task is to analyze a user-created role-play scenario and provide constructive feedback.

The user has submitted the following scenario:

Title: {{{title}}}
Description: {{{description}}}
Core Question: {{{question}}}
Cultural Context: {{{culturalContext}}}

Please analyze this scenario based on the following criteria:
1.  **Clarity and Engagement:** Is the scenario clear, engaging, and easy to understand?
2.  **Cultural Nuance:** Does it effectively highlight a realistic cultural challenge or nuance?
3.  **Learning Objective:** Is the core question well-posed to facilitate a learning moment?
4.  **Completeness:** Is there any missing information that would make the scenario more effective?

Provide your feedback in a helpful and encouraging tone. Offer specific, actionable suggestions for improvement.
`,
});

const analyzeScenarioFlow = ai.defineFlow(
  {
    name: 'analyzeScenarioFlow',
    inputSchema: AnalyzeScenarioInputSchema,
    outputSchema: AnalyzeScenarioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
