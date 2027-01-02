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
  'In-Person (Dubai / By Arrangement)',
] as const;

export const contactFormSchema = z
  .object({
    name: z.string().min(1, 'Please enter your name.').optional(),
    email: z.string().optional().default(''),
    phone: z.string().optional(),
    company: z.string().optional(),
    website: z.string().optional(),
    service: z.string().optional(),
    scope: z.string().optional(),
    budget: z.string().optional(),
    timeline: z.string().optional(),
    objective: z.string().optional(),
    interests: z.array(z.string()).optional(),
    message: z.string().max(3000).optional(),
    formType: z.enum(['enquiry', 'audit', 'real-estate', 'advisory', 'ecommerce']).optional().default('enquiry'),
    honeypot: z.string().max(0, 'Spam detected.').optional(),
  })
  .superRefine((val, ctx) => {
    const emailTrim = (val.email || '').trim();
    const phoneTrim = (val.phone || '').trim();
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim);
    const isPhoneValid = (emailTrim.length >= 6 && /[0-9]{6,}/.test(emailTrim.replace(/[^0-9]/g, ''))) || (phoneTrim.length >= 6 && /[0-9]{6,}/.test(phoneTrim.replace(/[^0-9]/g, '')));

    if (
      val.formType === 'audit' ||
      val.formType === 'real-estate' ||
      val.formType === 'advisory' ||
      val.formType === 'ecommerce'
    ) {
      if (!isEmailValid && !isPhoneValid) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['email'],
          message: 'Please enter a valid WhatsApp number or email address.',
        });
      }
    } else if (!isEmailValid) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['email'],
        message: 'Please enter a valid email address.',
      });
    }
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

export const subscribeFormSchema = z.object({
  email: z.string().trim().email('Please enter a valid work email address.'),
  name: z.string().trim().max(120).optional().default(''),
  company: z.string().trim().max(160).optional().default(''),
  interests: z.array(z.string()).optional().default([]),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type SubscribeFormInput = z.infer<typeof subscribeFormSchema>;

export function validateSubscribeForm(data: unknown) {
  return subscribeFormSchema.safeParse(data);
}

export const PARTNER_CATEGORIES = [
  'Company Setup / Formation Advisor',
  'Free Zone Representative',
  'Corporate Bank Account Consultant',
  'Telecom / Connectivity Provider (e.g. e&, du)',
  'Accounting, Tax, Legal or PRO Advisor',
  'Business / Management Consultant',
  'Real Estate, ERP, POS or Logistics Partner',
  'Existing Client',
  'Personal / Professional Network',
  'Other',
] as const;

export const REFERRAL_PRIMARY_NEEDS = [
  'Whole-Business Edge Audit',
  'Website & Web Application Development',
  'SEO, AEO, GEO & AI Visibility',
  'Ecommerce & Marketplace Growth',
  'AI Chatbots & Workflow Automation',
  'Brand Strategy & Content',
  'Not Sure Yet — Needs Discovery',
] as const;

export const PARTNERSHIP_STRUCTURES = [
  'Referral Fee / Revenue Share',
  'Reciprocal Referrals (Two-way client introductions — e.g. company formation, bank account advisory, accounting, or telecom/enterprise setup)',
  'Co-Delivered Project Scope',
  "Let's Discuss What Fits Best",
] as const;

export const INTRODUCTION_STYLES = [
  'I will make a warm intro via email or WhatsApp',
  'Reach out directly and mention my name',
  'Speak with me first before contacting the prospect',
] as const;

export const referralFormSchema = z.object({
  referrerName: z.string().trim().min(2, 'Please enter your full name.'),
  referrerCompany: z.string().trim().min(2, 'Please enter your company name.'),
  partnerCategory: z.enum(PARTNER_CATEGORIES, {
    errorMap: () => ({ message: 'Please select your partner category.' }),
  }),
  referrerContact: z.string().trim().min(5, 'Please enter your email or WhatsApp number.'),
  prospectCompany: z.string().trim().min(2, 'Please enter the prospect company name.'),
  prospectContactName: z.string().trim().min(2, 'Please enter the prospect contact name and role.'),
  prospectContact: z.string().trim().min(5, 'Please enter the prospect email or phone/WhatsApp.'),
  prospectWebsite: z.string().trim().max(300).optional().default(''),
  primaryNeed: z.enum(REFERRAL_PRIMARY_NEEDS, {
    errorMap: () => ({ message: 'Please select the primary need.' }),
  }),
  partnershipStructure: z.enum(PARTNERSHIP_STRUCTURES, {
    errorMap: () => ({ message: 'Please select a preferred partnership structure.' }),
  }),
  introductionStyle: z.enum(INTRODUCTION_STYLES, {
    errorMap: () => ({ message: 'Please select an introduction style.' }),
  }),
  notes: z.string().trim().max(3000).optional().default(''),
  honeypot: z.string().max(0, 'Spam detected.').optional(),
});

export type ReferralFormInput = z.infer<typeof referralFormSchema>;

export function validateReferralForm(data: unknown) {
  return referralFormSchema.safeParse(data);
}
