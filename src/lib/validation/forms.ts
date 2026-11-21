import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().min(1, 'Please enter your name.').optional(),
  email: z.string().email('Please enter a valid institutional or business email address.'),
  phone: z.string().optional(),
  company: z.string().optional(),
  website: z.string().optional(),
  service: z.string().optional(),
  scope: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  objective: z.string().optional(),
  message: z.string().max(3000).optional(),
  formType: z.enum(['enquiry', 'audit']).optional().default('enquiry'),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export function validateContactForm(data: unknown) {
  return contactFormSchema.safeParse(data);
}
