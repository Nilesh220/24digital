import { NextResponse } from 'next/server';

/**
 * Contact form endpoint: spam trap, rate limit, email via Resend, optional webhook.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY      API key from resend.com — without it, enquiries are only logged
 *   RESEND_FROM_EMAIL   a sender verified in Resend, e.g. "24digital <hello@24digital.store>"
 *   RESEND_TO_EMAIL     where enquiries go (comma-separate for several), default support@24digital.store
 *   CONTACT_WEBHOOK_URL optional: also POST each enquiry to Slack, Make, Zapier or a CRM
 */

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimit = new Map<string, { count: number; first: number }>();

type Body = {
  name?: unknown;
  contact?: unknown;
  company?: unknown;
  message?: unknown;
  needs?: unknown;
  b_company_hp?: unknown;
};

const clean = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s\-()]{8,18}$/;

export async function POST(req: Request) {
  try {
    // 1. Rate limit by IP
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();
    if (ip !== 'unknown') {
      const rec = rateLimit.get(ip);
      if (rec && now - rec.first < RATE_LIMIT_WINDOW_MS) {
        if (rec.count >= MAX_REQUESTS_PER_WINDOW) {
          return NextResponse.json(
            { ok: false, error: 'Too many messages in a short time. Please call or WhatsApp us instead.' },
            { status: 429 },
          );
        }
        rec.count += 1;
      } else {
        rateLimit.set(ip, { count: 1, first: now });
      }
    }

    const raw = (await req.json().catch(() => null)) as Body | null;
    if (!raw) return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });

    // 2. Spam trap: a hidden field people never see. Bots fill it; pretend success.
    if (clean(raw.b_company_hp)) {
      console.warn('[contact:honeypot]', { ip });
      return NextResponse.json({ ok: true });
    }

    // 3. Validate
    const name = clean(raw.name, 120);
    const contact = clean(raw.contact, 160);
    const company = clean(raw.company, 160);
    const message = clean(raw.message);
    const needsRaw: unknown = raw.needs;
    const needs = Array.isArray(needsRaw)
      ? needsRaw.filter((n): n is string => typeof n === 'string').map((n) => n.slice(0, 60)).slice(0, 20)
      : [];

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: 'Please add your name.' }, { status: 400 });
    }
    const isEmail = EMAIL.test(contact);
    if (!isEmail && !PHONE.test(contact)) {
      return NextResponse.json({ ok: false, error: 'Please add a valid phone number or email.' }, { status: 400 });
    }

    const needsText = needs.length ? needs.join(', ') : 'General enquiry';
    const lines = [
      `Name: ${name}`,
      `Phone or email: ${contact}`,
      company && `Company: ${company}`,
      `Needs: ${needsText}`,
      message && `Message:\n${message}`,
    ].filter(Boolean) as string[];
    console.log('[contact:enquiry]\n' + lines.join('\n'));

    // 4. Email via Resend
    const { RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_TO_EMAIL, CONTACT_WEBHOOK_URL } = process.env;
    if (RESEND_API_KEY) {
      const from = RESEND_FROM_EMAIL || '24digital Enquiries <onboarding@resend.dev>';
      const to = (RESEND_TO_EMAIL || 'support@24digital.store').split(',').map((s) => s.trim()).filter(Boolean);
      const received = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      const row = (k: string, v: string) =>
        `<tr><td style="padding:8px 0;font-weight:600;width:150px;vertical-align:top">${k}</td><td style="padding:8px 0">${v}</td></tr>`;
      const html = `
        <div style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;color:#121212;padding:20px">
          <h2 style="color:#2733FF;margin:0 0 6px">New website enquiry</h2>
          <p style="font-size:13px;color:#666;margin:0">Received ${esc(received)} IST</p>
          <hr style="border:none;border-top:1px solid #eee;margin:18px 0" />
          <table style="width:100%;border-collapse:collapse;font-size:15px">
            ${row('Name', esc(name))}
            ${row('Phone or email', esc(contact))}
            ${company ? row('Company', esc(company)) : ''}
            ${row('Needs', esc(needsText))}
          </table>
          <div style="margin-top:20px;background:#f7f6f2;padding:16px;border-radius:10px;border-left:4px solid #2733FF">
            <p style="margin:0;font-weight:600;font-size:14px">Message</p>
            <p style="margin:8px 0 0;font-size:15px;white-space:pre-wrap;line-height:1.5">${esc(message || 'No message.')}</p>
          </div>
        </div>`;
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from,
          to,
          ...(isEmail ? { reply_to: contact } : {}),
          subject: `New enquiry: ${name} — ${needsText}`,
          html,
          text: lines.join('\n'),
        }),
      }).catch((err: unknown) => {
        console.error('[contact:resend_fetch_failed]', err);
        return null;
      });
      if (!res || !res.ok) {
        if (res) console.error('[contact:resend_error]', res.status, await res.text().catch(() => ''));
        return NextResponse.json({ ok: false, error: 'We couldn’t send that just now.' }, { status: 502 });
      }
    }

    // 5. Optional webhook
    if (CONTACT_WEBHOOK_URL) {
      await fetch(CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: lines.join('\n'), data: { name, contact, company, needs, message } }),
      }).catch((err: unknown) => console.error('[contact:webhook_error]', err));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[contact:error]', err);
    return NextResponse.json({ ok: false, error: 'Something went wrong.' }, { status: 500 });
  }
}
