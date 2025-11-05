'use server';

import {
  culturalConsultantChat,
  type ChatInput,
  type ChatOutput,
} from '@/ai/flows/ai-cultural-consultant-chat';
import { z } from 'zod';
import { MessageSchema } from '@/ai/flows/ai-cultural-consultant-chat';

const ChatRequestSchema = z.object({
  history: z.array(MessageSchema),
  prompt: z.string(),
  userId: z.string(),
});

export type ChatState = {
  isError: boolean;
  errorMessage?: string;
  response?: ChatOutput;
};

export async function submitPrompt(data: unknown): Promise<ChatState> {
  const validatedFields = ChatRequestSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      isError: true,
      errorMessage: 'Invalid chat data provided.',
    };
  }

  try {
    const result = await culturalConsultantChat(
      validatedFields.data as ChatInput
    );
    return {
      isError: false,
      response: result,
    };
  } catch (error) {
    console.error('Chat action error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      isError: true,
      errorMessage: `Failed to get response from AI: ${errorMessage}`,
    };
  }
}
