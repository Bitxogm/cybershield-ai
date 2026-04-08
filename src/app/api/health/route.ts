import { NextResponse } from 'next/server';
import { healthCheck, getConfig } from '@/lib/ollama';

export async function GET() {
  const { model } = getConfig();
  const status = await healthCheck();
  
  return NextResponse.json({
    status: status.ok && status.modelExists ? 'ok' : 'degraded',
    ollama: status.ok,
    model: status.modelExists ? model : 'missing',
    timestamp: new Date().toISOString(),
    error: status.error,
  });
}
