'use server';

import { z } from 'zod';
import { continueConversation } from '@/ai/flows/ai-cultural-consultant-chat';
import { logActivity } from '@/lib/activity';
import { getFirestore } from 'firebase-admin/firestore';
import {getAuth} from "firebase-admin/auth";

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ConversationInputSchema = z.object({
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
      data: null,
    };
  }
  try {
    const { prompt } = validatedFields.data;
    // We cannot get user from the client, so we will use a placeholder
    const user = { uid: 'user-placeholder' }; // In a real app, you'd get the authenticated user.

    // Log the activity
    // Note: We are not awaiting this to avoid blocking the response to the user.
    logActivity({
      userId: user.uid,
      type: 'chat',
      title: 'Started a new Expat AI Chat',
      description: `User prompt: "${prompt.substring(0, 50)}..."`,
    });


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
