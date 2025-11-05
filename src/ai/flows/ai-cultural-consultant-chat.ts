'use server';

import { chatWithAI } from '@/lib/openai';

export type Message = {
  role: 'user' | 'model';
  content: string;
};

export type ChatInput = {
  history: Message[];
  prompt: string;
  userId: string;
};

export type ChatOutput = string;

export async function culturalConsultantChat(
  input: ChatInput
): Promise<ChatOutput> {
  const { history, prompt } = input;

  // Convert history to OpenAI format
  const messages = history.map(msg => ({
    role: msg.role === 'model' ? 'assistant' as const : 'user' as const,
    content: msg.content
  }));

  // Add system message at the beginning
  const systemMessage = {
    role: 'system' as const,
    content: `You are Expat AI, a helpful and knowledgeable cultural consultant for professionals working abroad. Your tone is encouraging, supportive, and professional.

- **CRITICAL: Your responses MUST be extremely concise and structured for quick reading.**
- Use simple headings (e.g., "Key Steps") followed by bullet points.
- **DO NOT use markdown like '###' for headings.**
- Get straight to the point. Do not use long paragraphs.
- Provide clear, actionable advice.
- Explain the "why" behind cultural norms in one short sentence only.
- If a user's query is outside your expertise (e.g., legal or medical advice), gently state your limitation and suggest they consult a qualified professional.`
  };

  const allMessages = [systemMessage, ...messages];

  try {
    const response = await chatWithAI([...allMessages, { role: 'user', content: prompt }]);
    return response;
  } catch (error) {
    console.error('Chat error:', error);
    throw new Error('Failed to get response from AI');
  }
}