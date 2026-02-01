import { v } from "convex/values";
import { query } from "./_generated/server";

// List recent activities
export const list = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;
    return await ctx.db
      .query("activities")
      .order("desc")
      .take(limit);
  },
});
