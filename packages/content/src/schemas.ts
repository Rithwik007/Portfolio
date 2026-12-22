import { z } from 'zod';
import { CHAT_LIMITS, CONTACT_LIMITS } from './limits';

export const caseStudySchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  role: z.string(),
  duration: z.string(),
  teamSize: z.string(),
  challenge: z.string(),
  approach: z.string(),
  solution: z.string(),
  highlights: z.array(z.string()).min(1),
  learnings: z.array(z.string()).default([]),
  nextSteps: z.array(z.string()).default([]),
});

export const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  kind: z.string(),
  description: z.string(),
  tags: z.array(z.string()).min(1),
  image: z.string().startsWith('/'),
  imageAlt: z.string(),
  demoUrl: z.url().optional(),
  repoUrl: z.url().optional(),
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
  caseStudy: caseStudySchema,
});

export const projectsSchema = z.array(projectSchema);

/** Contact form — validated on the server (authoritative). */
export const contactFormSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(CONTACT_LIMITS.name),
  email: z.email('Please enter a valid email address.').max(254),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`)
    .max(CONTACT_LIMITS.message, `Message must be under ${CONTACT_LIMITS.message} characters.`),
  /** Honeypot — real users never fill this hidden field. */
  company: z.string().max(200).optional().default(''),
});

/** Chat — clients may only send user/assistant turns, never `system`. */
export const chatMessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(CHAT_LIMITS.maxChars * 4),
});

export const chatRequestSchema = z.object({
  messages: z
    .array(chatMessageSchema)
    .min(1)
    .max(CHAT_LIMITS.maxMessages)
    .refine((m) => m.at(-1)?.role === 'user', 'Last message must be from the user.')
    .refine(
      (m) => m.filter((x) => x.role === 'user').every((x) => x.content.length <= CHAT_LIMITS.maxChars),
      `Messages must be under ${CHAT_LIMITS.maxChars} characters.`,
    ),
});

export type Project = z.infer<typeof projectSchema>;
export type ProjectInput = z.input<typeof projectSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
