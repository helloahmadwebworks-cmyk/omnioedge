import type { APIRoute } from 'astro';
import { validateContactForm } from '../../lib/validation/forms';

export const prerender = false; // Runs server-side at request time

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();

    // 1. Anti-spam honeypot verification
    if (data.honeypot && data.honeypot.trim() !== '') {
      return new Response(JSON.stringify({ error: 'Spam detected.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // 2. Strict Zod Schema Validation
    const validation = validateContactForm(data);
    if (!validation.success) {
      const errorMsg = validation.error.errors[0]?.message || 'Invalid input data.';
      return new Response(JSON.stringify({ error: errorMsg }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { email, scope, company, message } = validation.data;

    // 3. Log lead safely (In production, forward to HubSpot/CRM/Webhook)
    console.log(`[LEAD RECEIVED]: ${email} | Scope: ${scope} | Company: ${company || 'N/A'}`);

    // 4. Return success response
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Dialogue request noted. A senior partner will respond within 24 hours under mutual non-disclosure.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Server error processing request. Please email partner@omnioedge.com directly.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
