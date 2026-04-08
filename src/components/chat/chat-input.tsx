"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useChatStore } from '@/store/chat-store';
import { getModeConfig } from '@/constants/system-prompts';
import { cn } from '@/lib/utils';
import { ArrowUp, Square, Terminal, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

export const ChatInput = ({ onSendMessage, onStop }: { onSendMessage: (msg: string) => void, onStop: () => void }) => {
  const [input, setInput] = useState('');
  const { currentMode, isStreaming } = useChatStore();
  const config = getModeConfig(currentMode);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isStreaming) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent">
      <form 
        onSubmit={handleSubmit}
        className="max-w-4xl mx-auto relative group"
      >
        <div className={cn(
          "relative flex items-end gap-2 p-2 rounded-2xl border transition-all duration-300 shadow-2xl",
          "bg-[#0a0a0f] border-white/5 group-focus-within:border-[#00ff41]/40 group-focus-within:shadow-[0_0_30px_rgba(0,255,65,0.05)]"
        )}>
          <div className="shrink-0 p-3 text-white/20 group-focus-within:text-[#00ff41] transition-colors">
            <Terminal className="w-5 h-5" />
          </div>

          <Textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Instruct ${config.label}...`}
            className="w-full bg-transparent border-0 focus-visible:ring-0 text-white placeholder:text-white/20 py-3 resize-none max-h-[200px] custom-scrollbar"
          />

          <div className="flex items-center gap-3 pb-1 pr-1">
            <div className="hidden sm:flex items-center gap-4 mr-2 text-[10px] font-mono text-white/20 uppercase tracking-widest">
              <span>{input.length} / 4096</span>
            </div>

            {isStreaming ? (
              <Button
                type="button"
                onClick={onStop}
                variant="destructive"
                size="icon"
                className="rounded-xl h-10 w-10 animate-pulse"
              >
                <Square className="w-4 h-4 fill-current" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={!input.trim()}
                variant="cyber"
                size="icon"
                className={cn(
                  "rounded-xl h-10 w-10 transition-all duration-300",
                  input.trim() 
                    ? "bg-[#00ff41] text-[#09090b] shadow-[0_0_15px_rgba(0,255,65,0.3)] hover:scale-105 active:scale-95" 
                    : "bg-white/5 text-white/20 border-white/5 cursor-not-allowed"
                )}
              >
                <ArrowUp className="w-5 h-5 stroke-[3]" />
              </Button>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between px-2 text-[10px] font-mono uppercase tracking-widest text-white/20">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-3 h-3 text-[#00ff41]/40" />
              <span>Identity Hidden</span>
            </div>
            <span className="hidden md:inline text-[8px] border border-white/5 px-1.5 py-0.5 rounded italic">Ollama : Dolphin v2.6</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Shift + Enter for new line</span>
          </div>
        </div>
      </form>
    </div>
  );
};
