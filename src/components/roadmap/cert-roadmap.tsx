"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Calendar, DollarSign, BookOpenCheck } from 'lucide-react';

const CERTS = [
  {
    name: "eJPT",
    fullName: "eLearnSecurity Junior Penetration Tester",
    timeline: "Mes 1-3",
    cost: "~200€",
    prep: "Preparación básica de redes y explotación inicial.",
    progress: 45,
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    borderColor: "border-blue-400/20"
  },
  {
    name: "CompTIA Linux+",
    fullName: "Linux Administration Fundamentals",
    timeline: "Mes 4-5",
    cost: "~350€",
    prep: "Administración avanzada de sistemas Linux.",
    progress: 80,
    color: "text-[#00ff41]",
    bgColor: "bg-[#00ff41]/10",
    borderColor: "border-[#00ff41]/20"
  },
  {
    name: "OSCP",
    fullName: "Offensive Security Certified Professional",
    timeline: "Mes 6-12",
    cost: "~1500€",
    prep: "La certificación reina. 24h de examen práctico.",
    progress: 15,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20"
  }
];

export const CertRoadmap = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-purple-500" />
          CERTIFICATION TIMELINE (2026-2027)
        </h3>
      </div>

      <div className="relative border-l-2 border-white/5 ml-4 space-y-12 pb-8">
        {CERTS.map((cert, idx) => (
          <div key={idx} className="relative pl-8">
            <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#09090b] border-2 ${cert.borderColor}`} />
            
            <Card className={`bg-[#0a0a0f] ${cert.borderColor}`}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className={`text-xl font-bold ${cert.color}`}>{cert.name}</h4>
                      <Badge variant="outline" className="border-white/5 text-white/40">{cert.fullName}</Badge>
                    </div>
                    <p className="text-sm text-white/60 max-w-xl">{cert.prep}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-white/20" />
                      <span className="text-xs font-mono text-white/60">{cert.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-white/20" />
                      <span className="text-xs font-mono text-white/60">{cert.cost}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-[10px] font-mono uppercase tracking-[0.2em] mb-1">
                    <span className="text-white/40">Progreso Estimado</span>
                    <span className={cert.color}>{cert.progress}%</span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                    <div
                      className={`h-full flex-1 transition-all ${cert.bgColor.replace('/10', '')}`}
                      style={{ width: `${cert.progress}%`, boxShadow: `0 0 10px ${cert.color}` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <button className="text-[10px] font-mono uppercase tracking-widest px-4 py-2 rounded border border-white/5 hover:bg-white/5 transition-all text-white/40 hover:text-white">
                    Recursos de estudio
                  </button>
                  <button className="text-[10px] font-mono uppercase tracking-widest px-4 py-2 rounded border border-white/5 hover:bg-white/5 transition-all text-white/40 hover:text-white">
                    Cheatsheet
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <Card className="bg-purple-500/5 border-purple-500/10">
        <CardContent className="p-6 flex items-center gap-4">
          <BookOpenCheck className="w-8 h-8 text-purple-500" />
          <div>
            <h4 className="font-bold text-white">Objetivo Estratégico</h4>
            <p className="text-sm text-white/60">Victor, tu experiencia en gestión industrial (Gestamp) es un valor añadido enorme para auditorías GRC y gestión de proyectos de seguridad.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
