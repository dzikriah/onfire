'use server';

import { z } from 'zod';
import { continueConversation } from '@/ai/flows/ai-cultural-consultant-chat';
import { logActivity } from '@/lib/activity';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ConversationInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history.'),
  prompt: z.string().describe('The latest user prompt.'),
  userId: z.string(),
});

export type ConversationInput = z.infer<typeof ConversationInputSchema>;


export type ChatState = {
  isError: boolean;
  errorMessage?: string;
  response?: string;
};

if (getApps().length === 0) {
  initializeApp();
}
const db = getFirestore();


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
    const { prompt, userId, history } = validatedFields.data;

    // Log the activity
    logActivity(db, {
      userId: userId,
      type: 'chat',
      title: 'Started a new Expat AI Chat',
      description: `User prompt: "${prompt.substring(0, 50)}..."`,
    });

    const result = await continueConversation(
      { history, prompt }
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
