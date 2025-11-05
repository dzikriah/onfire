'use server';
/**
 * @fileOverview An AI agent that generates role-play scenarios based on user prompts.
 *
 * - generateCulturalScenario - A function that generates a cultural role-play scenario.
 * - GenerateCulturalScenarioInput - The input type for the generateCulturalScenario function.
 * - GenerateCulturalScenarioOutput - The return type for the generateCulturalScenario function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCulturalScenarioInputSchema = z.object({
  prompt: z.string().describe('A description of the desired role-play scenario.'),
});
export type GenerateCulturalScenarioInput = z.infer<
  typeof GenerateCulturalScenarioInputSchema
>;

const GenerateCulturalScenarioOutputSchema = z.object({
  scenario: z.string().describe('The generated role-play scenario.'),
});
export type GenerateCulturalScenarioOutput = z.infer<
  typeof GenerateCulturalScenarioOutputSchema
>;

export async function generateCulturalScenario(
  input: GenerateCulturalScenarioInput
): Promise<GenerateCulturalScenarioOutput> {
  return generateCulturalScenarioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCulturalScenarioPrompt',
  input: {schema: GenerateCulturalScenarioInputSchema},
  output: {schema: GenerateCulturalScenarioOutputSchema},
  prompt: `You are an AI cultural consultant who is creating a role-play scenario. The user has provided the following description:

{{{prompt}}}

Create a detailed role-play scenario based on this description. The scenario should include characters, setting, and a conflict arising from cultural differences. The scenario should be detailed and engaging, suitable for users to step into and explore different cultural perspectives. Make sure the scenario involves some potential misunderstandings that the user can learn from. Focus on real-world challenges that people may face.
`,
});

const generateCulturalScenarioFlow = ai.defineFlow(
  {
    name: 'generateCulturalScenarioFlow',
    inputSchema: GenerateCulturalScenarioInputSchema,
    outputSchema: GenerateCulturalScenarioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
