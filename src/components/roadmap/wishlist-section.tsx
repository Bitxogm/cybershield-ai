"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useRoadmapStore } from '@/store/roadmap-store';
import { Star, Plus, Trash2, CheckCircle2, Clock, PlayCircle } from 'lucide-react';

interface WishlistSectionProps {
  searchQuery?: string;
}

export const WishlistSection = ({ searchQuery = '' }: WishlistSectionProps) => {
  const { wishlist, addToWishlist, updateWishlistStatus } = useRoadmapStore();
  const [newName, setNewName] = useState('');
  const [newPlatform, setNewPlatform] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName && newPlatform) {
      addToWishlist({
        name: newName,
        platform: newPlatform,
        difficulty: 'Por determinar',
        status: 'pending'
      });
      setNewName('');
      setNewPlatform('');
    }
  };

  const filteredWishlist = wishlist.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.platform.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500" />
          MÁQUINAS PENDIENTES (WISHLIST)
        </h3>
      </div>

      <Card className="bg-[#0a0a0f] border-[#00ff41]/10 border-dashed">
        <CardContent className="p-6">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input 
              placeholder="Nombre de la máquina..." 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="bg-black/40 border-white/5"
            />
            <Input 
              placeholder="Plataforma (ej. HackMyVM)..." 
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value)}
              className="bg-black/40 border-white/5"
            />
            <Button type="submit" variant="cyber" className="w-full">
              <Plus className="w-4 h-4 mr-2" /> Añadir a mi lista
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredWishlist.map((machine) => (
          <Card key={machine.id} className="bg-[#0a0a0f] border-white/5">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={
                  machine.status === 'completed' ? "text-[#00ff41]" : 
                  machine.status === 'in-progress' ? "text-cyan-500" : "text-white/20"
                }>
                  {machine.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : 
                   machine.status === 'in-progress' ? <PlayCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{machine.name}</h4>
                  <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{machine.platform}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select 
                  className="bg-black/40 border border-white/5 text-[10px] font-mono text-white/60 rounded px-2 py-1 outline-none focus:border-[#00ff41]/40"
                  value={machine.status}
                  onChange={(e) => updateWishlistStatus(machine.id, e.target.value as any)}
                >
                  <option value="pending">Pendiente</option>
                  <option value="in-progress">En Progreso</option>
                  <option value="completed">Completada</option>
                </select>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/20 hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
