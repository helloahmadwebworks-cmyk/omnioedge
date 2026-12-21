import type { APIRoute } from 'astro';
import { validateContactForm } from '../../lib/validation/forms';
import { siteConfig } from '../../lib/site-config';

export const prerender = false; // Executed on request via Vercel Serverless Function

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();

    // 1. Anti-spam honeypot check
    if (typeof data?.honeypot === 'string' && data.honeypot.trim() !== '') {
      return new Response(JSON.stringify({ error: 'Invalid submission.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 2. Strict Zod Validation
    const validation = validateContactForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Please check your form details and try again.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const lead = validation.data;
    const timestamp = new Date().toISOString();
    const resendApiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
    const crmWebhookUrl = import.meta.env.CRM_WEBHOOK_URL || process.env.CRM_WEBHOOK_URL;

    const contactValue = (lead.email || lead.phone || '').trim();
    const hasEmailReplyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);

    const leadSummaryText = [
      `Form Type: ${lead.formType || 'enquiry'}`,
      `Name: ${lead.name || 'Not provided'}`,
      `Email / Contact: ${contactValue || 'Not provided'}`,
      `Company & Website: ${lead.company || 'Not provided'}`,
      `Preferred Contact: ${lead.objective || 'Email'}`,
      ...(lead.interests && lead.interests.length > 0 ? [`Areas of Interest: ${lead.interests.join(', ')}`] : []),
      `Commercial Friction / Notes: ${lead.message || 'Not provided'}`,
      `Submitted At: ${timestamp}`,
    ].join('\n');

    // 3. Optional Resend Notification Email
    let emailDispatched = false;
    if (resendApiKey) {
      try {
        const subjectPrefix =
          lead.formType === 'real-estate'
            ? 'Brokerage '
            : lead.formType === 'advisory'
              ? 'Advisory Practice '
              : lead.formType === 'ecommerce'
                ? 'E-commerce '
                : '';

        const resendPayload: Record<string, any> = {
          from: `OmnioEdge Intake <intake@omnioedge.com>`,
          to: [siteConfig.email],
          subject: `New ${subjectPrefix}Edge Audit Request: ${lead.company || lead.name || contactValue}`,
          text: leadSummaryText,
        };
        if (hasEmailReplyTo) resendPayload.reply_to = contactValue;

        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify(resendPayload),
        });
        emailDispatched = resendRes.ok;
        if (!resendRes.ok) {
          console.error('[RESEND DELIVERY WARNING]:', await resendRes.text());
        }
      } catch (err) {
        console.error('[RESEND FETCH ERROR]:', err);
      }
    }

    // 4. Optional CRM Webhook Forwarding (Zoho / Odoo / Make)
    let crmForwarded = false;
    if (crmWebhookUrl) {
      try {
        const crmRes = await fetch(crmWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'omnioedge.com',
            formType: lead.formType || 'audit',
            name: lead.name || '',
            email: lead.email,
            company: lead.company || '',
            preferredContact: lead.objective || 'Email',
            message: lead.message || '',
            submittedAt: timestamp,
          }),
        });
        crmForwarded = crmRes.ok;
        if (!crmRes.ok) {
          console.error('[CRM WEBHOOK WARNING]:', crmRes.status);
        }
      } catch (err) {
        console.error('[CRM WEBHOOK ERROR]:', err);
      }
    }

    // 5. Clean Structured Logging Fallback / Audit Trail
    if (!emailDispatched && !crmForwarded) {
      console.info('[EDGE_AUDIT_LEAD_LOGGED]', JSON.stringify({
        name: lead.name || 'N/A',
        email: lead.email,
        company: lead.company || 'N/A',
        preferredContact: lead.objective || 'Email',
        submittedAt: timestamp,
      }));
    }

    return new Response(
      JSON.stringify({
        success: true,
        emailDispatched,
        message: 'Your Edge Audit request has been received. Seemant will review your website and reply within one working day.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    console.error('[CONTACT_API_ERROR]:', err);
    return new Response(
      JSON.stringify({ error: `Unable to submit request automatically. Please email ${siteConfig.email} or message on WhatsApp.` }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
