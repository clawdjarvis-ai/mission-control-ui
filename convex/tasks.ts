import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// List all tasks
export const list = query({
  args: { status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (args.status) {
      return await ctx.db
        .query("tasks")
        .withIndex("by_status", (q) => q.eq("status", args.status as any))
        .collect();
    }
    return await ctx.db.query("tasks").collect();
  },
});

// Get a single task
export const get = query({
  args: { id: v.id("tasks") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Create a new task
export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    assigneeIds: v.optional(v.array(v.id("agents"))),
    priority: v.optional(v.union(v.literal("low"), v.literal("medium"), v.literal("high"))),
  },
  handler: async (ctx, args) => {
    const taskId = await ctx.db.insert("tasks", {
      title: args.title,
      description: args.description,
      status: args.assigneeIds?.length ? "assigned" : "inbox",
      assigneeIds: args.assigneeIds ?? [],
      priority: args.priority,
    });

    // Log activity
    await ctx.db.insert("activities", {
      type: "task_created",
      message: `Task "${args.title}" created`,
      taskId,
    });

    return taskId;
  },
});

// Update task status
export const updateStatus = mutation({
  args: {
    id: v.id("tasks"),
    status: v.union(
      v.literal("inbox"),
      v.literal("assigned"),
      v.literal("in_progress"),
      v.literal("review"),
      v.literal("done"),
      v.literal("blocked")
    ),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);
    if (!task) throw new Error("Task not found");

    await ctx.db.patch(args.id, { status: args.status });

    await ctx.db.insert("activities", {
      type: "status_changed",
      message: `Task "${task.title}" moved to ${args.status}`,
      taskId: args.id,
    });
  },
});

// Assign task to agents
export const assign = mutation({
  args: {
    id: v.id("tasks"),
    assigneeIds: v.array(v.id("agents")),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.id);
    if (!task) throw new Error("Task not found");

    await ctx.db.patch(args.id, {
      assigneeIds: args.assigneeIds,
      status: task.status === "inbox" ? "assigned" : task.status,
    });

    await ctx.db.insert("activities", {
      type: "task_assigned",
      message: `Task "${task.title}" assigned`,
      taskId: args.id,
    });
  },
});
