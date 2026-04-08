"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { COMPLETED_LABS, PENDING_LABS } from '@/constants/roadmap-data';
import { Terminal, Shield, ExternalLink, HardDrive } from 'lucide-react';

interface LabGridProps {
  type: 'completed' | 'pending';
  limit?: number;
  searchQuery?: string;
}

export const LabGrid = ({ type, limit, searchQuery = '' }: LabGridProps) => {
  const allLabs = type === 'completed' ? COMPLETED_LABS : PENDING_LABS;
  
  const filteredLabs = allLabs.filter(lab => 
    lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lab.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lab.techniques.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const displayLabs = limit ? filteredLabs.slice(0, limit) : filteredLabs;

  if (displayLabs.length === 0) {
    return (
      <div className="py-12 text-center border border-dashed border-white/5 rounded-xl">
        <p className="text-white/20 font-mono text-sm uppercase tracking-widest">No se han encontrado laboratorios</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          {type === 'completed' ? <Shield className="w-5 h-5 text-[#00ff41]" /> : <Terminal className="w-5 h-5 text-yellow-500" />}
          {type === 'completed' ? 'LABS COMPLETADOS' : 'OBJETIVOS PENDIENTES'}
        </h3>
        <Badge variant={type === 'completed' ? 'cyber' : 'pending'}>
          {filteredLabs.length} Maquinas
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayLabs.map((lab) => (
          <Card key={lab.id} className="group hover:border-[#00ff41]/40 hover:shadow-[0_0_20px_rgba(0,255,65,0.05)] transition-all">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <Badge variant="outline" className="border-white/10 text-white/40 mb-2">
                  {lab.platform}
                </Badge>
                <div className="flex items-center gap-2">
                  {lab.type === 'windows' ? <HardDrive className="w-4 h-4 text-blue-400" /> : <Terminal className="w-4 h-4 text-[#00ff41]" />}
                </div>
              </div>
              <CardTitle className="text-xl group-hover:text-[#00ff41] transition-colors">{lab.name}</CardTitle>
              <CardDescription>{lab.difficulty}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1 mt-4">
                {lab.techniques.map((tech) => (
                  <Badge key={tech} variant="secondary" className="bg-white/5 border-transparent text-[9px] hover:bg-[#00ff41]/20 hover:text-[#00ff41]">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-6 flex gap-2">
                <button className="flex-1 py-2 px-4 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest hover:bg-[#00ff41]/10 hover:border-[#00ff41]/30 transition-all flex items-center justify-center gap-2">
                  <ExternalLink className="w-3 h-3" />
                  Writeup
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
