"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LIBRARY_RESOURCES } from '@/constants/roadmap-data';
import { BookOpen, ExternalLink, Shield, Wrench, GraduationCap } from 'lucide-react';

interface ResourceLibraryProps {
  searchQuery?: string;
}

export const ResourceLibrary = ({ searchQuery = '' }: ResourceLibraryProps) => {
  const categories = [
    { id: 'ctf', name: 'CTF Platforms', icon: Shield, items: LIBRARY_RESOURCES.ctf },
    { id: 'tools', name: 'Online Tools', icon: Wrench, items: LIBRARY_RESOURCES.tools },
    { id: 'refs', name: 'References', icon: BookOpen, items: LIBRARY_RESOURCES.refs },
    { id: 'certs', name: 'Certifications', icon: GraduationCap, items: LIBRARY_RESOURCES.certs },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const filteredItems = cat.items.filter(item => {
          const name = typeof item === 'string' ? item : item.name;
          return name.toLowerCase().includes(searchQuery.toLowerCase());
        });

        if (filteredItems.length === 0) return null;

        return (
          <Card key={cat.id} className="bg-[#0a0a0f] border-white/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Icon className="w-4 h-4 text-[#00ff41]" />
                {cat.name.toUpperCase()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-2">
                {filteredItems.map((item, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-[#00ff41]/20 hover:bg-[#00ff41]/5 transition-all group cursor-pointer"
                  >
                    <div className="flex flex-col">
                      <span className="text-sm text-white group-hover:text-[#00ff41] transition-colors font-medium">
                        {typeof item === 'string' ? item : item.name}
                      </span>
                      {typeof item !== 'string' && (
                        <span className="text-[10px] text-white/40 font-mono mt-0.5 uppercase tracking-tighter">
                          {item.desc || item.prep}
                        </span>
                      )}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-[#00ff41]" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
