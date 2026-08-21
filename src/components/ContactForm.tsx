'use client';

import { FormEvent } from 'react';
import { landingSettings } from '@/data/content';

/**
 * Static-site contact form.
 *
 * There is no backend to POST to here, so submitting builds a `mailto:`
 * link and hands off to the visitor's own email client — this works with
 * zero server infrastructure. If you later want an in-page submission
 * (no email client popup), swap the handler below for a static-form
 * service like Formspree, Getform, or Web3Forms — each gives you a plain
 * form `action` URL, no backend code required.
 */
export default function ContactForm() {
  const recipient = landingSettings.email || 'you@example.com';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const subject = String(data.get('subject') || 'Portfolio contact form');
    const message = String(data.get('message') || '');

    const body = `From: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <Field label="Name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <div className="sm:col-span-2">
        <Field label="Subject" name="subject" />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-mist">
          Message
        </label>
        <textarea
          name="message"
          required
          minLength={10}
          rows={6}
          className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none placeholder:text-mist/50 focus:border-signal"
          placeholder="What would you like to build?"
        />
      </div>

      <p className="sm:col-span-2 font-mono text-xs text-mist">
        This opens your email app with the message pre-filled — nothing is sent from this page directly.
      </p>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="rounded-md bg-signal px-6 py-3 font-mono text-sm font-medium text-ink"
        >
          Open in email app
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-mist">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-md border border-line bg-transparent px-4 py-3 text-paper outline-none placeholder:text-mist/50 focus:border-signal"
      />
    </div>
  );
}
