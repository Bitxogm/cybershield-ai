"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PROGRESS_AREAS } from '@/constants/roadmap-data';
import { Target } from 'lucide-react';

import { SkillRadarChart } from './skill-radar-chart';

interface SkillProgressProps {
  full?: boolean;
  searchQuery?: string;
}

export const SkillProgress = ({ full, searchQuery = '' }: SkillProgressProps) => {
  const filteredSkills = PROGRESS_AREAS.filter(skill => 
    skill.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const displaySkills = full ? filteredSkills : filteredSkills.slice(0, 4);

  return (
    <Card className="bg-[#0a0a0f] border-white/5 h-fit">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg flex items-center gap-2">
          <Target className="w-5 h-5 text-[#00ff41]" />
          SKILL PROGRESSION
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <SkillRadarChart />
        
        {displaySkills.map((skill) => {
          const Icon = skill.icon;
          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2 text-white/60">
                  <Icon className="w-3.5 h-3.5" />
                  <span className="uppercase tracking-widest">{skill.name}</span>
                </div>
                <span className="text-[#00ff41]">{skill.value}%</span>
              </div>
              <Progress value={skill.value} className="h-1.5" />
            </div>
          );
        })}
        
        {!full && filteredSkills.length > 4 && (
          <div className="pt-2 text-center">
            <p className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em]">
              + {filteredSkills.length - 4} categorías adicionales
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
