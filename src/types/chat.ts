export type CyberMode = 'pentesting-web' | 'malware-analysis' | 'privilege-escalation' | 'networking' | 'general-assistant';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: number;
}

export interface ChatRequestPayload {
  messages: ChatMessage[];
  mode: CyberMode;
  terminalContext?: string[];
}

export interface StreamChunk {
  content: string;
}

export interface ApiErrorResponse {
  error: string;
  code: ApiErrorCode;
  retryAfter?: number;
}

export type ApiErrorCode = 'rate_limit_exceeded' | 'invalid_payload' | 'llm_service_unavailable' | 'internal_error';

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
}
