"use client";

import React, { useEffect } from 'react';
import { useChatStore } from '@/store/chat-store';
import { useRoadmapStore } from '@/store/roadmap-store';
import { MODE_CONFIG } from '@/constants/system-prompts';
import { cn } from '@/lib/utils';
import { PlusCircle, Map, Sun, Moon, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export const CyberSidebar = () => {
  const { currentMode, setMode, clearChat } = useChatStore();
  const { theme, setTheme, initialize, isInitialized } = useRoadmapStore();
  const pathname = usePathname();

  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [initialize, isInitialized]);

  return (
    <aside className="hidden md:flex flex-col w-[280px] h-screen bg-[#0a0a0f] border-r border-[#00ff41]/10 p-4 transition-all duration-300 dark:bg-[#0a0a0f] bg-slate-50">
      <div className="mb-6">
        <h1 className="text-xl font-bold tracking-tighter flex items-center gap-2 text-[#00ff41]">
          <img src="/shield-logo.svg" alt="Logo" className="w-8 h-8 animate-pulse" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00ff41] to-cyan-500 glitch" data-text="CYBERSHIELD AI">
            CYBERSHIELD AI
          </span>
        </h1>
      </div>

      <div className="space-y-2 mb-6">
        <Link href="/" className="block">
          <Button 
            variant={pathname === '/' ? 'cyber' : 'ghost'} 
            className="w-full justify-start gap-3"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="uppercase tracking-widest text-xs">Chat Assistant</span>
          </Button>
        </Link>
        <Link href="/roadmap" className="block">
          <Button 
            variant={pathname === '/roadmap' ? 'cyber' : 'ghost'} 
            className="w-full justify-start gap-3"
          >
            <Map className="w-4 h-4" />
            <span className="uppercase tracking-widest text-xs">Roadmap</span>
          </Button>
        </Link>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
        {pathname === '/' && (
          <>
            <p className="text-[10px] font-mono text-[#00ff41]/40 uppercase tracking-[0.2em] mb-2 px-2">Operation Modes</p>
            {MODE_CONFIG.map((mode) => {
              const Icon = mode.icon;
              const isActive = currentMode === mode.id;

              return (
                <button
                  key={mode.id}
                  onClick={() => setMode(mode.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all duration-300 group relative overflow-hidden mb-2",
                    isActive 
                      ? "bg-[#09090b] border-[#00ff41]/40 shadow-[0_0_20px_rgba(0,255,65,0.1)]" 
                      : "bg-transparent border-white/5 hover:border-[#00ff41]/20 hover:bg-white/[0.02]"
                  )}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#00ff41] shadow-[0_0_10px_#00ff41]" />}
                  
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "p-2 rounded-lg transition-all duration-300",
                      isActive ? "bg-[#00ff41]/10" : "bg-white/5 group-hover:bg-[#00ff41]/5"
                    )}>
                      <Icon className={cn("w-5 h-5", isActive ? mode.color : "text-white/40")} />
                    </div>
                    <div>
                      <h3 className={cn(
                        "text-sm font-bold tracking-tight transition-colors",
                        isActive ? "text-white" : "text-white/60 group-hover:text-white"
                      )}>
                        {mode.label}
                      </h3>
                      <p className="text-[11px] font-mono text-white/40 leading-relaxed mt-1">
                        {mode.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </>
        )}
      </div>

      <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            {theme === 'dark' ? <Moon className="w-4 h-4 text-white/40" /> : <Sun className="w-4 h-4 text-yellow-500" />}
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Theme</span>
          </div>
          <Switch 
            checked={theme === 'light'} 
            onCheckedChange={(checked) => setTheme(checked ? 'light' : 'dark')} 
          />
        </div>
        
        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03]">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">System Operational</span>
        </div>
      </div>
    </aside>
  );
};
