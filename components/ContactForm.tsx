'use client';

import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { chamber } from '@/lib/chamber';
import {
  checkContact,
  contactFields,
  findReason,
  maxLengths,
  readContact,
  reasons,
  type ContactErrors,
  type ContactField,
  type Reason,
} from '@/lib/contact';

type Status = 'idle' | 'sending' | 'failed';

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

/** Asks reCAPTCHA (loaded in app/layout.tsx) for a token. Gives up after 10 seconds. */
function getToken(): Promise<string> {
  return new Promise((resolve, reject) => {
    const recaptcha = window.grecaptcha;
    if (!recaptcha || !RECAPTCHA_SITE_KEY) return reject(new Error('reCAPTCHA is not loaded'));
    setTimeout(() => reject(new Error('reCAPTCHA took too long')), 10_000);
    recaptcha.ready(() => {
      recaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'contact' }).then(resolve, reject);
    });
  });
}

/** Reads ?reason= from the link, so Join and Volunteer open with theirs picked. */
export function ContactFormFromLink() {
  const reason = findReason(useSearchParams().get('reason'));
  return <ContactForm key={reason?.id ?? 'none'} startWith={reason} />;
}

export function ContactForm({ startWith }: { startWith?: Reason }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState<Reason | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function showErrors(found: ContactErrors) {
    setErrors(found);
    setStatus('idle');
    const first = contactFields.find((f) => found[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  function clearError(field: ContactField) {
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;

    const data = Object.fromEntries(new FormData(e.currentTarget));
    const values = readContact(data);
    const found = checkContact(values);
    if (Object.keys(found).length > 0) {
      showErrors(found);
      return;
    }

    setErrors({});
    setStatus('sending');
    try {
      const token = await getToken();
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, company: data.company, token }),
      });
      const reply = (await res.json()) as { ok: boolean; errors?: ContactErrors };
      if (reply.errors) {
        showErrors(reply.errors);
        return;
      }
      if (!res.ok || !reply.ok) throw new Error('not sent');
      setStatus('idle');
      setSent(findReason(values.reason) ?? null);
    } catch {
      setStatus('failed');
    }
  }

  function startOver() {
    // Put the form back first, so the keyboard can land on it
    flushSync(() => setSent(null));
    const form = formRef.current;
    (form?.querySelector<HTMLElement>('[name="reason"]:checked') ??
      form?.querySelector<HTMLElement>('[name="reason"]'))?.focus();
  }

  if (sent) return <ThankYou reason={sent} onAgain={startOver} />;

  const sending = status === 'sending';

  // Ties each field to its error, for screen readers
  const errorProps = (field: ContactField) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="card p-6 sm:p-9">
      <h2 className="text-2xl md:text-3xl mb-7" style={{ color: 'var(--navy)' }}>Send us a message</h2>

      <fieldset
        role="radiogroup"
        aria-labelledby="reason-label"
        aria-required="true"
        {...errorProps('reason')}
        className="mb-6"
      >
        <legend id="reason-label" className="field-label">What is this about?</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {reasons.map((r) => (
            <label key={r.id} className="choice">
              <input
                type="radio"
                name="reason"
                value={r.id}
                defaultChecked={r.id === startWith?.id}
                onChange={() => clearError('reason')}
              />
              <span className="choice-mark" aria-hidden="true" />
              {r.label}
            </label>
          ))}
        </div>
        <FieldError field="reason" errors={errors} />
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-x-5 gap-y-6 mb-6">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="field-label">Name</label>
          <input
            id="name" name="name" type="text" autoComplete="name" aria-required="true"
            maxLength={maxLengths.name} className="field"
            onChange={() => clearError('name')} {...errorProps('name')}
          />
          <FieldError field="name" errors={errors} />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input
            id="email" name="email" type="email" autoComplete="email" aria-required="true"
            maxLength={maxLengths.email} className="field"
            onChange={() => clearError('email')} {...errorProps('email')}
          />
          <FieldError field="email" errors={errors} />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Phone <span className="font-normal" style={{ color: 'var(--stone)' }}>(optional)</span>
          </label>
          <input
            id="phone" name="phone" type="tel" autoComplete="tel"
            maxLength={maxLengths.phone} className="field"
            onChange={() => clearError('phone')} {...errorProps('phone')}
          />
          <FieldError field="phone" errors={errors} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message-text" className="field-label">Message</label>
          <textarea
            id="message-text" name="message" rows={5} aria-required="true"
            maxLength={maxLengths.message} className="field"
            onChange={() => clearError('message')} {...errorProps('message')}
          />
          <FieldError field="message" errors={errors} />
        </div>
      </div>

      {/* Hidden from people; bots fill it in and give themselves away */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Always on the page, so screen readers announce the message when it appears */}
      <div role="alert">
        {status === 'failed' && (
          <p className="form-failed mb-6">
            Sorry, your message didn&apos;t send. Please try again, call us at{' '}
            <a href={chamber.phoneHref} className="underline whitespace-nowrap">{chamber.phone}</a>, or email{' '}
            <a href={chamber.emailHref} className="underline break-words">{chamber.email}</a>.
          </p>
        )}
      </div>

      {/* aria-disabled, not disabled, so the keyboard keeps its place while sending */}
      <button type="submit" aria-disabled={sending} className="btn-primary text-base w-full sm:w-auto">
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}

function FieldError({ field, errors }: { field: ContactField; errors: ContactErrors }) {
  if (!errors[field]) return null;
  return <p id={`${field}-error`} className="field-error">{errors[field]}</p>;
}

function ThankYou({ reason, onAgain }: { reason: Reason; onAgain: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);

  // The form just left the page: bring the thank-you into view and read it out
  useEffect(() => {
    heading.current?.closest('section')?.scrollIntoView({ block: 'start' });
    heading.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className="band-navy rounded-[1.1rem] px-6 py-12 sm:py-14 text-center flex flex-col items-center"
      style={{ backgroundColor: 'var(--navy)' }}
    >
      <Image src="/photos/logo.webp" alt="" width={112} height={112} className="rounded-full mb-6" />
      <p className="font-marker text-4xl mb-2" style={{ color: 'var(--green)' }}>Message sent</p>
      <h2
        ref={heading}
        tabIndex={-1}
        className="text-3xl md:text-4xl mb-4 max-w-xl outline-none"
        style={{ color: 'var(--bone)' }}
      >
        {reason.thanks}
      </h2>
      <p className="text-lg mb-8" style={{ color: 'var(--bone)' }}>{reason.next}</p>
      <button type="button" onClick={onAgain} className="btn-outline btn-outline-cream text-base">
        Send another message
      </button>
    </div>
  );
}
