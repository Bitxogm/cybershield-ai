import { ChatMessage } from '@/types/chat';

export class OllamaError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = 'OllamaError';
  }
}

export function getConfig() {
  return {
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'dolphin-llama3.1:8b',
  };
}

export async function healthCheck() {
  const { baseUrl } = getConfig();
  try {
    const response = await fetch(`${baseUrl}/api/tags`);
    if (!response.ok) throw new OllamaError('Ollama service not responding', response.status);
    const data = await response.json();
    const modelExists = data.models?.some((m: any) => m.name.includes(getConfig().model));
    return { ok: true, modelExists };
  } catch (error) {
    return { ok: false, error: (error as Error).message };
  }
}

export async function* streamChat(systemPrompt: string, userMessages: ChatMessage[]) {
  const { baseUrl, model } = getConfig();
  const messages = [
    { role: 'system', content: systemPrompt },
    ...userMessages.map(m => ({ role: m.role, content: m.content })),
  ];

  const response = await fetch(`${baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages,
      stream: true,
      options: {
        temperature: 0.7,
        top_p: 0.9,
        num_predict: 4096,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new OllamaError(errorData.error || 'Failed to connect to Ollama', response.status);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new OllamaError('Failed to read from stream');

  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const chunk = JSON.parse(line);
          if (chunk.message?.content) {
            yield { content: chunk.message.content };
          }
          if (chunk.done) break;
        } catch (e) {
          console.error('Error parsing JSON chunk:', e);
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
