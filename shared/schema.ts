import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// System specifications schema
export const systemSpecSchema = z.object({
  os: z.string(),
  architecture: z.string(),
  cpu: z.string(),
  ram: z.string(),
  gpu: z.string(),
  storage: z.string(),
});

// Software item schema
export const softwareItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  description: z.string(),
  versions: z.array(z.string()),
  recommendedVersion: z.string(),
  size: z.string(),
  downloadUrl: z.string(),
  dependencies: z.array(z.string()).optional(),
  systemRequirements: z.object({
    minRam: z.string().optional(),
    supportedOS: z.array(z.string()).optional(),
    architecture: z.array(z.string()).optional(),
  }).optional(),
});

// AI recommendation request schema
export const aiRecommendationRequestSchema = z.object({
  userGoal: z.string(),
  systemSpecs: systemSpecSchema.optional(),
  preferredCategories: z.array(z.string()).optional(),
});

// AI recommendation response schema
export const aiRecommendationResponseSchema = z.object({
  recommendations: z.array(z.string()),
  reasoning: z.string(),
  confidence: z.number(),
  alternativeOptions: z.array(z.string()).optional(),
});

// Bundle generation request schema
export const bundleGenerationRequestSchema = z.object({
  selectedSoftware: z.array(z.object({
    id: z.string(),
    selectedVersion: z.string(),
  })),
  systemSpecs: systemSpecSchema,
  bundleName: z.string().optional(),
});

export type SystemSpec = z.infer<typeof systemSpecSchema>;
export type SoftwareItem = z.infer<typeof softwareItemSchema>;
export type AIRecommendationRequest = z.infer<typeof aiRecommendationRequestSchema>;
export type AIRecommendationResponse = z.infer<typeof aiRecommendationResponseSchema>;
export type BundleGenerationRequest = z.infer<typeof bundleGenerationRequestSchema>;

// Optional users table for future authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;