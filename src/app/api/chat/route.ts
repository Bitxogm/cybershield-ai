import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limiter';
import { streamChat } from '@/lib/ollama';
import { getSystemPrompt } from '@/constants/system-prompts';
import { ChatRequestPayload, ApiErrorResponse } from '@/types/chat';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '127.0.0.1';
  
  const { allowed, remaining, retryAfter } = checkRateLimit(ip);
  const headers = {
    'X-RateLimit-Remaining': remaining.toString(),
    'Cache-Control': 'no-cache, no-store, must-revalidate',
  };

  if (!allowed) {
    const error: ApiErrorResponse = {
      error: 'Rate limit exceeded',
      code: 'rate_limit_exceeded',
      retryAfter,
    };
    return NextResponse.json(error, { 
      status: 429, 
      headers: { ...headers, 'Retry-After': retryAfter.toString() } 
    });
  }

  try {
    const { messages, mode, terminalContext }: ChatRequestPayload = await req.json();

    if (!messages || !Array.isArray(messages) || !mode) {
      return NextResponse.json({ error: 'Invalid payload', code: 'invalid_payload' }, { status: 400, headers });
    }

    let systemPrompt = getSystemPrompt(mode);
    
    if (terminalContext && terminalContext.length > 0) {
      systemPrompt += `\n\n[RECENT_TERMINAL_HISTORY]\n${terminalContext.join('\n')}\nUse this context to understand what the user is doing in their real Kali Linux terminal and offer proactive advice.`;
    }

    const stream = streamChat(systemPrompt, messages);

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            controller.enqueue(encoder.encode(JSON.stringify(chunk) + '\n'));
          }
          controller.close();
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        ...headers,
        'Content-Type': 'text/event-stream',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Internal server error', code: 'internal_error' }, { status: 500, headers });
  }
}
