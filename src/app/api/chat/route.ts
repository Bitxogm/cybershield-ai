import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/rate-limiter';
import { healthCheck, streamChat } from '@/lib/ollama';
import { getSystemPrompt } from '@/constants/system-prompts';
import { ChatRequestPayload, ApiErrorResponse } from '@/types/chat';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || '127.0.0.1';
  const requestId = Math.random().toString(36).substring(7);
  
  console.log(`[CHAT API - ${requestId}] Nueva solicitud`, {
    ip,
    timestamp: new Date().toISOString(),
    nodeEnv: process.env.NODE_ENV,
  });
  
  const { allowed, remaining, retryAfter } = checkRateLimit(ip);
  const headers = {
    'X-RateLimit-Remaining': remaining.toString(),
    'Cache-Control': 'no-cache, no-store, must-revalidate',
  };

  if (!allowed) {
    console.warn(`[CHAT API - ${requestId}] Rate limit excedido para IP`, { ip, retryAfter });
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
    let payload: ChatRequestPayload;
    try {
      payload = await req.json();
    } catch (parseError) {
      console.error(`[CHAT API - ${requestId}] Error parseando JSON del request`, {
        error: parseError instanceof Error ? parseError.message : String(parseError),
      });
      return NextResponse.json({ error: 'Invalid JSON', code: 'invalid_json' }, { status: 400, headers });
    }

    const { messages, mode, terminalContext } = payload;
    
    console.log(`[CHAT API - ${requestId}] Payload recibido`, {
      messageCount: messages?.length,
      mode,
      terminalContextLength: terminalContext?.length || 0,
    });

    if (!messages || !Array.isArray(messages) || !mode) {
      console.error(`[CHAT API - ${requestId}] Payload inválido`, {
        hasMessages: !!messages,
        isArray: Array.isArray(messages),
        hasMode: !!mode,
      });
      return NextResponse.json({ error: 'Invalid payload', code: 'invalid_payload' }, { status: 400, headers });
    }

    console.log(`[CHAT API - ${requestId}] Verificando salud de Ollama...`);
    const ollamaStatus = await healthCheck();
    
    if (!ollamaStatus.ok) {
      console.error(`[CHAT API - ${requestId}] Ollama no está disponible`, {
        error: ollamaStatus.error,
        modelExists: ollamaStatus.modelExists,
      });
      return NextResponse.json(
        {
          error: `Ollama unavailable: ${ollamaStatus.error || 'unknown error'}`,
          code: 'ollama_unavailable',
        },
        { status: 503, headers }
      );
    }

    console.log(`[CHAT API - ${requestId}] Ollama OK, iniciando stream...`);

    let systemPrompt = getSystemPrompt(mode);
    
    if (terminalContext && terminalContext.length > 0) {
      systemPrompt += `\n\n[RECENT_TERMINAL_HISTORY]\n${terminalContext.join('\n')}\nUse this context to understand what the user is doing in their real Kali Linux terminal and offer proactive advice.`;
    }

    const stream = streamChat(systemPrompt, messages);

    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          console.log(`[CHAT API - ${requestId}] Stream iniciado`);
          let chunkCount = 0;
          
          for await (const chunk of stream) {
            chunkCount++;
            controller.enqueue(encoder.encode(JSON.stringify(chunk) + '\n'));
            
            if (chunkCount % 10 === 0) {
              console.log(`[CHAT API - ${requestId}] Stream progreso: ${chunkCount} chunks`);
            }
          }
          
          console.log(`[CHAT API - ${requestId}] Stream completado`, { totalChunks: chunkCount });
          controller.close();
        } catch (error) {
          console.error(`[CHAT API - ${requestId}] Error en stream`, {
            error: error instanceof Error ? error.message : String(error),
            errorType: error instanceof Error ? error.constructor.name : typeof error,
          });
          controller.error(error);
        }
      },
    });

    console.log(`[CHAT API - ${requestId}] Enviando respuesta con stream`);
    return new Response(readableStream, {
      headers: {
        ...headers,
        'Content-Type': 'text/event-stream',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('[CHAT API] Error no capturado', {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json({ error: 'Internal server error', code: 'internal_error' }, { status: 500, headers });
  }
}
