import Link from 'next/link';
import Image from 'next/image';
import { chamber } from '@/lib/chamber';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden mt-auto" style={{ backgroundColor: 'var(--navy-deep)' }}>
      {/* Ambient glows echoing the mobile menu + flyers */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }}
      />

      <div className="container mx-auto px-4 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/photos/logo.webp"
                alt="Chamber of Commerce for Oscoda County"
                width={448}
                height={448}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div className="leading-tight">
                <span className="block text-xl font-bold" style={{ color: 'var(--bone)', fontFamily: 'var(--font-outfit)' }}>
                  Oscoda County
                </span>
                <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--green)' }}>
                  Chamber of Commerce
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--bone)', opacity: 0.72 }}>
              {chamber.blurb}
            </p>
            <p className="mt-5 font-marker text-3xl" style={{ color: 'var(--green)' }}>
              {chamber.tagline}
            </p>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] mb-4" style={{ color: 'var(--bone)' }}>
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/visitors-guide', label: 'Visitors Guide' },
                { href: '/events', label: 'Upcoming Events' },
                { href: '/membership', label: 'Join the Chamber' },
                { href: '/volunteer', label: 'Volunteer' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="tap-area transition-colors hover:underline" style={{ color: 'var(--bone)', opacity: 0.72 }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] mb-4" style={{ color: 'var(--bone)' }}>
              Get in Touch
            </h2>
            <div className="space-y-2.5 text-sm" style={{ color: 'var(--bone)', opacity: 0.85 }}>
              <p>
                {chamber.address}<br />
                {chamber.poBox} · {chamber.cityStateZip}
              </p>
              <p>
                <a href={chamber.phoneHref} className="tap-area font-semibold hover:underline" style={{ color: 'var(--bone)' }}>
                  {chamber.phone}
                </a>
              </p>
              <p>
                <a href={chamber.emailHref} className="tap-area font-semibold hover:underline" style={{ color: 'var(--bone)' }}>
                  {chamber.email}
                </a>
              </p>
              <p>
                <a
                  href={chamber.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-area inline-flex items-center gap-1.5 font-semibold hover:underline"
                  style={{ color: 'var(--green)' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
                  </svg>
                  Follow us on Facebook
                </a>
              </p>
            </div>
          </div>
        </div>

        <div
          className="pt-8 border-t text-center text-sm flex flex-col sm:flex-row sm:justify-between items-center gap-2"
          style={{ borderColor: 'rgba(244, 241, 232, 0.1)', color: 'rgba(244, 241, 232, 0.7)' }}
        >
          <p>&copy; {new Date().getFullYear()} {chamber.name}. Proudly serving Mio &amp; Oscoda County.</p>
          <p className="text-xs">
            Website by{' '}
            <a
              href="https://www.kindlingdigital.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area transition-colors hover:underline"
              style={{ color: 'var(--green)' }}
            >
              Kindling Digital
            </a>
          </p>
        </div>

        {/* Google's required notice; it stands in for the floating reCAPTCHA badge */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ? (
          <p className="mt-4 text-xs text-center sm:text-left" style={{ color: 'rgba(244, 241, 232, 0.7)' }}>
            Protected by reCAPTCHA. The Google{' '}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline">Privacy Policy</a>{' '}
            and{' '}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline">Terms of Service</a>{' '}
            apply.
          </p>
        ) : null}
      </div>
    </footer>
  );
}
