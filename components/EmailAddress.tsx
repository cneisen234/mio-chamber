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
        className={`btn-primary inline-flex items-center justify-center gap-2 max-w-full break-all text-center leading-tight ${className}`}
        aria-label="Copy email address"
      >
        {copied ? 'Copied to clipboard!' : address}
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
