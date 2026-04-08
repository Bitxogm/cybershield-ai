import { ChatMessage } from '@/types/chat';

export class OllamaError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = 'OllamaError';
  }
}

export function getConfig() {
  const config = {
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'dolphin-llama3.1:8b',
  };
  console.log('[OLLAMA CONFIG]', {
    baseUrl: config.baseUrl,
    model: config.model,
    nodeEnv: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
  return config;
}

export async function healthCheck() {
  const { baseUrl } = getConfig();
  const url = `${baseUrl}/api/tags`;
  
  console.log('[HEALTH CHECK] Iniciando...', {
    url,
    timestamp: new Date().toISOString(),
  });

  try {
    const startTime = Date.now();
    
    const response = await fetch(url, {
      signal: AbortSignal.timeout(10000),
    });
    
    const duration = Date.now() - startTime;
    console.log('[HEALTH CHECK] Respuesta recibida', {
      status: response.status,
      statusText: response.statusText,
      duration: `${duration}ms`,
      headers: {
        contentType: response.headers.get('content-type'),
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[HEALTH CHECK] Error - Ollama no responde bien', {
        status: response.status,
        statusText: response.statusText,
        errorText: errorText.substring(0, 200),
      });
      throw new OllamaError('Ollama service not responding', response.status);
    }

    const data = await response.json();
    console.log('[HEALTH CHECK] Modelos disponibles:', {
      totalModels: data.models?.length || 0,
      models: data.models?.map((m: any) => m.name) || [],
    });

    const { model } = getConfig();
    const modelExists = data.models?.some((m: any) => m.name.includes(model));
    
    console.log('[HEALTH CHECK] Verificación completa', {
      ok: true,
      modelExists,
      requiredModel: model,
    });

    return { ok: true, modelExists };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error('[HEALTH CHECK] FALLÓ', {
      error: errorMsg,
      url,
      timestamp: new Date().toISOString(),
      errorType: error instanceof Error ? error.constructor.name : typeof error,
      stack: error instanceof Error ? error.stack : undefined,
    });
    return { ok: false, error: errorMsg };
  }
}

export async function* streamChat(systemPrompt: string, userMessages: ChatMessage[]) {
  const { baseUrl, model } = getConfig();
  const url = `${baseUrl}/api/chat`;
  
  const messages = [
    { role: 'system', content: systemPrompt },
    ...userMessages.map(m => ({ role: m.role, content: m.content })),
  ];

  const payload = {
    model,
    messages,
    stream: true,
    options: {
      temperature: 0.7,
      top_p: 0.9,
      num_predict: 4096,
    },
  };

  console.log('[STREAM CHAT] Iniciando petición', {
    url,
    model,
    messageCount: messages.length,
    timestamp: new Date().toISOString(),
  });

  let response;
  try {
    const startTime = Date.now();
    
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(60000),
    });

    const duration = Date.now() - startTime;
    console.log('[STREAM CHAT] Respuesta inicial recibida', {
      status: response.status,
      statusText: response.statusText,
      duration: `${duration}ms`,
      contentType: response.headers.get('content-type'),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[STREAM CHAT] Error en la respuesta', {
        status: response.status,
        statusText: response.statusText,
        body: errorText.substring(0, 500),
      });
      throw new OllamaError(errorText || 'Failed to connect to Ollama', response.status);
    }
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error('[STREAM CHAT] FALLÓ conexión inicial', {
      error: errorMsg,
      url,
      model,
      timestamp: new Date().toISOString(),
      errorType: error instanceof Error ? error.constructor.name : typeof error,
    });
    throw error;
  }

  const reader = response?.body?.getReader();
  if (!reader) {
    console.error('[STREAM CHAT] No se puede leer el stream - reader es null');
    throw new OllamaError('Failed to read from stream');
  }

  const decoder = new TextDecoder();
  let buffer = '';
  let chunkCount = 0;
  let contentReceived = '';

  try {
    console.log('[STREAM CHAT] Comenzando lectura del stream...');
    
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        console.log('[STREAM CHAT] Stream completado', {
          totalChunks: chunkCount,
          contentLength: contentReceived.length,
        });
        break;
      }

      chunkCount++;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        if (!line.trim()) continue;
        
        let chunk;
        try {
          chunk = JSON.parse(line);
        } catch (e) {
          console.error('[STREAM CHAT] Error parseando JSON', {
            line: line.substring(0, 100),
            error: e instanceof Error ? e.message : String(e),
          });
          continue;
        }

        if (chunk.message?.content) {
          contentReceived += chunk.message.content;
          yield { content: chunk.message.content };
        }

        if (chunk.done) {
          console.log('[STREAM CHAT] Modelo indicó "done"');
          break;
        }
      }
    }
  } catch (error) {
    console.error('[STREAM CHAT] Error durante lectura del stream', {
      error: error instanceof Error ? error.message : String(error),
      chunkCount,
      contentLength: contentReceived.length,
    });
    throw error;
  } finally {
    reader.releaseLock();
    console.log('[STREAM CHAT] Reader liberado');
  }
}
