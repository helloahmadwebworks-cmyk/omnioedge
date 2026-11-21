import { z } from 'zod';

export const contactFormSchema = z.object({
  email: z.string().email('Please enter a valid institutional email address.'),
  scope: z.string().min(2, 'Please select a scope of ambition.'),
  company: z.string().optional(),
  message: z.string().max(2000).optional(),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

export function validateContactForm(data: unknown) {
  return contactFormSchema.safeParse(data);
}
