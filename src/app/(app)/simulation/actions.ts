
'use server';

import {
  analyzeResponse,
  AnalyzeResponseInput,
} from '@/ai/flows/ai-cultural-consultant-feedback';
import { z } from 'zod';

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
  suggestions?: string;
  isError: boolean;
};

export async function getFeedback(formData: FormData): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    scenario: formData.get('scenario'),
    response: formData.get('response'),
    culturalContext: formData.get('culturalContext'),
  });

  if (!validatedFields.success) {
    // Joining all issues to provide more comprehensive error feedback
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

    