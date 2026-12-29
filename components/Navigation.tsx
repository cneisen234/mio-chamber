'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { chamber } from '@/lib/chamber';
import { Button } from './Button';
import Glow from './Glow';
import { Seal, Wordmark } from './Logo';
import { useDialog } from './use-dialog';

const links = [
  { href: '/visitors-guide', label: 'Visitors Guide' },
  { href: '/events', label: 'Events' },
  { href: '/membership', label: 'Membership' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/about', label: 'About' },
];

/** How far a page scrolls before the header turns see-through */
const SCROLLED_PX = 10;
/** Each link of the phone menu comes in this long after the one before */
const LINK_DELAY_MS = 60;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLLED_PX);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setIsOpen(false), []);
  useDialog(isOpen, close, overlayRef, toggleRef);

  const isIn = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const current = (href: string) => (pathname === href ? 'page' : isIn(href) ? 'true' : undefined);

  return (
    <>
      <nav className={`site-header sticky top-0 z-50 transition-all ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container mx-auto px-4">
          <div className="flex h-18 items-center justify-between py-2.5">
            <Link href="/" className="flex items-center gap-2.5" onClick={close}>
              <Seal look="header" alt={chamber.name} first />
              <Wordmark look="header" />
            </Link>

            <ul className="hidden items-center gap-1 font-heading lg:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={current(l.href)}
                    className={`relative px-4 py-2 text-sm font-semibold transition-colors hover:opacity-70 ${isIn(l.href) ? 'text-green-ink' : 'text-navy'}`}
                  >
                    {l.label}
                    <span className={`absolute bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-green-deep transition-opacity ${isIn(l.href) ? 'opacity-100' : 'opacity-0'}`} />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <Button small href="/contact">Get in Touch</Button>
            </div>

            <button
              type="button"
              className="burger lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="phone-menu"
              ref={toggleRef}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div
        id="phone-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!isOpen}
        className={`nav-overlay fixed inset-0 z-40 bg-navy-deep transition-all duration-300 lg:hidden ${isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <Glow look="menu" />
        <Glow look="menuLow" />

        <div className="relative flex h-full flex-col px-8 pt-24 pb-10">
          <nav className="flex flex-1 flex-col justify-center">
            <ul className="space-y-1">
              {[{ href: '/', label: 'Home' }, ...links].map((l, i) => (
                <li key={l.href} className={isOpen ? 'fade-in-up' : ''} style={{ animationDelay: `${i * LINK_DELAY_MS}ms` }}>
                  <Link href={l.href} onClick={close} aria-current={current(l.href)} className="flex items-baseline py-2.5">
                    <span className={`font-heading text-4xl font-bold tracking-tight transition-colors ${isIn(l.href) ? 'text-green' : 'text-bone'}`}>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-foot pt-8">
            <Button look="green" wide="always" href="/contact" onClick={close}>Get in Touch</Button>
            <p className="mt-5 text-center font-marker text-2xl text-green">{chamber.tagline}</p>
          </div>
        </div>
      </div>
    </>
  );
}
