import type { ReactNode } from 'react';
import { chamber } from '@/lib/chamber';
import { todayInMichigan } from '@/lib/dates';
import { RECAPTCHA_SITE_KEY } from '@/lib/recaptcha-client';
import { TextLink } from './Button';
import Glow from './Glow';
import Icon from './Icon';
import { Seal, Wordmark } from './Logo';
import RecaptchaNote from './RecaptchaNote';
import Year from './Year';

const links = [
  { href: '/visitors-guide', label: 'Visitors Guide' },
  { href: '/events', label: 'Upcoming Events' },
  { href: '/membership', label: 'Join the Chamber' },
  { href: '/volunteer', label: 'Volunteer' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const ColumnTitle = ({ children }: { children: ReactNode }) => <h2 className="mb-4 text-sm font-bold tracking-[0.16em] text-bone uppercase">{children}</h2>;

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-navy-deep">
      <Glow look="footer" />
      <Glow look="footerLow" />

      <div className="relative container mx-auto px-4 py-16">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <Seal look="footer" alt={chamber.name} />
              <Wordmark look="footer" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-bone opacity-72">{chamber.blurb}</p>
            <p className="mt-5 font-marker text-3xl text-green">{chamber.tagline}</p>
          </div>

          <div className="md:col-span-3">
            <ColumnTitle>Explore</ColumnTitle>
            <ul className="space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <TextLink look="footer" href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <ColumnTitle>Get in Touch</ColumnTitle>
            <div className="space-y-2.5 text-sm text-bone opacity-85">
              <p>
                {chamber.address}<br />
                {chamber.poBox} · {chamber.cityStateZip}
              </p>
              <p><TextLink look="onNavy" href={chamber.phoneHref}>{chamber.phone}</TextLink></p>
              <p><TextLink look="onNavy" href={chamber.emailHref}>{chamber.email}</TextLink></p>
              <p>
                <TextLink look="footerMarked" href={chamber.facebook}>
                  <Icon name="facebook" size={16} />
                  Follow us on Facebook
                </TextLink>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-end flex flex-col items-center gap-2 pt-8 text-center text-sm sm:flex-row sm:justify-between">
          <p>&copy; <Year drawn={todayInMichigan()} /> {chamber.name}. Proudly serving Mio &amp; Oscoda County.</p>
          <p className="text-xs">Website by <TextLink look="credit" href="https://www.kindlingdigital.org/">Kindling Digital</TextLink></p>
        </div>
        {RECAPTCHA_SITE_KEY && (
          <p className="footer-note mt-4 text-center text-xs sm:text-left"><RecaptchaNote /></p>
        )}
      </div>
    </footer>
  );
}
