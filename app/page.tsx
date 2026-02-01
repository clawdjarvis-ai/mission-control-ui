"use client";

import { Header } from "@/components/header";
import { AgentPanel } from "@/components/agent-panel";
import { MissionQueue } from "@/components/mission-queue";
import { LiveFeed } from "@/components/live-feed";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, LayoutList, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-background">
      <Header />
      
      {/* Desktop: 3-column layout */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        <AgentPanel />
        <MissionQueue />
        <LiveFeed />
      </div>

      {/* Mobile: Tabs */}
      <div className="flex-1 flex flex-col md:hidden overflow-hidden">
        <Tabs defaultValue="tasks" className="flex-1 flex flex-col">
          <TabsList className="grid grid-cols-3 mx-2 mt-2">
            <TabsTrigger value="agents" className="text-xs">
              <Users className="h-4 w-4 mr-1" />
              Agents
            </TabsTrigger>
            <TabsTrigger value="tasks" className="text-xs">
              <LayoutList className="h-4 w-4 mr-1" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="feed" className="text-xs">
              <Activity className="h-4 w-4 mr-1" />
              Feed
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="agents" className="flex-1 mt-0 overflow-hidden">
            <AgentPanel mobile />
          </TabsContent>
          
          <TabsContent value="tasks" className="flex-1 mt-0 overflow-hidden">
            <MissionQueue mobile />
          </TabsContent>
          
          <TabsContent value="feed" className="flex-1 mt-0 overflow-hidden">
            <LiveFeed mobile />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
