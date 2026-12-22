'use client';

import { useState } from 'react';
import { Send, Mail } from 'lucide-react';
import { CONTACT_LIMITS } from '@portfolio/content/limits';
import { gmailComposeUrl, mailtoUrl } from '@/lib/mail';

/**
 * No backend: on submit, the visitor's own Gmail opens in a new tab with my
 * address, a subject and their message already filled in. They review and
 * press Send there, so nothing is stored or sent by this site.
 */
export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  const subject = name.trim() ? `Hello from ${name.trim()} (via your portfolio)` : 'Hello (via your portfolio)';
  const body = message.trim() ? `${message.trim()}\n\n— ${name.trim() || 'Sent from your portfolio'}` : '';

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(gmailComposeUrl(email, subject, body), '_blank', 'noopener,noreferrer');
    setOpened(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="mb-2 block text-sm text-fg-muted">
          Your name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          maxLength={CONTACT_LIMITS.name}
          autoComplete="name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="field"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm text-fg-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          maxLength={CONTACT_LIMITS.message}
          placeholder="Tell me about the role or project…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-primary" data-magnetic>
          <Send className="size-4" aria-hidden="true" /> Open in Gmail
          <span className="sr-only">(opens in a new tab)</span>
        </button>
        <a
          href={mailtoUrl(email, subject, body)}
          className="inline-flex items-center gap-1.5 text-sm text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
        >
          <Mail className="size-4" aria-hidden="true" /> Use another mail app
        </a>
      </div>

      <p role="status" className="text-xs text-fg-subtle">
        {opened
          ? 'Gmail opened in a new tab with your message. Just press Send there.'
          : 'Opens Gmail with my address and your message filled in. You send it from your own account.'}
      </p>
    </form>
  );
}
