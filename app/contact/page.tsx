import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContactForm, ContactFormFromLink } from '@/components/ContactForm';
import { chamber } from '@/lib/chamber';

export const metadata: Metadata = {
  title: 'Contact — Chamber of Commerce for Oscoda County',
  description:
    'Get in touch with the Chamber of Commerce for Oscoda County in Mio, Michigan. Call us, email us, message us on Facebook, or stop by 201 S Morenci Ave.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[460px] h-[460px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--green) 0%, transparent 70%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 py-16 md:py-20 relative text-center flex flex-col items-center">
          <span className="script-accent mb-1">Say hello</span>
          <h1 className="text-4xl md:text-6xl" style={{ color: 'var(--navy)' }}>Get in Touch</h1>
          <div className="divider-spark mt-6" />
          <p className="mt-6 text-lg max-w-2xl" style={{ color: 'var(--ash)' }}>
            Questions about visiting, joining, or volunteering? We&apos;re a small, friendly,
            volunteer-run chamber. Give us a call, send us an email or a Facebook message, or stop by the office.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="pb-4 px-4">
        <div className="container mx-auto max-w-3xl lg:max-w-5xl grid lg:grid-cols-3 gap-6">
          {/* Call */}
          <a href={chamber.phoneHref} className="card px-4 py-7 sm:px-7 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--sky-soft)' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--sky-deep)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5h4l2 5-2.5 1.5a11 11 0 005 5L14 14l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 011-1z" />
              </svg>
            </div>
            <h2 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>Call</h2>
            <span className="text-lg font-semibold" style={{ color: 'var(--sky-ink)' }}>
              {chamber.phone}
            </span>
          </a>

          {/* Email */}
          <a href={chamber.emailHref} className="card px-4 py-7 sm:px-7 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--green-soft)' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green-deep)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 7l8.5 6 8.5-6" />
              </svg>
            </div>
            <h2 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>Email</h2>
            <span className="font-semibold" style={{ color: 'var(--green-ink)' }}>
              {chamber.email}
            </span>
          </a>

          {/* Facebook */}
          <a href={chamber.facebook} target="_blank" rel="noopener noreferrer" className="card px-4 py-7 sm:px-7 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--navy-soft)' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="var(--navy)" aria-hidden="true">
                <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
              </svg>
            </div>
            <h2 className="text-xl mb-2" style={{ color: 'var(--navy)' }}>Facebook</h2>
            <span className="font-semibold" style={{ color: 'var(--navy)' }}>
              Message us
            </span>
          </a>
        </div>
      </section>

      {/* Message form */}
      <section id="message" aria-label="Send us a message" className="pt-14 md:pt-20 px-4 scroll-mt-12">
        <div className="container mx-auto max-w-3xl">
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromLink />
          </Suspense>
        </div>
      </section>

      {/* Visit us + map */}
      <section className="section-padding">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-8 items-stretch">
          <div className="card p-8 flex flex-col justify-center">
            <span className="eyebrow mb-3">Stop by</span>
            <h2 className="text-2xl md:text-3xl mb-4" style={{ color: 'var(--navy)' }}>Visit the Chamber</h2>
            <address className="not-italic text-lg leading-relaxed mb-6" style={{ color: 'var(--ash)' }}>
              {chamber.address}<br />
              {chamber.poBox}<br />
              {chamber.cityStateZip}
            </address>
            <a href={chamber.mapsHref} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm self-start">
              Get directions
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md border" style={{ borderColor: 'var(--border)', minHeight: '320px' }}>
            <iframe
              src={chamber.mapsEmbed}
              title="Map to the Chamber of Commerce for Oscoda County"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Tagline strip */}
      <section className="band-navy py-14 text-center" style={{ backgroundColor: 'var(--navy)' }}>
        <p className="font-marker text-5xl" style={{ color: 'var(--green)' }}>{chamber.tagline}</p>
      </section>
    </>
  );
}
