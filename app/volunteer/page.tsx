import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { chamber } from '@/lib/chamber';
import { contactHref } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Volunteer — Oscoda County Chamber of Commerce',
  description:
    'Become a Chamber volunteer in Mio, Michigan. A few flexible hours help greet visitors, support community events, and keep Oscoda County strong. Small time. Big impact.',
  alternates: { canonical: '/volunteer' },
};

const roles = [
  {
    title: 'Answer phones & greet visitors',
    body: 'Be the friendly voice of Oscoda County — help folks find their way around.',
    icon: (
      <path d="M4 5h4l2 5-2.5 1.5a11 11 0 005 5L14 14l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-1z" />
    ),
  },
  {
    title: 'Help with office tasks',
    body: 'Mailings, flyers, and simple projects — a little help goes a long way.',
    icon: (
      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    ),
  },
  {
    title: 'Support events & initiatives',
    body: 'Play a role in the parades, fireworks, and get-togethers that connect the county.',
    icon: (
      <path d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-1.13a4 4 0 10-4-4 4 4 0 004 4zm6-3a3 3 0 10-2-5.24M7 8.76A3 3 0 105 6" />
    ),
  },
];

const perfectFor = [
  'Loves our community',
  'Wants to stay connected',
  'Has a few hours to give',
  'Enjoys helping others',
];

export default function Volunteer() {
  return (
    <>
      {/* Hero */}
      <section className="band-navy relative overflow-hidden" style={{ backgroundColor: 'var(--navy)' }}>
        <div
          className="absolute top-0 right-0 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--sky) 0%, transparent 70%)', transform: 'translate(-25%, 30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <p className="font-marker text-5xl md:text-6xl mb-2" style={{ color: 'var(--green)' }}>We need you!</p>
              <h1 className="text-4xl md:text-5xl mb-5" style={{ color: 'var(--bone)' }}>
                Become a Chamber volunteer
              </h1>
              <p className="text-lg mb-3" style={{ color: 'var(--bone)', opacity: 0.9 }}>
                A few hours from you can make a big difference for our community — and the
                visitors who love it.
              </p>
              <p className="font-marker text-3xl" style={{ color: 'var(--green)' }}>
                Small time. Big impact. Right here at home.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-56 md:w-64 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border-2" style={{ borderColor: 'rgba(122,179,60,0.4)' }}>
                <Image
                  src="/photos/volunteer-flyer.webp"
                  alt="We Need You — become a Chamber volunteer flyer"
                  fill
                  sizes="(min-width: 768px) 16rem, 14rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="eyebrow mb-3">What you&apos;ll do</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Ways to pitch in</h2>
            <div className="divider-spark mt-5" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((r) => (
              <div key={r.title} className="card p-7 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ backgroundColor: 'var(--sky-soft)' }}>
                  <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {r.icon}
                  </svg>
                </div>
                <h3 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>{r.title}</h3>
                <p className="leading-relaxed" style={{ color: 'var(--ash)' }}>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flexible + perfect for */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-8 items-stretch">
          <div className="card p-8 flex flex-col justify-center text-center">
            <p className="font-marker text-4xl mb-2" style={{ color: 'var(--green-deep)' }}>Extremely flexible schedule</p>
            <p className="text-lg" style={{ color: 'var(--ash)' }}>
              A few hours that work for <strong style={{ color: 'var(--navy)' }}>you</strong>. Every hour helps make a difference.
            </p>
          </div>
          <div className="card p-8">
            <h3 className="text-xl mb-4" style={{ color: 'var(--navy)' }}>Perfect for anyone who…</h3>
            <ul className="space-y-3">
              {perfectFor.map((p) => (
                <li key={p} className="flex items-center gap-3 text-lg" style={{ color: 'var(--ash)' }}>
                  <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--green-soft)' }}>
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--green-deep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="band-navy section-padding text-center" style={{ backgroundColor: 'var(--navy)' }}>
        <div className="container mx-auto max-w-2xl flex flex-col items-center">
          <p className="font-marker text-4xl mb-2" style={{ color: 'var(--green)' }}>Interested?</p>
          <h2 className="text-3xl md:text-4xl mb-3" style={{ color: 'var(--bone)' }}>
            Be a part of what makes Oscoda County strong
          </h2>
          <p className="text-lg mb-8" style={{ color: 'var(--bone)', opacity: 0.85 }}>
            Reach out any way you like — we&apos;d love to have you.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-center gap-4 items-center">
            <Link href={contactHref('volunteer')} className="btn-green text-base">Send us a message</Link>
            <a href={chamber.phoneHref} className="btn-outline btn-outline-cream text-base">Call {chamber.phone}</a>
            <a href={chamber.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline btn-outline-cream text-base">
              Message on Facebook
            </a>
          </div>
          <p className="mt-7">
            <a href={chamber.emailHref} className="tap-area font-semibold hover:underline" style={{ color: 'var(--bone)' }}>
              {chamber.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
