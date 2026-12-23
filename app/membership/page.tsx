import Link from 'next/link';
import type { Metadata } from 'next';
import { chamber, memberBenefits, memberDirectory } from '@/lib/chamber';
import { contactHref } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Membership — Join the Oscoda County Chamber of Commerce',
  description:
    'Join the Chamber of Commerce for Oscoda County. We promote member businesses to visitors and neighbors, celebrate your milestones, and keep Mio, Michigan connected and growing.',
  alternates: { canonical: '/membership' },
};

export default function Membership() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative text-center flex flex-col items-center">
          <span className="script-accent mb-1">Better together</span>
          <h1 className="text-4xl md:text-6xl" style={{ color: 'var(--navy)' }}>
            Join the Chamber
          </h1>
          <div className="divider-spark mt-6" />
          <p className="mt-6 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
            The Chamber helps promote Oscoda County&apos;s businesses and events, and we celebrate
            our members&apos; grand openings on our Facebook page.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="pb-4 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid sm:grid-cols-2 gap-6">
            {memberBenefits.map((b, i) => (
              <div key={b.title} className="card p-7 flex gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-extrabold"
                  style={{ backgroundColor: 'var(--navy)', color: 'var(--bone)', fontFamily: 'var(--font-outfit)' }}
                >
                  {i + 1}
                </div>
                <div>
                  <h2 className="text-xl mb-1.5" style={{ color: 'var(--navy)' }}>{b.title}</h2>
                  <p className="leading-relaxed" style={{ color: 'var(--ash)' }}>{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Member directory */}
      <section id="directory" className="section-padding scroll-mt-20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-4 flex flex-col items-center">
            <span className="eyebrow mb-3">In good company</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Our members &amp; supporters</h2>
            <div className="divider-spark mt-5" />
            <p className="mt-5 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
              The businesses and organizations that help make Oscoda County go.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {memberDirectory.map((group) => (
              <div key={group.category} className="card p-6">
                <h3 className="text-lg mb-4 pb-3 border-b" style={{ color: 'var(--green-ink)', borderColor: 'var(--border)' }}>
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.members.map((m) => (
                    <li key={m.name} className="flex items-start gap-2.5" style={{ color: 'var(--ash)' }}>
                      <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: 'var(--sky)' }} />
                      <span className="leading-snug">
                        {m.url ? (
                          <a
                            href={m.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="tap-area font-semibold hover:underline"
                            style={{ color: 'var(--sky-ink)' }}
                          >
                            {m.name}
                          </a>
                        ) : (
                          m.name
                        )}
                        {m.note && (
                          <span className="text-sm" style={{ color: 'var(--stone)' }}> · {m.note}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-sm mt-8 max-w-2xl mx-auto" style={{ color: 'var(--stone)' }}>
            This directory is always growing. Don&apos;t see your business, or need a listing
            updated? <a href={chamber.phoneHref} className="font-semibold hover:underline" style={{ color: 'var(--navy)' }}>Give us a call</a> or <a href={chamber.emailHref} className="font-semibold hover:underline" style={{ color: 'var(--navy)' }}>email {chamber.email}</a> and we&apos;ll get you added.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding" style={{ backgroundColor: 'var(--paper)' }}>
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 flex flex-col items-center">
            <span className="eyebrow mb-3">It&apos;s simple</span>
            <h2 className="text-3xl md:text-4xl" style={{ color: 'var(--navy)' }}>Becoming a member</h2>
            <div className="divider-spark mt-5" />
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: 'Reach out', body: 'Call us, email us, or message us on Facebook and tell us about your business.' },
              { step: 'Get set up', body: "We'll walk you through membership and add you to the chamber family." },
              { step: 'Get promoted', body: 'We start sending visitors and neighbors your way.' },
            ].map((s, i) => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl font-extrabold" style={{ backgroundColor: 'var(--green-soft)', color: 'var(--green-deep)', fontFamily: 'var(--font-outfit)' }}>
                  {i + 1}
                </div>
                <h3 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>{s.step}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ash)' }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="section-padding">
        <div className="container mx-auto max-w-2xl text-center flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: 'var(--navy)' }}>Ready to join?</h2>
          <p className="text-lg mb-8" style={{ color: 'var(--ash)' }}>
            Membership is handled personally. Get in
            touch and we&apos;ll take it from there.
          </p>
          <div className="card px-4 py-8 sm:px-8 w-full flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <Link href={contactHref('member')} className="btn-primary text-base">Send us a message</Link>
              <a href={chamber.phoneHref} className="btn-outline text-base">Call {chamber.phone}</a>
            </div>
            <a
              href={chamber.emailHref}
              className="tap-area inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
              style={{ color: 'var(--green-ink)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </svg>
              {chamber.email}
            </a>
            <a
              href={chamber.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-area inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
              style={{ color: 'var(--green-ink)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
              </svg>
              Message us on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
