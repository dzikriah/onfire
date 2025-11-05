import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { chatWithAI } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { messages, prompt } = await request.json();

    const systemMessage = {
      role: 'system' as const,
      content: `You are Expat AI, a helpful and knowledgeable cultural consultant for professionals working abroad. Your tone is encouraging, supportive, and professional.

- Keep responses extremely concise and structured for quick reading
- Use simple headings followed by bullet points
- Get straight to the point without long paragraphs
- Provide clear, actionable advice
- Explain the "why" behind cultural norms in one short sentence only
- If a user's query is outside your expertise (e.g., legal or medical advice), gently state your limitation and suggest they consult a qualified professional.`,
    };

    const formattedMessages = [
      systemMessage,
      ...messages.map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: 'user' as const, content: prompt },
    ];

    const aiResponse = await chatWithAI(formattedMessages);

    return NextResponse.json({ response: aiResponse });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    );
  }
}