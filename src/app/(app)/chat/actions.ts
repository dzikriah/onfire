'use server';

import { continueConversation } from '@/ai/flows/ai-cultural-consultant-chat';
import { logActivity } from '@/lib/activity';
import { getFirestore } from 'firebase-admin/firestore';
import { initializeApp, getApps, App } from 'firebase-admin/app';
import { ConversationInputSchema } from '@/ai/schemas';

export type ChatState = {
  isError: boolean;
  errorMessage?: string;
  response?: string;
};

// --- Inisialisasi Firebase Admin SDK di server ---
let adminApp: App;
if (!getApps().length) {
  // Jika tidak ada aplikasi yang diinisialisasi, buat satu
  adminApp = initializeApp();
} else {
  // Jika sudah ada, dapatkan aplikasi default
  adminApp = getApps()[0];
}

const db = getFirestore(adminApp);
// --- Akhir Inisialisasi ---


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
    const { prompt, history, userId } = validatedFields.data;

    // Log the activity using the server-side Admin SDK
    await logActivity(db, {
      userId: userId,
      type: 'chat',
      title: 'Started a new Expat AI Chat',
      description: `User prompt: "${prompt.substring(0, 50)}..."`,
    });

    const result = await continueConversation(
      { history, prompt, userId }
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
