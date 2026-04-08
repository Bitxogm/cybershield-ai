"use client";

import React from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';
import { calculateSkillData } from '@/lib/skill-utils';
import { useRoadmapStore } from '@/store/roadmap-store';

export const SkillRadarChart = () => {
  const { completedChallenges } = useRoadmapStore();
  const data = calculateSkillData(completedChallenges);

  return (
    <div className="w-full h-[300px] flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#ffffff10" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#ffffff40', fontSize: 10, fontWeight: 'bold' }} 
          />
          <Radar
            name="Skills"
            dataKey="A"
            stroke="#00ff41"
            fill="#00ff41"
            fillOpacity={0.2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};
