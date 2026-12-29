import { siteConfig } from '../site-config';

const SLOT_HOURS_24: Record<string, { hour: number; minute: number }> = {
  '10:00 AM GST': { hour: 10, minute: 0 },
  '11:30 AM GST': { hour: 11, minute: 30 },
  '02:00 PM GST': { hour: 14, minute: 0 },
  '03:30 PM GST': { hour: 15, minute: 30 },
  '05:00 PM GST': { hour: 17, minute: 0 },
};

function toIcsUtcStamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}` +
    `T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`
  );
}

function escapeIcsText(val: string): string {
  return val
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export interface ConsultationCalendarPayload {
  date: string; // YYYY-MM-DD
  timeSlot: string;
  format: string;
  name: string;
  email: string;
  phone: string;
  topic?: string;
}

export function buildConsultationInvite(input: ConsultationCalendarPayload) {
  const slot = SLOT_HOURS_24[input.timeSlot] || { hour: 10, minute: 0 };
  const [year, month, day] = input.date.split('-').map(Number);

  // Convert Dubai local time (UTC+4) directly into UTC Date
  const startUtc = new Date(Date.UTC(year, month - 1, day, slot.hour - 4, slot.minute, 0));
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000);

  const dtStart = toIcsUtcStamp(startUtc);
  const dtEnd = toIcsUtcStamp(endUtc);
  const dtStamp = toIcsUtcStamp(new Date());
  const uid = `omnioedge-${dtStart}-${Math.random().toString(36).slice(2, 10)}@omnioedge.com`;

  const summary = `OmnioEdge 30-Min Growth Consultation — ${input.name}`;
  const location =
    input.format === 'In-Person (Ajman / By Arrangement)'
      ? `By arrangement (${siteConfig.legalName}, ${siteConfig.uaeAddress})`
      : input.format === 'Google Meet Video'
      ? 'Google Meet Video (Link sent via Seemant)'
      : `Phone Call (${input.phone})`;

  const descriptionLines = [
    `30-minute consultation with ${siteConfig.founder} (${siteConfig.legalName})`,
    `Date: ${input.date}`,
    `Time: ${input.timeSlot} (Asia/Dubai)`,
    `Format: ${input.format}`,
    `Client: ${input.name} (${input.email} / ${input.phone})`,
    input.topic ? `Topic / Goal: ${input.topic}` : 'Topic / Goal: Whole-Business Edge Audit Discussion',
  ].join('\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//OmnioEdge F.Z.E.//Booking Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `ORGANIZER;CN=${escapeIcsText(siteConfig.founder)}:MAILTO:${siteConfig.email}`,
    `ATTENDEE;CN=${escapeIcsText(input.name)};RSVP=TRUE:MAILTO:${input.email}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const googleParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: summary,
    dates: `${dtStart}/${dtEnd}`,
    details: descriptionLines,
    location,
    ctz: 'Asia/Dubai',
  });

  const formattedDate = new Intl.DateTimeFormat('en-AE', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day, 12, 0, 0)));

  return {
    uid,
    formattedDate,
    icsContent,
    googleCalendarUrl: `https://calendar.google.com/calendar/render?${googleParams.toString()}`,
  };
}
