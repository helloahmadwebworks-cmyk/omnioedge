import type { APIRoute } from 'astro';
import { validateEmployeeLeadForm } from '../../lib/validation/forms';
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

    const validation = validateEmployeeLeadForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Please complete all required employee and client fields.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const lead = validation.data;
    const submittedAtGst = formatDubaiTimestamp();

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #111315; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 24px; background: #FAF8F5; border: 1px solid #E5E2DA; border-radius: 16px;">
        <p style="font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; color: #B53B12; font-weight: bold; margin: 0 0 8px;">OmnioEdge Internal Intake · Staff Client Lead</p>
        <h1 style="font-size: 22px; margin: 0 0 18px; color: #111315;">New Client Lead: ${escapeHtml(lead.clientName)}</h1>
        <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 12px; overflow: hidden;">
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold; width: 38%;">Employee Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(lead.employeeName)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Employee Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(lead.employeeEmail)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Client Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(lead.clientName)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Client Phone / WhatsApp</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(lead.clientPhone)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Client Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(lead.clientEmail)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold; vertical-align: top;">Client Description / Requirement</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; white-space: pre-wrap;">${escapeHtml(lead.clientDescription)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: bold;">Submitted At (UAE GST)</td><td style="padding: 10px 14px;">${escapeHtml(submittedAtGst)}</td></tr>
        </table>
      </div>
    `;

    const textBody = [
      `New Client Lead: ${lead.clientName} (Submitted by ${lead.employeeName}) — OmnioEdge`,
      `Employee Name: ${lead.employeeName}`,
      `Employee Email: ${lead.employeeEmail}`,
      `Client Name: ${lead.clientName}`,
      `Client Phone / WhatsApp: ${lead.clientPhone}`,
      `Client Email: ${lead.clientEmail}`,
      `Client Description / Requirement:\n${lead.clientDescription}`,
      `Submitted At (UAE GST): ${submittedAtGst}`,
    ].join('\n\n');

    const emailResult = await dispatchResendEmail({
      to: [siteConfig.email],
      cc: [lead.employeeEmail],
      replyTo: lead.employeeEmail,
      subject: `New Client Lead: ${lead.clientName} (Submitted by ${lead.employeeName}) — OmnioEdge`,
      html: htmlBody,
      text: textBody,
    });

    if (!emailResult.dispatched) {
      console.info(
        '[EMPLOYEE_LEAD_LOGGED]',
        JSON.stringify({
          employeeName: lead.employeeName,
          employeeEmail: lead.employeeEmail,
          clientName: lead.clientName,
          clientPhone: lead.clientPhone,
          clientEmail: lead.clientEmail,
          submittedAtGst,
          reason: emailResult.reason,
        })
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        emailDispatched: emailResult.dispatched,
        submittedAtGst,
        message: `Lead for ${lead.clientName} submitted cleanly. Confirmation copy queued for ${lead.employeeEmail}.`,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    console.error('[EMPLOYEE_LEAD_API_ERROR]:', err);
    return new Response(
      JSON.stringify({ error: `Unable to submit employee lead right now. Please email ${siteConfig.email} directly.` }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
