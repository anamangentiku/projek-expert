import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    clerkId: v.string(),         // untuk auth Clerk
    createdAt: v.number(),
  }).index("by_clerk_id", ["clerkId"]),

  documents: defineTable({
    userId: v.string(),
    fileName: v.string(),
    fileType: v.string(),
    fileUrl: v.string(),
    storageId: v.id("_storage"),
    extractedText: v.string(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  messages: defineTable({
    userId: v.string(),
    documentId: v.id("documents"),
    role: v.string(),
    content: v.string(),
    createdAt: v.number(),
  }).index("by_document", ["documentId"]),

  sessions: defineTable({
    userId: v.string(),
    documentId: v.id("documents"),
    title: v.string(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),
});