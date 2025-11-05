import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function chatWithAI(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000,
    });

    return response.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to get AI response');
  }
}

export async function analyzeResponse(
  scenario: string,
  response: string,
  culturalContext: string
): Promise<{ feedback: string; suggestions: string[] }> {
  const systemPrompt = `You are an AI cultural consultant. Analyze the user's response in a cultural scenario and provide:
1. Direct feedback on why the response is effective or ineffective
2. 3-5 specific, actionable suggestions for improvement

Be concise and practical.`;

  const userPrompt = `Scenario: ${scenario}
User's Response: ${response}
Cultural Context: ${culturalContext}

Provide feedback and suggestions in JSON format:
{
  "feedback": "your feedback here",
  "suggestions": ["suggestion 1", "suggestion 2", "suggestion 3"]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0]?.message?.content || '{}');
    return result;
  } catch (error) {
    console.error('OpenAI Analysis Error:', error);
    throw new Error('Failed to analyze response');
  }
}