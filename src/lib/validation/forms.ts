import { z } from 'zod';

export const BOOKING_TIME_SLOTS = [
  '10:00 AM GST',
  '11:30 AM GST',
  '02:00 PM GST',
  '03:30 PM GST',
  '05:00 PM GST',
] as const;

export const BOOKING_FORMATS = [
  'Google Meet Video',
  'Phone Call',
  'Dubai Office',
] as const;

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

/** Validate YYYY-MM-DD is today or later in Asia/Dubai (UTC+4) and not Sunday. */
export function isValidDubaiWeekdayDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const candidateUtc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  if (
    candidateUtc.getUTCFullYear() !== y ||
    candidateUtc.getUTCMonth() !== m - 1 ||
    candidateUtc.getUTCDate() !== d
  ) {
    return false;
  }

  // Sunday check (day === 0)
  if (candidateUtc.getUTCDay() === 0) return false;

  // Compare against current Dubai calendar date (UTC+4)
  const nowDubai = new Date(Date.now() + 4 * 60 * 60 * 1000);
  const todayDubaiStr = nowDubai.toISOString().slice(0, 10);
  return dateStr >= todayDubaiStr;
}

export const bookingFormSchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please select a valid appointment date.')
    .refine(isValidDubaiWeekdayDate, 'Please choose an available weekday (Monday–Saturday) in Dubai time.'),
  timeSlot: z.enum(BOOKING_TIME_SLOTS, {
    errorMap: () => ({ message: 'Please select a valid Dubai Time (GST) slot.' }),
  }),
  format: z.enum(BOOKING_FORMATS, {
    errorMap: () => ({ message: 'Please select a valid meeting format.' }),
  }),
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid work email address.'),
  phone: z.string().trim().min(6, 'Please enter your phone or WhatsApp number.'),
  topic: z.string().trim().max(1500).optional().default(''),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type BookingFormInput = z.infer<typeof bookingFormSchema>;

export function validateBookingForm(data: unknown) {
  return bookingFormSchema.safeParse(data);
}

export const employeeLeadSchema = z.object({
  employeeName: z.string().trim().min(2, 'Please enter the employee full name.'),
  employeeEmail: z.string().trim().email('Please enter a valid employee email address.'),
  clientName: z.string().trim().min(2, 'Please enter the client full name.'),
  clientPhone: z.string().trim().min(6, 'Please enter the client phone or WhatsApp number.'),
  clientEmail: z.string().trim().email('Please enter a valid client email address.'),
  clientDescription: z.string().trim().min(5, 'Please enter a short description of the client requirement.').max(4000),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type EmployeeLeadInput = z.infer<typeof employeeLeadSchema>;

export function validateEmployeeLeadForm(data: unknown) {
  return employeeLeadSchema.safeParse(data);
}
