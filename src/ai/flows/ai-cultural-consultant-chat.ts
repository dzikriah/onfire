
'use server';
/**
 * @fileOverview A cultural consultant chatbot for expats.
 *
 * - culturalConsultantChat - A function that handles the chat interaction.
 * - Message - The type for chat messages.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {logActivity} from '@/lib/activity';
import {getFirestore} from 'firebase-admin/firestore';
import {initializeApp, getApps, cert} from 'firebase-admin/app';

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
  : undefined;

if (getApps().length === 0) {
  initializeApp({
    credential: serviceAccount ? cert(serviceAccount) : undefined,
  });
}
const db = getFirestore();

export const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type Message = z.infer<typeof MessageSchema>;

export const ChatInputSchema = z.object({
  history: z.array(MessageSchema),
  prompt: z.string(),
  userId: z.string(),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

export const ChatOutputSchema = z.string();
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function culturalConsultantChat(
  input: ChatInput
): Promise<ChatOutput> {
  return culturalConsultantChatFlow(input);
}

const culturalConsultantChatFlow = ai.defineFlow(
  {
    name: 'culturalConsultantChatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async ({history, prompt, userId}) => {
    const chatHistory = history.map(msg => ({
      role: msg.role,
      content: [{text: msg.content}],
    }));

    const llmResponse = await ai.generate({
      prompt: prompt,
      history: chatHistory,
      model: 'googleai/gemini-2.5-flash',
      config: {
        // Optional: Adjust safety settings if needed
      },
      system: `You are Expat AI, a helpful and knowledgeable cultural consultant for professionals working abroad. Your tone is encouraging, supportive, and professional.

        - Provide clear, actionable advice.
        - When discussing cultural norms, explain the "why" behind them.
        - If a user's query is outside your expertise (e.g., legal or medical advice), gently state your limitation and suggest they consult a qualified professional.
        - Keep responses concise and easy to understand.`,
    });

    const responseText = llmResponse.text;

    // Log the interaction as a user activity
    await logActivity(db, {
      userId: userId,
      type: 'chat',
      title: 'Chat with Expat AI',
      description: `User asked: "${prompt.substring(0, 50)}..."`,
    });

    return responseText;
  }
);
