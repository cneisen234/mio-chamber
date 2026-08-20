'use client';

import { useState } from 'react';
import { chamber } from '@/lib/chamber';

/*
 * Bot-resistant email. The address is never written as a literal string or a
 * mailto: link in the rendered HTML — it's assembled from parts at runtime and
 * offered as click-to-copy, so scrapers crawling the static source come up empty.
 */
const USER = chamber.emailUser;
const DOMAIN = chamber.emailDomain.split('.');

type Props = {
  /** 'link' = inline navy text (footer), 'button' = pill button (contact/CTAs) */
  variant?: 'link' | 'button';
  /** true when placed on a dark/navy background */
  onDark?: boolean;
  className?: string;
};

export default function EmailAddress({ variant = 'link', onDark = false, className = '' }: Props) {
  const [copied, setCopied] = useState(false);
  const address = `${USER}@${DOMAIN.join('.')}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (variant === 'button') {
    return (
      <button
        onClick={copy}
        className={`btn-primary inline-flex items-center justify-center gap-2 max-w-full whitespace-nowrap ${className}`}
        aria-label={`Copy email address ${address}`}
        title={address}
      >
        {copied ? (
          'Copied to clipboard!'
        ) : (
          <>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email the Chamber
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={copy}
      className={`inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 max-w-full break-all text-left font-semibold hover:underline ${className}`}
      style={{ color: onDark ? 'var(--bone)' : 'var(--navy)' }}
      aria-label="Copy email address"
    >
      <span className="break-all">{address}</span>
      <span className="text-xs" style={{ color: onDark ? 'var(--green)' : 'var(--stone)' }}>
        {copied ? '(copied!)' : '(click to copy)'}
      </span>
    </button>
  );
}
