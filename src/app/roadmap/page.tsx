"use client";

import React, { useState } from 'react';
import { useRoadmapStore } from '@/store/roadmap-store';
import { 
  Trophy, 
  Target, 
  Search, 
  Download, 
  Map as MapIcon,
  BookOpen,
  Wrench,
  GraduationCap,
  LayoutDashboard,
  FileCode,
  PenLine,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CyberSidebar } from '@/components/sidebar/cyber-sidebar';
import { RoadmapHeader } from '@/components/roadmap/roadmap-header';
import { RoadmapTimeline } from '@/components/roadmap/roadmap-timeline';
import { LabGrid } from '@/components/roadmap/lab-grid';
import { ToolArsenal } from '@/components/roadmap/tool-arsenal';
import { SkillProgress } from '@/components/roadmap/skill-progress';
import { ResourceLibrary } from '@/components/roadmap/resource-library';
import { WriteupsSection } from '@/components/roadmap/writeups-section';
import { WishlistSection } from '@/components/roadmap/wishlist-section';
import { CertRoadmap } from '@/components/roadmap/cert-roadmap';
import { CheatsheetEditor } from '@/components/roadmap/cheatsheet-editor';

export default function RoadmapPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const store = useRoadmapStore();

  const exportToJSON = () => {
    const data = {
      completedChallenges: store.completedChallenges,
      labNotes: store.labNotes,
      wishlist: store.wishlist,
      quickNotes: store.quickNotes,
      streak: store.streak,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybershield-roadmap-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-screen bg-[#09090b] overflow-hidden">
      <CyberSidebar />
      <main className="flex-1 overflow-y-auto px-4 py-8 md:px-8 custom-scrollbar">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Top Bar: Search & Actions */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#00ff41] to-cyan-500">
                PENTESTING ROADMAP
              </h2>
              <p className="text-white/40 font-mono text-sm mt-1 uppercase tracking-widest">Victor&apos;s Cybersecurity Journey</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                <Input 
                  placeholder="Search tools, labs, techniques..." 
                  className="pl-10 bg-[#0a0a0f] border-white/5"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button 
                variant="outline" 
                size="icon" 
                className="border-white/5 bg-[#0a0a0f] text-[#00ff41] hover:bg-[#00ff41]/10"
                onClick={exportToJSON}
                title="Export Data as JSON"
              >
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <RoadmapHeader streak={store.streak.count} />

          <Tabs defaultValue="dashboard" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="bg-transparent border-b border-white/5 w-full justify-start rounded-none h-auto p-0 mb-8 overflow-x-auto flex-nowrap custom-scrollbar">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'timeline', label: 'Roadmap', icon: MapIcon },
                { id: 'labs', label: 'Labs', icon: Trophy },
                { id: 'writeups', label: 'Writeups', icon: BookOpen },
                { id: 'arsenal', label: 'Arsenal', icon: Wrench },
                { id: 'skills', label: 'Skills', icon: Target },
                { id: 'library', label: 'Library', icon: FileCode },
                { id: 'certifications', label: 'Certs', icon: GraduationCap },
                { id: 'wishlist', label: 'Wishlist', icon: Star },
                { id: 'cheatsheet', label: 'Cheats', icon: PenLine },
              ].map((tab) => (
                <TabsTrigger 
                  key={tab.id}
                  value={tab.id}
                  className="px-6 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-[#00ff41] data-[state=active]:text-[#00ff41] data-[state=active]:bg-transparent transition-all whitespace-nowrap"
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  <span className="uppercase tracking-tighter text-[10px] font-bold">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="mt-4">
              <TabsContent value="dashboard" className="space-y-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <RoadmapTimeline />
                  </div>
                  <div className="space-y-8">
                    <SkillProgress />
                    <LabGrid type="completed" limit={3} searchQuery={searchQuery} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="timeline">
                <RoadmapTimeline />
              </TabsContent>

              <TabsContent value="labs" className="space-y-12">
                <LabGrid type="completed" searchQuery={searchQuery} />
                <LabGrid type="pending" searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="writeups">
                <WriteupsSection searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="arsenal">
                <ToolArsenal searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="skills">
                <SkillProgress full searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="library">
                <ResourceLibrary searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="certifications">
                <CertRoadmap />
              </TabsContent>

              <TabsContent value="wishlist">
                <WishlistSection searchQuery={searchQuery} />
              </TabsContent>

              <TabsContent value="cheatsheet">
                <CheatsheetEditor />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
