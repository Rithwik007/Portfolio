import { NextResponse, type NextRequest } from 'next/server';
import { contactFormSchema } from '@portfolio/content';
import { site } from '@/content/site';
import { clientIp, isSameOrigin, jsonError, readJson } from '@/lib/http';
import { rateLimit } from '@/lib/rate-limit';

export const maxDuration = 15;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(req: NextRequest) {
  if (!isSameOrigin(req)) return jsonError('Forbidden.', 403);

  const limited = rateLimit('contact', clientIp(req), { limit: 5, windowMs: 10 * 60_000 });
  if (!limited.ok) {
    return jsonError('Too many messages. Please try again later or email me directly.', 429, {
      'Retry-After': String(limited.retryAfter),
    });
  }

  const parsed = contactFormSchema.safeParse(await readJson(req));
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      fields[key] ??= issue.message;
    }
    return NextResponse.json({ error: 'Please fix the highlighted fields.', fields }, { status: 400 });
  }

  const { name, email, message, company } = parsed.data;

  // Honeypot filled → almost certainly a bot. Pretend success, send nothing.
  if (company) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set');
    return jsonError(`The form is temporarily unavailable. Please email ${site.email} directly.`, 503);
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/[\r\n]+/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      // Log status only — never the visitor's personal data.
      console.error('[contact] Resend error', res.status, (await res.text().catch(() => '')).slice(0, 300));
      return jsonError(`Your message couldn't be sent. Please email ${site.email} directly.`, 502);
    }
  } catch (err) {
    console.error('[contact] request failed:', err instanceof Error ? err.message : err);
    return jsonError(`Your message couldn't be sent. Please email ${site.email} directly.`, 502);
  }

  return NextResponse.json({ ok: true });
}
