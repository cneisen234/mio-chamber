'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { useDialog } from './use-dialog';

const links = [
  { href: '/visitors-guide', label: 'Visitors Guide' },
  { href: '/events', label: 'Events' },
  { href: '/membership', label: 'Membership' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/about', label: 'About' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Subtle backdrop blur once the page is scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Phone menu: focus trap, Escape to close, focus return to the hamburger,
  // body-scroll lock.
  const overlayRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useDialog(isOpen, () => setIsOpen(false), overlayRef, toggleRef);

  return (
    <>
      <nav
        className="sticky top-0 z-50 transition-all"
        style={{
          backgroundColor: scrolled ? 'rgba(244, 241, 232, 0.88)' : 'var(--cream)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: `1px solid ${scrolled ? 'rgba(29, 58, 92, 0.14)' : 'transparent'}`,
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-18 py-2.5">
            {/* Brand — the seal + county wordmark */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              onClick={() => setIsOpen(false)}
            >
              <Image
                src="/photos/logo.webp"
                alt="Chamber of Commerce for Oscoda County"
                width={448}
                height={448}
                className="h-11 w-11 rounded-full object-cover"
                loading="eager"
              />
              <span className="flex flex-col leading-none">
                <span
                  className="text-lg md:text-xl font-bold tracking-tight"
                  style={{ color: 'var(--navy)', fontFamily: 'var(--font-outfit)' }}
                >
                  Oscoda County
                </span>
                <span
                  className="text-[0.7rem] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: 'var(--green-ink)' }}
                >
                  Chamber of Commerce
                </span>
              </span>
            </Link>

            {/* Desktop links */}
            <ul className="hidden lg:flex items-center gap-1" style={{ fontFamily: 'var(--font-outfit)' }}>
              {links.map((l) => {
                const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={pathname === l.href ? 'page' : active ? 'true' : undefined}
                      className="relative px-4 py-2 text-sm font-semibold transition-colors hover:opacity-70"
                      style={{ color: active ? 'var(--green-ink)' : 'var(--navy)' }}
                    >
                      {l.label}
                      <span
                        className="absolute left-1/2 -translate-x-1/2 bottom-0.5 w-1.5 h-1.5 rounded-full transition-opacity"
                        style={{ backgroundColor: 'var(--green-deep)', opacity: active ? 1 : 0 }}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA — wrapper controls visibility so the button's own
                `display` (from .btn-primary) can't override Tailwind's `hidden` */}
            <div className="hidden lg:block">
              <Link href="/contact" className="btn-primary text-sm">
                Get in Touch
              </Link>
            </div>

            {/* Hamburger — mobile */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full transition-colors"
              style={{ backgroundColor: isOpen ? 'var(--navy)' : 'rgba(29, 58, 92, 0.1)' }}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="phone-menu"
              ref={toggleRef}
            >
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span
                  className="block h-0.5 w-full transition-all origin-center"
                  style={{
                    backgroundColor: isOpen ? 'var(--bone)' : 'var(--navy)',
                    transform: isOpen ? 'rotate(45deg) translate(4px, 5px)' : 'none',
                  }}
                />
                <span
                  className="block h-0.5 w-full transition-all"
                  style={{ backgroundColor: isOpen ? 'var(--bone)' : 'var(--navy)', opacity: isOpen ? 0 : 1 }}
                />
                <span
                  className="block h-0.5 w-full transition-all origin-center"
                  style={{
                    backgroundColor: isOpen ? 'var(--bone)' : 'var(--navy)',
                    transform: isOpen ? 'rotate(-45deg) translate(4px, -5px)' : 'none',
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen mobile overlay */}
      <div
        id="phone-menu"
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!isOpen || undefined}
        className={`nav-overlay lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ backgroundColor: 'var(--navy-deep)' }}
      >
        {/* Ambient green + sky glow */}
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
        />

        <div className="relative h-full flex flex-col pt-24 pb-10 px-8">
          <nav className="flex-1 flex flex-col justify-center">
            <ul className="space-y-1">
              {[{ href: '/', label: 'Home' }, ...links].map((l, idx) => {
                const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
                return (
                  <li key={l.href} className={isOpen ? 'fade-in-up' : ''} style={{ animationDelay: `${idx * 60}ms` }}>
                    <Link href={l.href} onClick={() => setIsOpen(false)} aria-current={pathname === l.href ? 'page' : active ? 'true' : undefined} className="group flex items-baseline py-2.5">
                      <span
                        className="text-4xl font-bold tracking-tight transition-colors"
                        style={{
                          fontFamily: 'var(--font-outfit)',
                          color: active ? 'var(--green)' : 'var(--bone)',
                        }}
                      >
                        {l.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom CTA */}
          <div className="pt-8" style={{ borderTop: '1px solid rgba(122, 179, 60, 0.3)' }}>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="btn-green w-full text-lg"
            >
              Get in Touch
            </Link>
            <p className="mt-5 text-center font-marker text-2xl" style={{ color: 'var(--green)' }}>
              Connect. Support. Grow.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
