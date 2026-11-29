export interface ResendEmailOptions {
  to: string[];
  cc?: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  attachments?: Array<{
    filename: string;
    content: string;
  }>;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDubaiTimestamp(date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-AE', {
      timeZone: 'Asia/Dubai',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date) + ' GST (UTC+4)'
  );
}

export async function dispatchResendEmail(options: ResendEmailOptions): Promise<{
  dispatched: boolean;
  reason?: string;
}> {
  const resendApiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return { dispatched: false, reason: 'RESEND_API_KEY_NOT_CONFIGURED' };
  }

  try {
    const payload: Record<string, unknown> = {
      from: 'OmnioEdge Intake <intake@omnioedge.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    };
    if (options.cc && options.cc.length > 0) payload.cc = options.cc;
    if (options.replyTo) payload.reply_to = options.replyTo;
    if (options.attachments && options.attachments.length > 0) payload.attachments = options.attachments;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[RESEND_DELIVERY_WARNING]:', errText);
      return { dispatched: false, reason: errText };
    }

    return { dispatched: true };
  } catch (err) {
    console.error('[RESEND_FETCH_ERROR]:', err);
    return { dispatched: false, reason: String(err) };
  }
}
