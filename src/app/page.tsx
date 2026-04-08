"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useChatStore } from '@/store/chat-store';
import { CyberSidebar } from '@/components/sidebar/cyber-sidebar';
import { ChatHeader } from '@/components/chat/chat-header';
import { ChatMessages } from '@/components/chat/chat-messages';
import { ChatInput } from '@/components/chat/chat-input';
import { TerminalPanel } from '@/components/chat/terminal-panel';
import { ShieldAlert, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const { currentMode, addUserMessage, addAssistantChunk, finalizeAssistantMessage, setError, setStreaming, messages, terminalHistory, setTerminalHistory } = useChatStore();
  const [health, setHealth] = useState<{ status: string, ollama: boolean, model: string } | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Health check polling
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/health');
        const data = await res.json();
        setHealth(data);
      } catch {
        setHealth({ status: 'offline', ollama: false, model: 'none' });
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 15000);
    return () => clearInterval(interval);
  }, []);

  // History polling
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch('/api/system/history');
        if (res.ok) {
          const data = await res.json();
          setTerminalHistory(data.history);
        }
      } catch (e) {
        console.error('Failed to fetch history:', e);
      }
    };

    fetchHistory();
    const interval = setInterval(fetchHistory, 10000); // Every 10s
    return () => clearInterval(interval);
  }, [setTerminalHistory]);

  const handleSendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    addUserMessage(content);
    setStreaming(true);

    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content }],
          mode: currentMode,
          terminalContext: terminalHistory,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Connection failed');
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error('Readable stream not supported');

      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const data = JSON.parse(line);
            if (data.content) {
              addAssistantChunk(data.content);
            }
          } catch (e) {
            console.error('Error parsing stream chunk:', e);
          }
        }
      }
    } catch (err: unknown) {
      const e = err as Error;
      if (e.name !== 'AbortError') {
        setError(e.message || 'An unexpected error occurred in the neural link.');
      }
    } finally {
      finalizeAssistantMessage();
      abortControllerRef.current = null;
    }
  }, [currentMode, messages, addUserMessage, addAssistantChunk, finalizeAssistantMessage, setError, setStreaming, terminalHistory]);

  const handleStop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      finalizeAssistantMessage();
    }
  }, [finalizeAssistantMessage]);

  // Handle suggested prompts
  useEffect(() => {
    const handlePrompt = (e: CustomEvent<string>) => {
      handleSendMessage(e.detail);
    };
    window.addEventListener('cybershield:prompt', handlePrompt as EventListener);
    return () => window.removeEventListener('cybershield:prompt', handlePrompt as EventListener);
  }, [handleSendMessage]);

  return (
    <main className="flex h-screen bg-[#09090b] overflow-hidden">
      <CyberSidebar />
      
      <div className="flex-1 flex flex-col relative">
        <ChatHeader />
        
        <div className={cn(
          "absolute top-16 right-6 z-40 transition-all duration-500 transform translate-y-2",
          health?.status === 'ok' ? "opacity-100" : "opacity-0"
        )}>
           <div className="px-3 py-1.5 rounded-lg border border-[#00ff41]/20 bg-[#00ff41]/5 flex items-center gap-2">
             <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
             <span className="text-[10px] font-mono text-[#00ff41] uppercase tracking-widest">Ollama Online</span>
           </div>
        </div>

        {health?.status !== 'ok' && (
           <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 p-4 w-full max-w-lg mt-4">
             <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 backdrop-blur-md flex items-center justify-between">
                <div className="flex items-center gap-4">
                   <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
                   <div>
                     <h3 className="text-sm font-bold text-red-500 uppercase tracking-widest">Link Degraded</h3>
                     <p className="text-[10px] font-mono text-red-500/60 uppercase">Ollama service unreachable or model missing</p>
                   </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-red-500/10 text-red-500 text-[10px] font-mono uppercase tracking-widest">
                   Connecting...
                </div>
             </div>
           </div>
        )}

        <ChatMessages />
        <ChatInput onSendMessage={handleSendMessage} onStop={handleStop} />
        <TerminalPanel />

        {/* System Terminal Overlay (Visual Only) */}
        <div className="absolute bottom-32 left-6 hidden lg:block opacity-10 pointer-events-none">
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-4 h-4 text-[#00ff41]" />
            <span className="text-[10px] font-mono text-[#00ff41] uppercase tracking-widest">System Log</span>
          </div>
          <div className="space-y-1">
            <p className="text-[8px] font-mono text-white/40">[INITIALIZING_CORE...] ACCESS_GRANTED</p>
            <p className="text-[8px] font-mono text-white/40">[ENCRYPTING_CONNECTION...] SUCCESS</p>
            <p className="text-[8px] font-mono text-white/40">[TUNNEL_STABLE...] READY</p>
          </div>
        </div>
      </div>
    </main>
  );
}
