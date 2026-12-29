import type { Metadata } from 'next';
import Image from 'next/image';
import { Button, ButtonRow, TextLink } from '@/components/Button';
import Card from '@/components/Card';
import Glow from '@/components/Glow';
import Icon, { IconDisc } from '@/components/Icon';
import { EndBand, Section, SectionHead } from '@/components/Page';
import Title from '@/components/Title';
import { chamber } from '@/lib/chamber';
import { contactHref } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Volunteer',
  description:
    'Become a Chamber volunteer in Mio, Michigan. A few flexible hours help greet visitors, support community events, and keep Oscoda County strong. Small time. Big impact.',
  alternates: { canonical: '/volunteer' },
};

const roles = [
  { icon: 'phone', title: 'Answer phones & greet visitors', body: 'Be the friendly voice of Oscoda County — help folks find their way around.' },
  { icon: 'tasks', title: 'Help with office tasks', body: 'Mailings, flyers, and simple projects — a little help goes a long way.' },
  { icon: 'people', title: 'Support events & initiatives', body: 'Play a role in the parades, fireworks, and get-togethers that connect the county.' },
] as const;

const perfectFor = ['Loves our community', 'Wants to stay connected', 'Has a few hours to give', 'Enjoys helping others'];

export default function Volunteer() {
  return (
    <>
      <section className="band-navy relative overflow-hidden">
        <Glow look="volunteer" />
        <Glow look="volunteerLow" />
        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="mb-2 font-marker text-5xl text-green md:text-6xl">We need you!</p>
              <Title as="h1" look="volunteer" color="bone">Become a Chamber volunteer</Title>
              <p className="mb-3 text-lg text-bone opacity-90">
                A few hours from you can make a big difference for our community — and the
                visitors who love it.
              </p>
              <p className="font-marker text-3xl text-green">Small time. Big impact. Right here at home.</p>
            </div>
            <div className="flex justify-center md:col-span-5">
              <div className="flyer">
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

      <Section width="page">
        <SectionHead eyebrow="What you'll do" title="Ways to pitch in" />
        <div className="grid gap-6 md:grid-cols-3">
          {roles.map((r) => (
            <Card key={r.title} look="centered">
              <IconDisc name={r.icon} look="role" color="navyOnSky" />
              <Title as="h3" look="card">{r.title}</Title>
              <p className="leading-relaxed text-ash">{r.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section width="halves" paper>
        <Card look="statement">
          <p className="mb-2 font-marker text-4xl text-green-deep">Extremely flexible schedule</p>
          <p className="text-lg text-ash">
            A few hours that work for <strong className="text-navy">you</strong>. Every hour helps make a difference.
          </p>
        </Card>
        <Card look="large">
          <Title as="h3" look="list">Perfect for anyone who…</Title>
          <ul className="space-y-3">
            {perfectFor.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg text-ash">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-soft text-green-deep">
                  <Icon name="tick" size={14} line={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <EndBand
        marker="Interested?"
        title="Be a part of what makes Oscoda County strong"
        buttons={
          <ButtonRow look="center">
            <Button look="green" href={contactHref('volunteer')}>Send us a message</Button>
            <Button look="cream" href={chamber.phoneHref}>Call {chamber.phone}</Button>
            <Button look="cream" href={chamber.facebook}>Message on Facebook</Button>
          </ButtonRow>
        }
        after={<TextLink look="onNavy" href={chamber.emailHref}>{chamber.email}</TextLink>}
      >
        Reach out any way you like — we&apos;d love to have you.
      </EndBand>
    </>
  );
}
