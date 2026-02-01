import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Agents table - each AI agent in the squad
  agents: defineTable({
    name: v.string(),
    role: v.string(),
    status: v.union(v.literal("idle"), v.literal("active"), v.literal("blocked")),
    currentTaskId: v.optional(v.id("tasks")),
    sessionKey: v.string(),
    level: v.optional(v.union(v.literal("intern"), v.literal("specialist"), v.literal("lead"))),
  }).index("by_session", ["sessionKey"]),

  // Tasks table - work items
  tasks: defineTable({
    title: v.string(),
    description: v.string(),
    status: v.union(
      v.literal("inbox"),
      v.literal("assigned"),
      v.literal("in_progress"),
      v.literal("review"),
      v.literal("done"),
      v.literal("blocked")
    ),
    assigneeIds: v.array(v.id("agents")),
    priority: v.optional(v.union(v.literal("low"), v.literal("medium"), v.literal("high"))),
    dueDate: v.optional(v.number()),
  }).index("by_status", ["status"]),

  // Messages table - comments on tasks
  messages: defineTable({
    taskId: v.id("tasks"),
    fromAgentId: v.optional(v.id("agents")),
    fromUser: v.optional(v.string()),
    content: v.string(),
    attachments: v.optional(v.array(v.id("documents"))),
  }).index("by_task", ["taskId"]),

  // Activities table - activity feed
  activities: defineTable({
    type: v.union(
      v.literal("task_created"),
      v.literal("task_updated"),
      v.literal("task_assigned"),
      v.literal("message_sent"),
      v.literal("document_created"),
      v.literal("status_changed")
    ),
    agentId: v.optional(v.id("agents")),
    userId: v.optional(v.string()),
    message: v.string(),
    taskId: v.optional(v.id("tasks")),
    documentId: v.optional(v.id("documents")),
  }),

  // Documents table - deliverables and research
  documents: defineTable({
    title: v.string(),
    content: v.string(),
    type: v.union(
      v.literal("deliverable"),
      v.literal("research"),
      v.literal("protocol"),
      v.literal("note")
    ),
    taskId: v.optional(v.id("tasks")),
    authorAgentId: v.optional(v.id("agents")),
    authorUser: v.optional(v.string()),
  }).index("by_task", ["taskId"]),

  // Notifications table - @mentions
  notifications: defineTable({
    mentionedAgentId: v.id("agents"),
    content: v.string(),
    taskId: v.optional(v.id("tasks")),
    messageId: v.optional(v.id("messages")),
    delivered: v.boolean(),
  }).index("by_agent", ["mentionedAgentId"])
    .index("by_undelivered", ["delivered"]),
});
