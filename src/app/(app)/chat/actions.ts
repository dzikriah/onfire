'use server';

import { z } from 'zod';
import { continueConversation } from '@/ai/flows/ai-cultural-consultant-chat';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const ConversationInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history.'),
  prompt: z.string().describe('The latest user prompt.'),
});
export type ConversationInput = z.infer<typeof ConversationInputSchema>;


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
