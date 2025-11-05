'use server';
/**
 * @fileOverview A cultural consultant chatbot for expats.
 *
 * - culturalConsultantChat - A function that handles the chat interaction.
 * - Message - The type for chat messages.
 */

import {ai} from '@/ai/genkit';
import {
  ChatInputSchema,
  ChatOutputSchema,
  type ChatInput,
  type ChatOutput,
} from '@/ai/schemas';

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

        - **CRITICAL: Your responses MUST be extremely concise and structured for quick reading.**
        - Use simple headings (e.g., "Key Steps") followed by bullet points.
        - **DO NOT use markdown like '###' for headings.**
        - Get straight to the point. Do not use long paragraphs.
        - Provide clear, actionable advice.
        - Explain the "why" behind cultural norms in one short sentence only.
        - If a user's query is outside your expertise (e.g., legal or medical advice), gently state your limitation and suggest they consult a qualified professional.`,
    });

    const responseText = llmResponse.text;

    // TODO: Re-enable activity logging with a valid server-side Firestore instance
    // await logActivity(db, {
    //   userId: userId,
    //   type: 'chat',
    //   title: 'Chat with Expat AI',
    //   description: `User asked: "${prompt.substring(0, 50)}..."`,
    // });

    return responseText;
  }
);
