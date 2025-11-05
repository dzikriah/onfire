'use server';

import { continueConversation } from '@/ai/flows/ai-cultural-consultant-chat';
import { logActivity } from '@/lib/activity';
import { initializeFirebase } from '@/firebase';
import { ConversationInputSchema, type ConversationInput } from '@/ai/schemas';

export type ChatState = {
  isError: boolean;
  errorMessage?: string;
  response?: string;
};

const { firestore: db } = initializeFirebase();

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
    // The schema now expects `userId`, which we'll pull from the validated data.
    const { prompt, history, userId } = validatedFields.data;

    // Log the activity
    logActivity(db, {
      userId: userId, // Pass the userId from the validated data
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
