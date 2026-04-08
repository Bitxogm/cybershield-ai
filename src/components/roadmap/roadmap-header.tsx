"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Flame, Target, Star } from 'lucide-react';
import { COMPLETED_LABS, PENDING_LABS } from '@/constants/roadmap-data';

interface RoadmapHeaderProps {
  streak: number;
}

export const RoadmapHeader = ({ streak }: RoadmapHeaderProps) => {
  const completedCount = COMPLETED_LABS.length;
  const pendingCount = PENDING_LABS.length;
  const totalCount = completedCount + pendingCount;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="bg-[#00ff41]/5 border-[#00ff41]/10">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-[#00ff41]/10 rounded-lg">
            <Trophy className="w-6 h-6 text-[#00ff41]" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{completedCount}</p>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Labs Completados</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-orange-500/5 border-orange-500/10">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-orange-500/10 rounded-lg">
            <Flame className="w-6 h-6 text-orange-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{streak}</p>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Días de Racha</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-cyan-500/5 border-cyan-500/10">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 rounded-lg">
            <Target className="w-6 h-6 text-cyan-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">Intermediate</p>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Nivel Actual</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-purple-500/5 border-purple-500/10">
        <CardContent className="p-6 flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg">
            <Star className="w-6 h-6 text-purple-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{pendingCount}</p>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Labs Pendientes</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
