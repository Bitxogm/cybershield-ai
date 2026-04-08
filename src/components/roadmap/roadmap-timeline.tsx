"use client";

import React, { useState } from 'react';
import { ROADMAP_PHASES } from '@/constants/roadmap-data';
import { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { useRoadmapStore } from '@/store/roadmap-store';

export const RoadmapTimeline = () => {
  const { completedChallenges, toggleChallenge } = useRoadmapStore();
  const [openItems, setOpenItems] = useState<string[]>(['phase1', 'phase2']);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#00ff41]" />
          PATH TO PENTESTING
        </h3>
        <div className="flex gap-2">
          <Badge variant="cyber">Fases 1-5</Badge>
          <Badge variant="outline">2026-2027</Badge>
        </div>
      </div>

      <Accordion className="space-y-4">
        {ROADMAP_PHASES.map((phase) => (
          <AccordionItem key={phase.id} className="border border-white/5 bg-[#0a0a0f] rounded-xl overflow-hidden">
            <AccordionTrigger 
              isOpen={openItems.includes(phase.id)} 
              onClick={() => toggleItem(phase.id)}
              className="px-6 hover:bg-white/[0.02]"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-[#00ff41]/5 rounded-lg">
                  {phase.status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#00ff41]" />
                  ) : phase.status === 'in-progress' ? (
                    <Clock className="w-4 h-4 text-cyan-500 animate-pulse" />
                  ) : (
                    <Circle className="w-4 h-4 text-white/20" />
                  )}
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm tracking-tight">{phase.title}</p>
                  <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mt-0.5">
                    {phase.status.replace('-', ' ')}
                  </p>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent isOpen={openItems.includes(phase.id)} className="px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 py-2">
                {phase.techniques.map((tech) => {
                  const techId = `${phase.id}-${tech.toLowerCase().replace(/\s+/g, '-')}`;
                  const isDone = completedChallenges.includes(techId);
                  
                  return (
                    <div 
                      key={tech} 
                      onClick={() => toggleChallenge(techId)}
                      className="group flex items-center gap-3 p-3 rounded-lg border border-white/5 hover:border-[#00ff41]/30 hover:bg-[#00ff41]/5 transition-all cursor-pointer"
                    >
                      <div className={isDone ? "text-[#00ff41]" : "text-white/20 group-hover:text-white/40"}>
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
                      </div>
                      <span className={isDone ? "text-white text-sm" : "text-white/60 text-sm group-hover:text-white"}>
                        {tech}
                      </span>
                    </div>
                  );
                })}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};
