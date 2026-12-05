import type { APIRoute } from 'astro';
import { validateReferralForm } from '../../lib/validation/forms';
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

    const validation = validateReferralForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Please complete all required referral fields.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const ref = validation.data;
    const submittedAtGst = formatDubaiTimestamp();

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #202B2B; line-height: 1.6; max-width: 640px; margin: 0 auto; padding: 24px; background: #F4F1E8; border: 1px solid #D9D4C8; border-radius: 14px;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #102E32; font-weight: bold; margin: 0 0 8px;">OmnioEdge · Partner Referral Submission</p>
        <h1 style="font-size: 22px; margin: 0 0 18px; color: #102E32;">New Referral: ${escapeHtml(ref.prospectCompany)}</h1>
        <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 10px; overflow: hidden;">
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold; width: 38%;">Referrer Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.referrerName)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Referrer Company</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.referrerCompany)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Partner Category</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.partnerCategory)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Referrer Contact</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.referrerContact)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Prospect Company</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.prospectCompany)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Prospect Contact &amp; Role</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.prospectContactName)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Prospect Phone / Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.prospectContact)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Prospect Website</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.prospectWebsite || 'Not provided')}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Primary Need</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.primaryNeed)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Partnership Structure</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.partnershipStructure)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Introduction Style</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(ref.introductionStyle)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold; vertical-align: top;">Context / Notes</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; white-space: pre-wrap;">${escapeHtml(ref.notes || 'None provided')}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: bold;">Submitted At (UAE GST)</td><td style="padding: 10px 14px;">${escapeHtml(submittedAtGst)}</td></tr>
        </table>
      </div>
    `;

    const textBody = [
      `Partner Referral: ${ref.prospectCompany} (from ${ref.referrerName}) — OmnioEdge`,
      `Referrer: ${ref.referrerName}, ${ref.referrerCompany} (${ref.partnerCategory}) — ${ref.referrerContact}`,
      `Prospect: ${ref.prospectCompany} — ${ref.prospectContactName} (${ref.prospectContact})`,
      `Website: ${ref.prospectWebsite || 'Not provided'}`,
      `Primary Need: ${ref.primaryNeed}`,
      `Preferred Structure: ${ref.partnershipStructure}`,
      `Introduction Style: ${ref.introductionStyle}`,
      `Notes: ${ref.notes || 'None provided'}`,
      `Submitted At (UAE GST): ${submittedAtGst}`,
    ].join('\n');

    const emailResult = await dispatchResendEmail({
      to: [siteConfig.partnershipsEmail],
      cc: [siteConfig.email],
      subject: `Partner Referral: ${ref.prospectCompany} (from ${ref.referrerName})`,
      html: htmlBody,
      text: textBody,
    });

    if (!emailResult.dispatched) {
      console.info(
        '[PARTNER_REFERRAL_LOGGED]',
        JSON.stringify({
          referrerName: ref.referrerName,
          referrerCompany: ref.referrerCompany,
          prospectCompany: ref.prospectCompany,
          primaryNeed: ref.primaryNeed,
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
        message: 'Referral received. We will reply within one working day.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[Referral API Error]:', err);
    return new Response(JSON.stringify({ error: 'Unable to submit referral right now.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
