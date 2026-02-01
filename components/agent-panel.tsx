"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const levelColors = {
  lead: "bg-orange-100 text-orange-700 border-orange-200",
  specialist: "bg-green-100 text-green-700 border-green-200",
  intern: "bg-slate-100 text-slate-700 border-slate-200",
};

const levelLabels = {
  lead: "LEAD",
  specialist: "SPC",
  intern: "INT",
};

export function AgentPanel() {
  const agents = useQuery(api.agents.list) ?? [];

  return (
    <div className="w-64 border-r flex flex-col bg-muted/30">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-foreground" />
          <span className="font-semibold text-sm uppercase tracking-wider">Agents</span>
        </div>
        <Badge variant="secondary" className="font-mono">
          {agents.length}
        </Badge>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {agents.map((agent) => (
            <div
              key={agent._id}
              className="p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
            >
              <div className="flex items-start gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    {agent.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium truncate">{agent.name}</span>
                    {agent.level && (
                      <Badge
                        variant="outline"
                        className={cn("text-[10px] px-1.5 py-0", levelColors[agent.level])}
                      >
                        {levelLabels[agent.level]}
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground truncate">{agent.role}</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        agent.status === "active"
                          ? "bg-green-500"
                          : agent.status === "blocked"
                          ? "bg-red-500"
                          : "bg-gray-400"
                      )}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium uppercase",
                        agent.status === "active"
                          ? "text-green-600"
                          : agent.status === "blocked"
                          ? "text-red-600"
                          : "text-gray-500"
                      )}
                    >
                      {agent.status === "active" ? "Working" : agent.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
