// @signalproof/validators
// Zod schemas for signalproof data validation

import { z } from 'zod';

// Placeholder schemas - will be implemented in Phase 3

export const ticketSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.enum(['new', 'acknowledged', 'in-progress', 'waiting', 'resolved']),
  priority: z.enum(['low', 'medium', 'high', 'critical']),
  appId: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const feedbackSchema = z.object({
  id: z.string(),
  rating: z.number().min(1).max(5),
  content: z.string(),
  appId: z.string(),
  createdAt: z.string(),
});

export const suggestionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  stage: z.enum(['new', 'planned', 'in-progress', 'completed', 'declined']),
  votes: z.number(),
  appId: z.string(),
  createdAt: z.string(),
});

export const decisionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  status: z.enum(['proposed', 'approved', 'declined', 'shipped']),
  expectedImpact: z.string(),
  actualImpact: z.string().optional(),
  createdAt: z.string(),
});

// Re-export all schemas
export { ticketSchema, feedbackSchema, suggestionSchema, decisionSchema };
