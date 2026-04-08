"use client";

import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useChatStore } from '@/store/chat-store';
import { getModeConfig } from '@/constants/system-prompts';
import { cn } from '@/lib/utils';
import { Shield, ShieldCheck, Terminal, Copy, Check, Info, Play, AlertCircle, Download } from 'lucide-react';
import { ChatMessage, CyberMode } from '@/types/chat';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const ChatMessages = () => {
  const { messages, currentMode, isStreaming, error } = useChatStore();
  const [mounted, setMounted] = React.useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  if (messages.length === 0) {
    return <WelcomeScreen />;
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-8 pb-32 custom-scrollbar">
      {messages.map((m, i) => (
        <MessageItem key={i} message={m} mode={currentMode} mounted={mounted} />
      ))}
      
      {isStreaming && messages[messages.length - 1]?.role !== 'assistant' && (
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-[#00ff41]/10 border border-[#00ff41]/20">
            <Terminal className="w-5 h-5 text-[#00ff41] animate-pulse" />
          </div>
          <div className="space-y-2">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-bounce delay-75" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-bounce delay-150" />
            </div>
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              Processing data stream...
            </p>
          </div>
        </div>
      )}

      {error && (
        <Card className="border-red-500/20 bg-red-500/5">
          <CardContent className="p-4 text-red-500 text-sm font-mono flex items-center gap-3">
            <Shield className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

const WelcomeScreen = () => {
  const { currentMode } = useChatStore();
  const config = getModeConfig(currentMode);

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-4xl mx-auto space-y-12">
      <div className="relative group">
        <div className="absolute inset-0 bg-[#00ff41]/20 blur-3xl group-hover:bg-[#00ff41]/30 transition-all rounded-full" />
        <div className="relative p-6 rounded-full border border-[#00ff41]/20 bg-[#09090b] flex items-center justify-center">
          <img 
            src="/shield-logo.svg" 
            alt="CyberShield AI" 
            className="w-32 h-32 animate-pulse drop-shadow-[0_0_15px_rgba(0,255,65,0.4)]"
          />
        </div>
      </div>

      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold uppercase tracking-[0.25em] text-[#00ff41]">
          CyberShield AI
        </h1>
        <p className="text-sm font-mono text-white/40 tracking-widest uppercase">
          Advanced Cybersecurity Intelligence Core
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {config.prompts.map((prompt, i) => (
          <Card 
            key={i}
            onClick={() => window.dispatchEvent(new CustomEvent('cybershield:prompt', { detail: prompt }))}
            className="cursor-pointer bg-white/2 border border-white/5 hover:border-[#00ff41]/30 hover:bg-[#00ff41]/5 transition-all group"
          >
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <Terminal className="w-4 h-4 text-[#00ff41]/40 group-hover:text-[#00ff41] transition-colors" />
                <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest group-hover:text-[#00ff41]/40 transition-colors">
                  Suggested Inquiry
                </span>
              </div>
              <p className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">
                {prompt}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-yellow-500/20 bg-yellow-500/5 flex items-start gap-4 max-w-xl">
        <Info className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
        <p className="text-[11px] font-mono leading-relaxed text-yellow-500/60 uppercase tracking-widest">
          Disclaimer: This AI is for educational and authorized research only. 
          Use of these tools for unauthorized access is strictly prohibited.
        </p>
      </div>
    </div>
  );
};

const MessageItem = ({ message, mode, mounted }: { message: ChatMessage, mode: CyberMode, mounted: boolean }) => {
  const isUser = message.role === 'user';
  const config = getModeConfig(mode);

  return (
    <div className={cn("flex flex-col gap-3", isUser ? "items-end" : "items-start")}>
      <div className={cn(
        "flex gap-4 max-w-[85%] md:max-w-[75%]",
        isUser ? "flex-row-reverse" : "flex-row"
      )}>
        <div className={cn(
          "shrink-0 p-2 rounded-lg border h-fit mt-1",
          isUser 
            ? "bg-white/5 border-white/10" 
            : `bg-[#00ff41]/10 border-[#00ff41]/20 ${config.color}`
        )}>
          {isUser ? <Terminal className="w-5 h-5 text-white/60" /> : <Shield className="w-5 h-5" />}
        </div>

        <Card className={cn(
          "transition-all duration-300 relative group border-white/5 overflow-hidden",
          isUser 
            ? "bg-[#0a0a0f] text-white" 
            : "bg-[#09090b] text-white"
        )}>
          {isUser && <div className={cn("absolute right-0 top-0 bottom-0 w-1", config.color.replace('text-', 'bg-'))} />}
          {!isUser && <div className={cn("absolute left-0 top-0 bottom-0 w-1", config.color.replace('text-', 'bg-'))} />}

          <CardContent className="p-5">
            <div className="prose prose-invert max-w-none text-sm leading-relaxed tracking-wide font-mono">
              <ReactMarkdown
                components={{
                  code({ inline, className, children, ...props }: { inline?: boolean, className?: string, children?: React.ReactNode }) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <div className="code-block-wrapper">
                        <div className="code-block-header">
                          <span className="language-label">{match[1]}</span>
                          <div className="flex items-center gap-2">
                            <DownloadButton content={String(children).replace(/\n$/, '')} language={match[1]} />
                            <ExecuteButton command={String(children).replace(/\n$/, '')} />
                            <CopyButton text={String(children).replace(/\n$/, '')} />
                          </div>
                        </div>
                        <SyntaxHighlighter
                          style={oneDark}
                          language={match[1]}
                          PreTag="div"
                          className="code-block-content"
                          {...props}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code className="px-1.5 py-0.5 rounded-md bg-[#00ff41]/10 text-[#00ff41] font-mono text-xs border border-[#00ff41]/20" {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
            
            <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
                {mounted && message.timestamp ? new Date(message.timestamp).toLocaleTimeString() : 'PENDING'}
              </span>
              <div className="flex items-center gap-3">
                {!isUser && (
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3 h-3 text-[#00ff41]/40" />
                    <Badge variant="cyber" className="text-[8px] h-4">SECURE_ORIGIN</Badge>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const ExecuteButton = ({ command }: { command: string }) => {
  const [status, setStatus] = React.useState<'idle' | 'running' | 'success' | 'error'>('idle');

  const handleExecute = async () => {
    const id = Math.random().toString(36).substring(7);
    const timestamp = new Date().toISOString();
    
    setStatus('running');
    
    window.dispatchEvent(new CustomEvent('cybershield:terminal-log', {
      detail: { id, command, stdout: '', stderr: '', status: 'pending', timestamp }
    }));

    try {
      const res = await fetch('/api/system/terminal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setStatus('success');
        window.dispatchEvent(new CustomEvent('cybershield:terminal-log', {
          detail: { id, command, stdout: data.stdout, stderr: data.stderr, status: 'success', timestamp }
        }));
      } else {
        throw new Error(data.error || 'Execution failed');
      }
    } catch (err: unknown) {
      const e = err as Error;
      setStatus('error');
      window.dispatchEvent(new CustomEvent('cybershield:terminal-log', {
        detail: { id, command, stdout: '', stderr: e.message, status: 'error', timestamp }
      }));
    } finally {
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleExecute}
      disabled={status === 'running'}
      className={cn(
        "h-7 px-2 text-[10px] uppercase font-mono border",
        status === 'idle' && "bg-[#00ff41]/5 border-[#00ff41]/20 text-[#00ff41]/60",
        status === 'running' && "bg-yellow-500/10 border-yellow-500/20 text-yellow-500",
        status === 'success' && "bg-green-500/10 border-green-500/20 text-green-500",
        status === 'error' && "bg-red-500/10 border-red-500/20 text-red-500"
      )}
    >
      {status === 'idle' && <><Play className="w-3 h-3 mr-1" /> Run</>}
      {status === 'running' && "Busy"}
      {status === 'success' && <Check className="w-3 h-3" />}
      {status === 'error' && <AlertCircle className="w-3 h-3" />}
    </Button>
  );
};

const DownloadButton = ({ content, language }: { content: string, language: string }) => {
  const [downloading, setDownloading] = React.useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const extensions: Record<string, string> = {
      'python': 'py', 'javascript': 'js', 'typescript': 'ts', 'bash': 'sh', 
      'shell': 'sh', 'sh': 'sh', 'json': 'json', 'markdown': 'md', 'css': 'css', 'html': 'html',
    };
    
    const ext = extensions[language.toLowerCase()] || 'txt';
    const filename = `cybershield_${Math.random().toString(36).substring(7)}.${ext}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloading(false), 2000);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDownload}
      className="h-7 px-2 border-white/10"
    >
      {downloading ? (
        <Check className="w-3 h-3 text-[#00ff41]" />
      ) : (
        <Download className="w-3 h-3 text-white/40" />
      )}
    </Button>
  );
};

const CopyButton = ({ text }: { text: string }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      className="h-7 px-2 border-white/10"
    >
      {copied ? (
        <Check className="w-3 h-3 text-[#00ff41]" />
      ) : (
        <Copy className="w-3 h-3 text-white/40" />
      )}
    </Button>
  );
};
