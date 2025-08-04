import { z } from "zod";

export const users = {
  admin: { password: 'admin123', role: 'admin', name: 'Admin User', initials: 'AU' },
  user: { password: 'user123', role: 'user', name: 'John Doe', initials: 'JD' }
} as const;

export const cardSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  url: z.string().url("Valid URL is required"),
  icon: z.string().optional(),
  color: z.string().optional(),
  status: z.string().optional(),
  summaryLines: z.array(z.string()).optional(),
  roleAccess: z.array(z.string()).optional(),
  createdAt: z.string(),
  updatedAt: z.string()
});

export const insertCardSchema = cardSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  summaryLines: true
});

export const chatMessageSchema = z.object({
  id: z.string(),
  message: z.string(),
  sender: z.enum(['user', 'ai']),
  timestamp: z.string()
});

export const sessionSchema = z.object({
  user: z.object({
    username: z.string(),
    role: z.enum(['admin', 'user']),
    name: z.string(),
    initials: z.string()
  }),
  expires: z.number()
});

export type Card = z.infer<typeof cardSchema>;
export type InsertCard = z.infer<typeof insertCardSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type User = typeof users[keyof typeof users] & { username: string };
