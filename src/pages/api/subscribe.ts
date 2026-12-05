import type { APIRoute } from 'astro';
import { validateSubscribeForm } from '../../lib/validation/forms';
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

    const validation = validateSubscribeForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Please enter a valid email address.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const sub = validation.data;
    const submittedAtGst = formatDubaiTimestamp();
    const interestsText = sub.interests.length > 0 ? sub.interests.join(', ') : 'All Edge Notes Briefings';

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #1C1B18; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 24px; background: #F7F4EE; border: 1px solid #E5E2DA; border-radius: 14px;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #B84C32; font-weight: bold; margin: 0 0 8px;">OmnioEdge · Insights Subscription</p>
        <h1 style="font-size: 20px; margin: 0 0 16px; color: #1C1B18;">New Executive Subscriber</h1>
        <table style="width: 100%; border-collapse: collapse; background: #FFFFFF; border-radius: 10px; overflow: hidden;">
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold; width: 35%;">Email</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(sub.email)}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Name</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(sub.name || 'Not provided')}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Company</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(sub.company || 'Not provided')}</td></tr>
          <tr><td style="padding: 10px 14px; border-bottom: 1px solid #EEE; font-weight: bold;">Topics</td><td style="padding: 10px 14px; border-bottom: 1px solid #EEE;">${escapeHtml(interestsText)}</td></tr>
          <tr><td style="padding: 10px 14px; font-weight: bold;">Submitted At (UAE GST)</td><td style="padding: 10px 14px;">${escapeHtml(submittedAtGst)}</td></tr>
        </table>
      </div>
    `;

    const textBody = [
      `New Executive Subscriber — OmnioEdge Insights`,
      `Email: ${sub.email}`,
      `Name: ${sub.name || 'Not provided'}`,
      `Company: ${sub.company || 'Not provided'}`,
      `Topics: ${interestsText}`,
      `Submitted At (UAE GST): ${submittedAtGst}`,
    ].join('\n');

    const emailResult = await dispatchResendEmail({
      to: [siteConfig.email],
      replyTo: sub.email,
      subject: `OmnioEdge Subscription: ${sub.email}`,
      html: htmlBody,
      text: textBody,
    });

    if (!emailResult.dispatched) {
      console.info(
        '[INSIGHTS_SUBSCRIBER_LOGGED]',
        JSON.stringify({ email: sub.email, name: sub.name, interests: interestsText, submittedAtGst, reason: emailResult.reason })
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        emailDispatched: emailResult.dispatched,
        submittedAtGst,
        message: 'You are subscribed to OmnioEdge Insights.',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('[Subscribe API Error]:', err);
    return new Response(JSON.stringify({ error: 'Unable to save subscription right now.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
