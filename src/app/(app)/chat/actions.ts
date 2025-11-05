'use server';

import {
  continueConversation,
  ConversationInputSchema,
  type ConversationInput,
} from '@/ai/flows/ai-cultural-consultant-chat';

export type ChatState = {
  isError: boolean;
  errorMessage?: string;
  response?: string;
};

export async function submitPrompt(
  data: unknown,
): Promise<ChatState> {
  const validatedFields = ConversationInputSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      isError: true,
      errorMessage: 'Invalid input provided.',
    };
  }
  try {
    const result = await continueConversation(
      validatedFields.data as ConversationInput,
    );
    return {
      isError: false,
      response: result.response,
    };
  } catch (error) {
    console.error(error);
    return {
      isError: true,
      errorMessage: 'Failed to get a response from the AI. Please try again.',
    };
  }
}
