import type { APIRoute } from 'astro';
import { validateBookingForm } from '../../lib/validation/forms';
import { buildConsultationInvite } from '../../lib/calendar/ics';
import { dispatchResendEmail, escapeHtml, formatDubaiTimestamp } from '../../lib/email/resend';
import { siteConfig } from '../../lib/site-config';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();

    if (typeof data?.honeypot === 'string' && data.honeypot.trim() !== '') {
      return new Response(JSON.stringify({ error: 'Invalid submission.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const validation = validateBookingForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Please check your booking details and try again.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const booking = validation.data;
    const invite = buildConsultationInvite(booking);
    const submittedAtGst = formatDubaiTimestamp();

    const safeName = escapeHtml(booking.name);
    const safeEmail = escapeHtml(booking.email);
    const safePhone = escapeHtml(booking.phone);
    const safeTopic = escapeHtml(booking.topic || 'Whole-Business Edge Audit Discussion');
    const safeFormat = escapeHtml(booking.format);
    const safeSlot = escapeHtml(booking.timeSlot);
    const safeDate = escapeHtml(invite.formattedDate);

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111315; line-height: 1.6; max-width: 620px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E5E2DA; border-radius: 16px;">
        <p style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #B53B12; font-weight: bold; margin: 0 0 8px;">OmnioEdge · New Appointment Request</p>
        <h1 style="font-size: 22px; margin: 0 0 16px; color: #111315;">30-Min Consultation with ${escapeHtml(siteConfig.founder)}</h1>
        <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 12px; overflow: hidden;">
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Date</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeDate} (${escapeHtml(booking.date)})</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Time (Dubai)</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeSlot}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Format</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeFormat}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Client Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeName}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Work Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeEmail}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safePhone}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Topic / Goal</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${safeTopic}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: bold;">Submitted</td><td style="padding: 10px 14px;">${escapeHtml(submittedAtGst)}</td></tr>
        </table>
        <p style="margin-top: 18px;"><a href="${escapeHtml(invite.googleCalendarUrl)}" style="display: inline-block; background: #B53B12; color: #FFFFFF; padding: 10px 18px; border-radius: 999px; text-decoration: none; font-weight: bold;">Add to Google Calendar &rarr;</a></p>
      </div>
    `;

    const textBody = [
      `OmnioEdge Consultation Booking with ${siteConfig.founder}`,
      `Date: ${invite.formattedDate} (${booking.date})`,
      `Time: ${booking.timeSlot} (Asia/Dubai)`,
      `Format: ${booking.format}`,
      `Name: ${booking.name}`,
      `Work Email: ${booking.email}`,
      `Phone / WhatsApp: ${booking.phone}`,
      `Topic / Goal: ${booking.topic || 'Whole-Business Edge Audit Discussion'}`,
      `Google Calendar: ${invite.googleCalendarUrl}`,
      `Submitted: ${submittedAtGst}`,
    ].join('\n');

    const icsBase64 = Buffer.from(invite.icsContent, 'utf8').toString('base64');

    const emailResult = await dispatchResendEmail({
      to: [siteConfig.email],
      cc: [booking.email],
      replyTo: booking.email,
      subject: `Appointment Confirmed: ${booking.name} (${invite.formattedDate}, ${booking.timeSlot}) — OmnioEdge`,
      html: htmlBody,
      text: textBody,
      attachments: [
        {
          filename: `omnioedge-consultation-${booking.date}.ics`,
          content: icsBase64,
        },
      ],
    });

    if (!emailResult.dispatched) {
      console.info(
        '[APPOINTMENT_BOOKING_LOGGED]',
        JSON.stringify({
          date: booking.date,
          timeSlot: booking.timeSlot,
          format: booking.format,
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          reason: emailResult.reason,
          submittedAtGst,
        })
      );
    }

    const whatsappConfirmText = `Hi ${siteConfig.founder}, I just booked a ${booking.format} consultation for ${invite.formattedDate} at ${booking.timeSlot}. Name: ${booking.name}.`;

    return new Response(
      JSON.stringify({
        success: true,
        emailDispatched: emailResult.dispatched,
        booking: {
          date: booking.date,
          formattedDate: invite.formattedDate,
          timeSlot: booking.timeSlot,
          format: booking.format,
          name: booking.name,
        },
        googleCalendarUrl: invite.googleCalendarUrl,
        whatsappUrl: `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappConfirmText)}`,
        icsContent: invite.icsContent,
        message: `Your ${booking.format} session with ${siteConfig.founder} is reserved for ${invite.formattedDate} at ${booking.timeSlot}.`,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    console.error('[BOOKING_API_ERROR]:', err);
    return new Response(
      JSON.stringify({ error: `Unable to confirm booking automatically. Please WhatsApp ${siteConfig.whatsappDisplay} or email ${siteConfig.email}.` }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
