'use client';

import { useState, type FormEvent } from 'react';
import { Arrow, Chat, Check, Mail, Pin } from '@/components/ui/Icons';
import ContactButton from '@/components/contact/ContactButton';
import PhoneCards from '@/components/contact/PhoneCards';
import Split from '@/components/ui/Split';
import { needs, site } from '@/lib/content';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact({ preset = [] }: { preset?: string[] }) {
  const [picks, setPicks] = useState<string[]>(preset);
  const [status, setStatus] = useState<Status>('idle');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');

  const toggle = (t: string) => setPicks((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const body = { ...data, needs: picks };
    const msg =
      `Hi 24digital, I’m ${data.name || 'getting in touch'}.` +
      (picks.length ? ` I need help with: ${picks.join(', ')}.` : '') +
      (data.message ? ` ${data.message}` : '');
    setSummary(msg);
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong.');
      setStatus('sent');
      form.reset();
      setPicks([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <div className="contact__panel">
          <span className="contact__orb" aria-hidden="true" />
          <div className="contact__info">
            <p className="eyebrow eyebrow--light">Start a project</p>
            <Split text="Got a launch, a fest, or a site that needs *fixing?" className="h2 h2--light" />
            <p className="contact__lede" data-reveal>
              Tell us what you’re working on — an app, a website, a campaign — and we’ll come back with a plan and a quote.
            </p>
            <div data-reveal>
              <PhoneCards tone="blue" />
            </div>
            <ul className="contact__meta" data-reveal>
              <li>
                <Mail size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <Pin size={16} /> Office · {site.city}, {site.country}
              </li>
            </ul>
          </div>

          <div className="contact__form-wrap" data-reveal>
            {status === 'sent' ? (
              <div className="sent">
                <span className="sent__icon">
                  <Check size={26} />
                </span>
                <h3>Got it — thank you.</h3>
                <p>Your enquiry is with the team. We’ll reply with next steps shortly.</p>
                <p className="sent__fast">Want to talk sooner? Message either number on WhatsApp.</p>
                <div className="sent__ctas">
                  <ContactButton className="btn btn-blue" mode="whatsapp" message={summary}>
                    <Chat size={17} /> WhatsApp us
                  </ContactButton>
                  <button className="btn btn-line" onClick={() => setStatus('idle')}>
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit}>
                {/* spam trap: hidden from people, bots fill it in */}
                <label className="hp" aria-hidden="true">
                  Company website
                  <input name="b_company_hp" tabIndex={-1} autoComplete="off" />
                </label>
                <div className="form__row">
                  <label className="field">
                    <span>Your name</span>
                    <input name="name" required autoComplete="name" placeholder="Full name" />
                  </label>
                  <label className="field">
                    <span>Phone or email</span>
                    <input name="contact" required autoComplete="email" placeholder="So we can reply" />
                  </label>
                </div>
                <label className="field">
                  <span>Company or brand <em>(optional)</em></span>
                  <input name="company" autoComplete="organization" placeholder="Company name" />
                </label>
                <fieldset className="field">
                  <legend>What do you need?</legend>
                  <div className="picks">
                    {needs.map((t) => (
                      <button
                        type="button"
                        key={t}
                        className={`pick ${picks.includes(t) ? 'is-on' : ''}`}
                        aria-pressed={picks.includes(t)}
                        onClick={() => toggle(t)}
                      >
                        {picks.includes(t) && <Check size={13} />} {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="field">
                  <span>Tell us a bit more</span>
                  <textarea name="message" rows={4} placeholder="What are you launching, and when?" />
                </label>
                {status === 'error' && (
                  <div className="form__err" role="alert">
                    <p>{error} You can also send this straight to us on WhatsApp.</p>
                    <ContactButton className="btn btn-line btn-sm" mode="whatsapp" message={summary}>
                      <Chat size={16} /> Send on WhatsApp
                    </ContactButton>
                  </div>
                )}
                <button className="btn btn-blue btn-lg btn-block magnet" type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'} <Arrow size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
