"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ARSENAL_TOOLS } from '@/constants/roadmap-data';
import { Wrench, Terminal, Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ToolArsenalProps {
  limit?: number;
  searchQuery?: string;
}

export const ToolArsenal = ({ limit, searchQuery = '' }: ToolArsenalProps) => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const filteredTools = ARSENAL_TOOLS.filter(tool => 
    tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displayTools = limit ? filteredTools.slice(0, limit) : filteredTools;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (displayTools.length === 0) {
    return (
      <div className="py-12 text-center border border-dashed border-white/5 rounded-xl col-span-full">
        <p className="text-white/20 font-mono text-sm uppercase tracking-widest">No se han encontrado herramientas</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 col-span-full">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Wrench className="w-5 h-5 text-cyan-500" />
          ARSENAL DE HERRAMIENTAS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {displayTools.map((tool) => (
          <Card key={tool.name} className="bg-[#0a0a0f] border-white/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-3xl -mr-12 -mt-12 group-hover:bg-cyan-500/10 transition-all" />
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#00ff41]">{tool.name}</CardTitle>
                <Terminal className="w-4 h-4 text-white/20" />
              </div>
              <CardDescription className="line-clamp-2">{tool.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mt-2">
                <pre className="p-4 rounded-lg bg-black/40 border border-white/5 text-[11px] font-mono text-cyan-500 overflow-x-auto whitespace-pre-wrap break-all">
                  <code>{tool.command}</code>
                </pre>
                <button 
                  onClick={() => copyToClipboard(tool.command, tool.name)}
                  className="absolute top-3 right-3 p-2 rounded-md bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all"
                >
                  {copiedIndex === tool.name ? <Check className="w-3 h-3 text-[#00ff41]" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
