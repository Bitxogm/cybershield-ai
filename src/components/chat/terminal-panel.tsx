"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, X, Trash2, ChevronDown, ChevronUp, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TerminalLog {
  id: string;
  command: string;
  stdout: string;
  stderr: string;
  status: 'pending' | 'success' | 'error';
  timestamp: string;
}

export const TerminalPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<TerminalLog[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleLog = (e: any) => {
      const newLog = e.detail;
      setLogs(prev => [...prev, newLog]);
      setIsOpen(true);
    };
    window.addEventListener('cybershield:terminal-log', handleLog);
    return () => window.removeEventListener('cybershield:terminal-log', handleLog);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const clearLogs = () => setLogs([]);

  return (
    <div className={cn(
      "fixed bottom-0 right-0 z-50 transition-all duration-500 ease-in-out",
      isOpen ? "w-full lg:w-[450px] h-[400px]" : "w-12 h-12 m-6"
    )}>
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-3 rounded-full bg-[#00ff41]/10 border border-[#00ff41]/20 hover:bg-[#00ff41]/20 transition-all group shadow-lg shadow-[#00ff41]/5"
        >
          <Terminal className="w-6 h-6 text-[#00ff41] animate-pulse group-hover:scale-110 transition-transform" />
        </button>
      ) : (
        <div className="w-full h-full bg-[#09090b]/95 backdrop-blur-xl border-t lg:border-l border-[#00ff41]/20 flex flex-col shadow-2xl shadow-black">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#00ff41]/10 bg-[#00ff41]/5">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-[#00ff41]" />
              <span className="text-[10px] font-mono text-[#00ff41] uppercase tracking-[0.2em] font-bold">System Bridge Terminal</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={clearLogs}
                className="p-1.5 hover:bg-white/5 rounded text-white/40 hover:text-white transition-colors"
                title="Clear Logs"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/5 rounded text-white/40 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Logs Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[11px]">
            {logs.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center opacity-20 space-y-2">
                <Terminal className="w-8 h-8" />
                <p className="uppercase tracking-widest text-[8px]">No active processes</p>
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="border border-white/5 bg-white/[0.02] rounded-lg overflow-hidden">
                  <div className="px-3 py-2 bg-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2 truncate">
                      {log.status === 'success' ? (
                        <CheckCircle2 className="w-3 h-3 text-[#00ff41]" />
                      ) : log.status === 'error' ? (
                        <AlertCircle className="w-3 h-3 text-red-500" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                      )}
                      <span className="text-white/60 truncate">$ {log.command}</span>
                    </div>
                    <span className="text-[8px] text-white/20 shrink-0">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  {(log.stdout || log.stderr) && (
                    <div className="p-3 bg-black/40 overflow-x-auto">
                      {log.stdout && <pre className="text-[#00ff41]/80 whitespace-pre-wrap mb-2">{log.stdout}</pre>}
                      {log.stderr && <pre className="text-red-400/80 whitespace-pre-wrap">{log.stderr}</pre>}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer Status */}
          <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-4 text-[8px] font-mono uppercase tracking-widest text-white/30">
              <span>Status: Connected</span>
              <span>Port: 3000</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
          </div>
        </div>
      )}
    </div>
  );
};
