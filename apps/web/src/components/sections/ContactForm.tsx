'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react';
import { CONTACT_LIMITS } from '@portfolio/content/limits';

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Fields = Partial<Record<'name' | 'email' | 'message', string>>;

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [fields, setFields] = useState<Fields>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setStatus('sending');
    setError('');
    setFields({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; fields?: Fields };
      if (!res.ok) {
        setFields(body.fields ?? {});
        throw new Error(body.error ?? 'Something went wrong.');
      }
      form.reset();
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex min-h-[22rem] flex-col items-center justify-center text-center animate-in fade-in-0 zoom-in-95">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-medium text-fg">Message sent</h3>
        <p className="mt-2 max-w-xs text-sm text-fg-muted">Thanks for reaching out. I&apos;ll reply to your email soon.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost mt-6 px-4 py-2">
          Send another
        </button>
      </div>
    );
  }

  const field = (name: keyof Fields) => ({
    name,
    id: `contact-${name}`,
    'aria-invalid': fields[name] ? true : undefined,
    'aria-describedby': fields[name] ? `contact-${name}-error` : undefined,
  });
  const fieldError = (name: keyof Fields) =>
    fields[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-danger">
        {fields[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm text-fg-muted">
            Name
          </label>
          <input {...field('name')} type="text" required maxLength={CONTACT_LIMITS.name} autoComplete="name" placeholder="Your name" className="field" />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm text-fg-muted">
            Email
          </label>
          <input {...field('email')} type="email" required maxLength={254} autoComplete="email" placeholder="you@company.com" className="field" />
          {fieldError('email')}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm text-fg-muted">
          Message
        </label>
        <textarea
          {...field('message')}
          required
          rows={5}
          minLength={CONTACT_LIMITS.messageMin}
          maxLength={CONTACT_LIMITS.message}
          placeholder="Tell me about the role or project…"
          className="field resize-y"
        />
        {fieldError('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === 'error' && (
        <div role="alert" className="flex gap-3 rounded-xl border border-danger/25 bg-danger/5 p-4 text-sm animate-in fade-in-0 slide-in-from-top-1">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden="true" />
          <p className="text-fg-muted">
            {error}{' '}
            <a href={`mailto:${email}`} className="text-accent underline underline-offset-2">
              Email me instead
            </a>
          </p>
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto" data-magnetic>
        {status === 'sending' ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" /> Send message
          </>
        )}
      </button>
    </form>
  );
}
