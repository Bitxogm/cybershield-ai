"use client";

import React from 'react';
import { useChatStore } from '@/store/chat-store';
import { getModeConfig } from '@/constants/system-prompts';
import { cn } from '@/lib/utils';
import { Menu, Terminal, Cpu } from 'lucide-react';

export const ChatHeader = () => {
  const { currentMode } = useChatStore();
  const config = getModeConfig(currentMode);
  const Icon = config.icon;

  return (
    <header className="h-16 border-b border-[#00ff41]/10 bg-[#09090b]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 text-white/40 hover:text-[#00ff41] transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-3">
          <div className={cn("p-1.5 rounded-lg bg-[#00ff41]/10 border border-[#00ff41]/20", config.color)}>
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight uppercase tracking-widest text-[#00ff41]">
              {config.label}
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Active Connection</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3 h-3" />
            <span>Bash v5.2</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3 h-3" />
            <span>LLM Core: Online</span>
          </div>
        </div>
        
        <div className="px-3 py-1 rounded-full border border-[#00ff41]/20 bg-[#00ff41]/5 text-[10px] font-mono text-[#00ff41] uppercase tracking-widest">
          Encrypted Session
        </div>
      </div>
    </header>
  );
};
