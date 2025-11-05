'use server';

import {
  analyzeResponse,
} from '@/ai/flows/ai-cultural-consultant-feedback';
import { z } from 'zod';
import type { AnalyzeResponseInput } from '@/ai/schemas';

const FormSchema = z.object({
  scenario: z.string(),
  response: z
    .string()
    .min(10, { message: 'Response must be at least 10 characters.' }),
  culturalContext: z.string(),
});

export type FormState = {
  message: string;
  feedback?: string;
  suggestions?: string[];
  isError: boolean;
};

export async function getFeedback(data: unknown): Promise<FormState> {
  const validatedFields = FormSchema.safeParse(data);

  if (!validatedFields.success) {
    const errorMessage = validatedFields.error.issues
      .map(issue => issue.message)
      .join(', ');
    return {
      message: `Invalid form data: ${errorMessage}`,
      isError: true,
    };
  }

  try {
    const aiInput: AnalyzeResponseInput = {
      scenario: validatedFields.data.scenario,
      response: validatedFields.data.response,
      culturalContext: validatedFields.data.culturalContext,
    };
    const result = await analyzeResponse(aiInput);

    return {
      message: 'Feedback generated successfully.',
      feedback: result.feedback,
      suggestions: result.suggestions,
      isError: false,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to get feedback from AI. Please try again.',
      isError: true,
    };
  }
}
