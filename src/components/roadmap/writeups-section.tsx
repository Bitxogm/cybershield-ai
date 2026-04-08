"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useRoadmapStore } from '@/store/roadmap-store';
import { COMPLETED_LABS } from '@/constants/roadmap-data';
import { FileText, Save, ExternalLink, ChevronDown, ChevronUp, FileOutput } from 'lucide-react';
import { generateProfessionalWriteup, downloadMarkdown } from '@/lib/writeup-generator';

interface WriteupsSectionProps {
  searchQuery?: string;
}

export const WriteupsSection = ({ searchQuery = '' }: WriteupsSectionProps) => {
  const { labNotes, setLabNote } = useRoadmapStore();
  const [expandedLab, setExpandedLab] = useState<string | null>(null);

  const filteredLabs = COMPLETED_LABS.filter(lab => 
    lab.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lab.techniques.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSaveNote = (id: string, note: string) => {
    setLabNote(id, note);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-500" />
          LAB WRITEUPS & NOTES
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredLabs.map((lab) => {
          const isExpanded = expandedLab === lab.id;
          const note = labNotes[lab.id] || '';

          return (
            <Card key={lab.id} className="bg-[#0a0a0f] border-white/5 overflow-hidden">
              <div 
                className="p-6 cursor-pointer hover:bg-white/[0.02] transition-all flex items-center justify-between"
                onClick={() => setExpandedLab(isExpanded ? null : lab.id)}
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-cyan-500/10 rounded-lg">
                    <FileText className="w-5 h-5 text-cyan-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{lab.name}</h4>
                    <p className="text-xs font-mono text-white/40 uppercase tracking-widest">{lab.platform} · {lab.difficulty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                   <div className="hidden md:flex gap-1">
                     {lab.techniques.slice(0, 2).map((t, idx) => (
                       <Badge key={idx} variant="outline" className="text-[9px] border-white/5">{t}</Badge>
                     ))}
                   </div>
                   {isExpanded ? <ChevronUp className="w-5 h-5 text-white/20" /> : <ChevronDown className="w-5 h-5 text-white/20" />}
                </div>
              </div>

              {isExpanded && (
                <CardContent className="border-t border-white/5 bg-black/20 p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <p className="text-xs font-mono text-[#00ff41] uppercase tracking-widest">Técnicas Empleadas</p>
                      <ul className="grid grid-cols-1 gap-2">
                        {lab.techniques.map((tech, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-white/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41]/40" />
                            {tech}
                          </li>
                        ))}
                      </ul>
                      {lab.flags && (
                        <div className="mt-6 p-4 rounded-lg bg-[#00ff41]/5 border border-[#00ff41]/10">
                          <p className="text-[10px] font-mono text-[#00ff41] uppercase tracking-widest mb-2">Flags Recuperadas</p>
                          <div className="space-y-1">
                            {Object.entries(lab.flags).map(([key, val]) => (
                               <div key={key} className="flex justify-between text-xs font-mono">
                                 <span className="text-white/40 uppercase">{key}:</span>
                                 <span className="text-white break-all text-right ml-4">{val}</span>
                               </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-mono text-cyan-500 uppercase tracking-widest">Notas Personales</p>
                        <Button 
                          variant="cyber" 
                          size="sm" 
                          className="h-7 text-[9px]"
                          onClick={(e) => { e.stopPropagation(); handleSaveNote(lab.id, note); }}
                        >
                          <Save className="w-3 h-3 mr-1" /> Guardar
                        </Button>
                      </div>
                      <Textarea 
                        placeholder="Escribe aquí tus observaciones, errores cometidos o comandos clave..."
                        className="min-h-[150px] bg-black/40 border-white/5 text-sm"
                        value={note}
                        onChange={(e) => setLabNote(lab.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="flex flex-col gap-3">
                        <Button 
                          variant="outline" 
                          className="w-full h-9 text-xs border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10"
                          onClick={(e) => {
                            e.stopPropagation();
                            const content = generateProfessionalWriteup({
                              ...lab,
                              notes: note
                            });
                            downloadMarkdown(`writeup-${lab.id}.md`, content);
                          }}
                        >
                          <FileOutput className="w-4 h-4 mr-2" /> Exportar Pro Writeup (.md)
                        </Button>
                        <Button variant="outline" className="w-full h-9 text-xs border-white/5 hover:bg-white/5 opacity-40 cursor-not-allowed">
                          <ExternalLink className="w-4 h-4 mr-2" /> Ver Writeup Completo (.md)
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};
