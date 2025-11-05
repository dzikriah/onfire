'use server';
/**
 * @fileOverview Provides feedback on user-created cultural role-play scenarios.
 *
 * - analyzeCreatedScenario - Analyzes a user's created scenario and provides feedback.
 * - AnalyzeScenarioInput - The input type for the analyzeCreatedScenario function.
 * - AnalyzeScenarioOutput - The return type for the analyzeCreatedScenario function.
 */

import {ai} from '@/ai/genkit';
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
