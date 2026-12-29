import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Button } from '@/components/Button';
import Card from '@/components/Card';
import { ContactForm, ContactFormFromLink } from '@/components/ContactForm';
import { IconDisc } from '@/components/Icon';
import { Eyebrow, PageHead, Section } from '@/components/Page';
import Title from '@/components/Title';
import { chamber } from '@/lib/chamber';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with the Chamber of Commerce for Oscoda County in Mio, Michigan. Call us, email us, message us on Facebook, or stop by 201 S Morenci Ave.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <PageHead accent="Say hello" title="Get in Touch">
        Questions about visiting, joining, or volunteering? We&apos;re a small, friendly,
        volunteer-run chamber. Give us a call, send us an email or a Facebook message, or stop by the office.
      </PageHead>

      <section className="px-4 pb-4">
        <div className="container mx-auto grid max-w-3xl gap-6 lg:max-w-5xl lg:grid-cols-3">
          <Card look="contact" href={chamber.phoneHref}>
            <IconDisc name="phone" look="contact" color="sky" />
            <Title as="h2" look="card">Call</Title>
            <span className="text-lg font-semibold text-sky-ink">{chamber.phone}</span>
          </Card>
          <Card look="contact" href={chamber.emailHref}>
            <IconDisc name="mail" look="contact" color="green" />
            <Title as="h2" look="card">Email</Title>
            <span className="font-semibold text-green-ink">{chamber.email}</span>
          </Card>
          <Card look="contact" href={chamber.facebook}>
            <IconDisc name="facebook" look="contact" color="navy" />
            <Title as="h2" look="card">Facebook</Title>
            <span className="font-semibold text-navy">Message us</span>
          </Card>
        </div>
      </section>

      <section id="message" aria-label="Send us a message" className="scroll-mt-12 px-4 pt-14 md:pt-20">
        <div className="container mx-auto max-w-3xl">
          <Suspense fallback={<ContactForm />}>
            <ContactFormFromLink />
          </Suspense>
        </div>
      </section>

      <Section width="halves">
        <Card look="middle">
          <Eyebrow>Stop by</Eyebrow>
          <Title as="h2" look="panel">Visit the Chamber</Title>
          <address className="mb-6 text-lg leading-relaxed text-ash not-italic">
            {chamber.address}<br />
            {chamber.poBox}<br />
            {chamber.cityStateZip}
          </address>
          <div className="flex">
            <Button small href={chamber.mapsHref}>Get directions</Button>
          </div>
        </Card>
        <div className="overflow-hidden rounded-2xl border border-border shadow-md">
          <iframe
            src={chamber.mapsEmbed}
            title="Map to the Chamber of Commerce for Oscoda County"
            className="size-full min-h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Section>

      <section className="band-navy py-14 text-center">
        <p className="font-marker text-5xl text-green">{chamber.tagline}</p>
      </section>
    </>
  );
}
