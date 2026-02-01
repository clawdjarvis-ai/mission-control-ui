import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// List messages for a task
export const listByTask = query({
  args: { taskId: v.id("tasks") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_task", (q) => q.eq("taskId", args.taskId))
      .collect();
  },
});

// Create a message (comment on a task)
export const create = mutation({
  args: {
    taskId: v.id("tasks"),
    content: v.string(),
    fromAgentId: v.optional(v.id("agents")),
    fromUser: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const task = await ctx.db.get(args.taskId);
    if (!task) throw new Error("Task not found");

    const messageId = await ctx.db.insert("messages", {
      taskId: args.taskId,
      content: args.content,
      fromAgentId: args.fromAgentId,
      fromUser: args.fromUser,
    });

    // Log activity
    let actorName = args.fromUser ?? "Someone";
    if (args.fromAgentId) {
      const agent = await ctx.db.get(args.fromAgentId);
      actorName = agent?.name ?? "Agent";
    }

    await ctx.db.insert("activities", {
      type: "message_sent",
      message: `${actorName} commented on "${task.title}"`,
      taskId: args.taskId,
      agentId: args.fromAgentId,
      userId: args.fromUser,
    });

    // Check for @mentions and create notifications
    const mentionRegex = /@(\w+)/g;
    let match;
    while ((match = mentionRegex.exec(args.content)) !== null) {
      const mentionedName = match[1];
      
      // Find agent by name (case-insensitive)
      const agents = await ctx.db.query("agents").collect();
      const mentionedAgent = agents.find(
        (a) => a.name.toLowerCase() === mentionedName.toLowerCase()
      );

      if (mentionedAgent) {
        await ctx.db.insert("notifications", {
          mentionedAgentId: mentionedAgent._id,
          content: `You were mentioned in task "${task.title}": ${args.content}`,
          taskId: args.taskId,
          messageId,
          delivered: false,
        });
      }
    }

    return messageId;
  },
});
