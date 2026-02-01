import { Header } from "@/components/header";
import { AgentPanel } from "@/components/agent-panel";
import { MissionQueue } from "@/components/mission-queue";
import { LiveFeed } from "@/components/live-feed";

export default function Home() {
  return (
    <div className="h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <AgentPanel />
        <MissionQueue />
        <LiveFeed />
      </div>
    </div>
  );
}
