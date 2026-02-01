"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Plus, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import { Doc, Id } from "@/convex/_generated/dataModel";
import { formatDistanceToNow } from "date-fns";

const columns = [
  { id: "inbox", label: "Inbox" },
  { id: "assigned", label: "Assigned" },
  { id: "in_progress", label: "In Progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
] as const;

type Status = (typeof columns)[number]["id"];

function TaskCard({ task, agents }: { task: Doc<"tasks">; agents: Doc<"agents">[] }) {
  const assignees = task.assigneeIds
    .map((id) => agents.find((a) => a._id === id))
    .filter(Boolean);

  return (
    <Card className="p-3 hover:shadow-md transition-shadow cursor-pointer group border-l-4 border-l-orange-500">
      <div className="space-y-2">
        <h4 className="font-medium text-sm leading-tight line-clamp-2">{task.title}</h4>
        <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>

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
}: {
  status: Status;
  label: string;
  tasks: Doc<"tasks">[];
  agents: Doc<"agents">[];
}) {
  const columnTasks = tasks.filter((t) => t.status === status);

  return (
    <div className="flex-1 min-w-[240px] max-w-[300px] flex flex-col">
      <div className="p-3 flex items-center gap-2">
        <Square className="h-3 w-3 text-muted-foreground" />
        <span className="font-medium text-sm uppercase tracking-wider">{label}</span>
        <Badge variant="secondary" className="ml-auto font-mono text-xs">
          {columnTasks.length}
        </Badge>
      </div>
      <ScrollArea className="flex-1 px-2">
        <div className="space-y-2 pb-4">
          {columnTasks.map((task) => (
            <TaskCard key={task._id} task={task} agents={agents} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

export function MissionQueue() {
  const tasks = useQuery(api.tasks.list, {}) ?? [];
  const agents = useQuery(api.agents.list) ?? [];

  const activeTasks = tasks.filter((t) => t.status !== "done").length;

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-orange-500" />
          <span className="font-semibold text-sm uppercase tracking-wider">Mission Queue</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono">
            {activeTasks} active
          </Badge>
          <Button size="sm" variant="outline">
            <Plus className="h-4 w-4 mr-1" />
            Add Task
          </Button>
        </div>
      </div>
      <div className="flex-1 flex overflow-x-auto">
        {columns.map((col) => (
          <Column
            key={col.id}
            status={col.id}
            label={col.label}
            tasks={tasks}
            agents={agents}
          />
        ))}
      </div>
    </div>
  );
}
