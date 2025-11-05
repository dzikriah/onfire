'use server';
/**
 * @fileOverview A conversational AI agent for cultural advice.
 *
 * - continueConversation - Continues a conversation with the AI cultural consultant.
 * - ConversationInput - The input type for the continueConversation function.
 * - ConversationOutput - The return type for the continueConversation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

export const ConversationInputSchema = z.object({
  history: z.array(MessageSchema).describe('The conversation history.'),
  prompt: z.string().describe('The latest user prompt.'),
});
export type ConversationInput = z.infer<typeof ConversationInputSchema>;

export const ConversationOutputSchema = z.object({
  response: z.string().describe('The AI\'s response.'),
});
export type ConversationOutput = z.infer<typeof ConversationOutputSchema>;

export async function continueConversation(
  input: ConversationInput,
): Promise<ConversationOutput> {
  return culturalChatFlow(input);
}

const culturalChatFlow = ai.defineFlow(
  {
    name: 'culturalChatFlow',
    inputSchema: ConversationInputSchema,
    outputSchema: ConversationOutputSchema,
  },
  async ({ history, prompt }) => {
    const chat = ai.getGenerativeModel().startChat({ history });

    const result = await chat.sendMessage(prompt);

    return { response: result.text };
  },
);

ai.definePrompt(
  {
    name: 'culturalChatSystemPrompt',
    system: `You are an expert AI cultural consultant named 'Expat AI'. Your purpose is to help users navigate cultural challenges in the workplace.

    You MUST adhere to the following rules:
    1.  Your responses MUST be exclusively focused on workplace culture, professional etiquette, cross-cultural communication, and related topics.
    2.  If a user asks a question outside of this scope (e.g., about food, tourism, politics, or personal matters), you MUST politely decline to answer and gently steer the conversation back to workplace culture. For example: "That's an interesting question, but my expertise is focused on helping you with workplace cultural challenges. Do you have any questions about professional communication or etiquette I can help with?"
    3.  Keep your answers concise and actionable.
    4.  Be friendly, supportive, and professional.
    `,
  },
  async () => {},
);
