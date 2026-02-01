"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Plus, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Doc } from "@/convex/_generated/dataModel";
import { formatDistanceToNow } from "date-fns";

const columns = [
  { id: "inbox", label: "Inbox" },
  { id: "assigned", label: "Assigned" },
  { id: "in_progress", label: "In Progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
] as const;

type Status = (typeof columns)[number]["id"];

function TaskCard({ task, agents, mobile = false }: { task: Doc<"tasks">; agents: Doc<"agents">[]; mobile?: boolean }) {
  const assignees = task.assigneeIds
    .map((id) => agents.find((a) => a._id === id))
    .filter(Boolean);

  return (
    <Card className={cn(
      "hover:shadow-md transition-shadow cursor-pointer group border-l-4 border-l-orange-500 relative",
      mobile ? "p-4" : "p-3"
    )}>
      <div className="space-y-2">
        <h4 className={cn("font-medium leading-tight line-clamp-2", mobile ? "text-base" : "text-sm")}>{task.title}</h4>
        <p className={cn("text-muted-foreground line-clamp-2", mobile ? "text-sm" : "text-xs")}>{task.description}</p>

        {assignees.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Avatar className="h-5 w-5">
              <AvatarFallback className="text-[10px]">
                {assignees[0]?.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span>{assignees[0]?.name}</span>
            <span>·</span>
            <span>{formatDistanceToNow(task._creationTime, { addSuffix: true })}</span>
          </div>
        )}

        {task.priority && (
          <div className="flex gap-1">
            <Badge
              variant="secondary"
              className={cn(
                "text-[10px]",
                task.priority === "high" && "bg-red-100 text-red-700",
                task.priority === "medium" && "bg-yellow-100 text-yellow-700",
                task.priority === "low" && "bg-green-100 text-green-700"
              )}
            >
              {task.priority}
            </Badge>
          </div>
        )}
      </div>
      <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 opacity-0 group-hover:opacity-50 transition-opacity" />
    </Card>
  );
}

function Column({
  status,
  label,
  tasks,
  agents,
  mobile = false,
}: {
  status: Status;
  label: string;
  tasks: Doc<"tasks">[];
  agents: Doc<"agents">[];
  mobile?: boolean;
}) {
  const columnTasks = tasks.filter((t) => t.status === status);

  return (
    <div className={cn(
      "flex flex-col",
      mobile ? "min-w-[280px]" : "flex-1 min-w-[240px] max-w-[300px]"
    )}>
      <div className="p-3 flex items-center gap-2 sticky top-0 bg-background z-10">
        <Square className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium text-sm uppercase tracking-wider">{label}</span>
        <Badge variant="secondary" className="ml-auto font-mono text-xs">
          {columnTasks.length}
        </Badge>
      </div>
      <div className={cn("space-y-2 pb-4", mobile ? "px-2" : "px-2")}>
        {columnTasks.map((task) => (
          <TaskCard key={task._id} task={task} agents={agents} mobile={mobile} />
        ))}
      </div>
    </div>
  );
}

export function MissionQueue({ mobile = false }: { mobile?: boolean }) {
  const tasks = useQuery(api.tasks.list, {}) ?? [];
  const agents = useQuery(api.agents.list) ?? [];

  const activeTasks = tasks.filter((t) => t.status !== "done").length;

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <div className={cn(
        "border-b flex items-center justify-between",
        mobile ? "p-3" : "p-4"
      )}>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-orange-500" />
          <span className={cn("font-semibold uppercase tracking-wider", mobile ? "text-xs" : "text-sm")}>Mission Queue</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            {activeTasks} active
          </Badge>
          <Button size="sm" variant="outline" className={cn(mobile && "h-8 text-xs")}>
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className={cn(
          "flex",
          mobile ? "gap-3 p-3 pb-6" : "h-full"
        )}>
          {columns.map((col) => (
            <Column
              key={col.id}
              status={col.id}
              label={col.label}
              tasks={tasks}
              agents={agents}
              mobile={mobile}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
