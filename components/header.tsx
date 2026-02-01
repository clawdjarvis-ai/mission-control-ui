"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Diamond, FileText, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
  const agents = useQuery(api.agents.list) ?? [];
  const tasks = useQuery(api.tasks.list, {}) ?? [];
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const activeAgents = agents.filter((a) => a.status === "active").length;
  const activeTasks = tasks.filter((t) => t.status !== "done").length;

  return (
    <header className="h-14 md:h-16 border-b flex items-center justify-between px-3 md:px-6 bg-background">
      <div className="flex items-center gap-2 md:gap-6">
        <div className="flex items-center gap-2">
          <Diamond className="h-4 w-4 md:h-5 md:w-5 text-orange-500" />
          <span className="font-semibold tracking-tight text-sm md:text-base">MISSION CONTROL</span>
        </div>
        <Badge variant="secondary" className="font-normal hidden sm:inline-flex">
          Clawdbot
        </Badge>
      </div>

      <div className="flex items-center gap-3 md:gap-8">
        <div className="flex items-center gap-4 md:gap-8">
          <div className="text-center">
            <div className="text-xl md:text-3xl font-bold tabular-nums">{activeAgents || agents.length}</div>
            <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-wider">
              Agents
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl md:text-3xl font-bold tabular-nums">{activeTasks}</div>
            <div className="text-[8px] md:text-[10px] text-muted-foreground uppercase tracking-wider">
              Tasks
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="outline" size="sm">
            <FileText className="h-4 w-4 mr-2" />
            Docs
          </Button>
          <div className="text-right">
            <div className="font-mono text-lg tabular-nums">
              {time.toLocaleTimeString("en-GB")}
            </div>
            <div className="text-xs text-muted-foreground uppercase">
              {time.toLocaleDateString("en-GB", { weekday: "short", month: "short", day: "numeric" })}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-1.5">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs md:text-sm text-green-600 font-medium">ONLINE</span>
        </div>
      </div>
    </header>
  );
}
