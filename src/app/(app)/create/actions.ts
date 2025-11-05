'use server';

import {
  analyzeCreatedScenario,
} from '@/ai/flows/ai-cultural-consultant-scenario-analysis';
import type { AnalyzeScenarioInput, AnalyzeScenarioOutput } from '@/ai/schemas';
import { AnalyzeScenarioInputSchema } from '@/ai/schemas';


export type AIResponseState = {
  isError: boolean;
  message: string;
  data: AnalyzeScenarioOutput | null;
};

export async function getScenarioFeedback(
  data: unknown
): Promise<AIResponseState> {
  const validatedFields = AnalyzeScenarioInputSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      isError: true,
      message: 'Invalid form data provided.',
      data: null,
    };
  }

  try {
    const result = await analyzeCreatedScenario(
      validatedFields.data as AnalyzeScenarioInput
    );
    return {
      isError: false,
      message: 'Analysis complete.',
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      isError: true,
      message: 'Failed to get feedback from AI. Please try again.',
      data: null,
    };
  }
}
