import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getMessages = query({
  args: {},
  handler: async (ctx: any) => {
    return await ctx.db
      .query("messages")
      .order("desc")
      .take(100);
  },
});

export const getMessageCount = query({
  args: {},
  handler: async (ctx: any) => {
    const messages = await ctx.db.query("messages").collect();
    return messages.length;
  },
});

export const createMessage = mutation({
  args: {
    author: v.string(),
    content: v.string(),
  },
  handler: async (ctx: any, args: any) => {
    return await ctx.db.insert("messages", {
      author: args.author,
      content: args.content,
      timestamp: Date.now(),
      edited: false,
    });
  },
});

export const updateMessage = mutation({
  args: {
    id: v.id("messages"),
    content: v.string(),
  },
  handler: async (ctx: any, args: any) => {
    return await ctx.db.patch(args.id, {
      content: args.content,
      edited: true,
      editedAt: Date.now(),
    });
  },
});

export const deleteMessage = mutation({
  args: {
    id: v.id("messages"),
  },
  handler: async (ctx: any, args: any) => {
    return await ctx.db.delete(args.id);
  },
});