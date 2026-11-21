import type { APIRoute } from 'astro';
import { validateContactForm } from '../../lib/validation/forms';

export const prerender = false; // Runs server-side at request time via Cloudflare adapter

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

    const lead = validation.data;

    // 3. Log lead safely
    console.log(`[LEAD RECEIVED - ${lead.formType?.toUpperCase()}]: ${lead.email} | Name: ${lead.name || 'N/A'} | Company: ${lead.company || 'N/A'} | Service: ${lead.service || lead.objective || 'N/A'}`);

    // 4. Return tailored confirmation
    const responseMessage = lead.formType === 'audit'
      ? 'Audit request noted. A senior partner will review your digital presence and deliver an executive assessment within 1 business day.'
      : 'Project enquiry noted. A senior partner will review your requirements and reach out within 1 business day under mutual confidentiality.';

    return new Response(
      JSON.stringify({
        success: true,
        message: responseMessage,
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
