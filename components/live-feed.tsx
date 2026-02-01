"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronRight } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function LiveFeed({ mobile = false }: { mobile?: boolean }) {
  const activities = useQuery(api.activities.list, { limit: 50 }) ?? [];
  const agents = useQuery(api.agents.list) ?? [];
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  const taskActivities = activities.filter(
    (a) => a.type === "task_created" || a.type === "task_assigned" || a.type === "status_changed"
  );
  const commentActivities = activities.filter((a) => a.type === "message_sent");
  const docActivities = activities.filter((a) => a.type === "document_created");

  const filteredActivities = selectedAgent
    ? activities.filter((a) => a.agentId === selectedAgent)
    : activities;

  return (
    <div className={cn(
      "flex flex-col bg-muted/30",
      mobile ? "flex-1" : "w-80 border-l"
    )}>
      {!mobile && (
        <div className="p-4 border-b">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            <span className="font-semibold text-sm uppercase tracking-wider">Live Feed</span>
          </div>
        </div>
      )}

      <Tabs defaultValue="all" className="flex-1 flex flex-col">
        <TabsList className={cn(
          "grid grid-cols-4",
          mobile ? "mx-3 mt-3" : "mx-4 mt-2"
        )}>
          <TabsTrigger value="all" className="text-xs">
            All
          </TabsTrigger>
          <TabsTrigger value="tasks" className="text-xs">
            Tasks
            <Badge variant="secondary" className="ml-1 text-[10px] px-1 hidden sm:inline-flex">
              {taskActivities.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="comments" className="text-xs">
            Comments
          </TabsTrigger>
          <TabsTrigger value="docs" className="text-xs">
            Docs
          </TabsTrigger>
        </TabsList>

        <div className={cn("flex flex-wrap gap-1", mobile ? "px-3 py-2" : "px-4 py-2")}>
          <Badge
            variant={selectedAgent === null ? "default" : "outline"}
            className="cursor-pointer text-xs"
            onClick={() => setSelectedAgent(null)}
          >
            All Agents
          </Badge>
          {agents.map((agent) => (
            <Badge
              key={agent._id}
              variant={selectedAgent === agent._id ? "default" : "outline"}
              className="cursor-pointer text-xs"
              onClick={() => setSelectedAgent(selectedAgent === agent._id ? null : agent._id)}
            >
              {agent.name}
            </Badge>
          ))}
        </div>

        <ScrollArea className="flex-1">
          <TabsContent value="all" className={cn("mt-0", mobile ? "px-3" : "px-4")}>
            <ActivityList activities={filteredActivities} agents={agents} mobile={mobile} />
          </TabsContent>
          <TabsContent value="tasks" className={cn("mt-0", mobile ? "px-3" : "px-4")}>
            <ActivityList
              activities={taskActivities.filter(
                (a) => !selectedAgent || a.agentId === selectedAgent
              )}
              agents={agents}
              mobile={mobile}
            />
          </TabsContent>
          <TabsContent value="comments" className={cn("mt-0", mobile ? "px-3" : "px-4")}>
            <ActivityList
              activities={commentActivities.filter(
                (a) => !selectedAgent || a.agentId === selectedAgent
              )}
              agents={agents}
              mobile={mobile}
            />
          </TabsContent>
          <TabsContent value="docs" className={cn("mt-0", mobile ? "px-3" : "px-4")}>
            <ActivityList
              activities={docActivities.filter(
                (a) => !selectedAgent || a.agentId === selectedAgent
              )}
              agents={agents}
              mobile={mobile}
            />
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
}

function ActivityList({
  activities,
  agents,
  mobile = false,
}: {
  activities: any[];
  agents: any[];
  mobile?: boolean;
}) {
  if (activities.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No activities yet
      </div>
    );
  }

  return (
    <div className="space-y-1 py-2">
      {activities.map((activity) => {
        const agent = activity.agentId
          ? agents.find((a) => a._id === activity.agentId)
          : null;

        return (
          <div
            key={activity._id}
            className={cn(
              "rounded hover:bg-muted/50 cursor-pointer group transition-colors",
              mobile ? "p-3 bg-card border mb-2" : "p-2"
            )}
          >
            <div className="flex items-start gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-2 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className={cn("line-clamp-2", mobile ? "text-sm" : "text-sm")}>
                  {agent && (
                    <span className="font-medium text-foreground">{agent.name}</span>
                  )}{" "}
                  <span className="text-muted-foreground">{activity.message}</span>
                </p>
                <p className={cn("text-muted-foreground mt-0.5", mobile ? "text-xs" : "text-xs")}>
                  {formatDistanceToNow(activity._creationTime, { addSuffix: true })}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-50 transition-opacity shrink-0" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
