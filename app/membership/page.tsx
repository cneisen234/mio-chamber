import type { Metadata } from 'next';
import { Button, ButtonRow, TextLink } from '@/components/Button';
import Card from '@/components/Card';
import Icon from '@/components/Icon';
import { PageHead, Section, SectionHead } from '@/components/Page';
import Title from '@/components/Title';
import { chamber, memberBenefits, memberDirectory } from '@/lib/chamber';
import { contactHref } from '@/lib/contact';

export const metadata: Metadata = {
  title: 'Membership',
  description:
    'Join the Chamber of Commerce for Oscoda County. We promote member businesses to visitors and neighbors, celebrate your milestones, and keep Mio, Michigan connected and growing.',
  alternates: { canonical: '/membership' },
};

const steps = [
  { step: 'Reach out', body: 'Call us, email us, or message us on Facebook and tell us about your business.' },
  { step: 'Get set up', body: "We'll walk you through membership and add you to the chamber family." },
  { step: 'Get promoted', body: 'We start sending visitors and neighbors your way.' },
];

export default function Membership() {
  return (
    <>
      <PageHead accent="Better together" title="Join the Chamber">
        The Chamber helps promote Oscoda County&apos;s businesses and events, and we celebrate
        our members&apos; grand openings on our Facebook page.
      </PageHead>

      <section className="px-4 pb-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2">
            {memberBenefits.map((b, i) => (
              <Card key={b.title} look="numbered">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy font-heading font-extrabold text-bone">{i + 1}</div>
                <div>
                  <Title as="h2" look="numbered">{b.title}</Title>
                  <p className="leading-relaxed text-ash">{b.body}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section width="wide" id="directory">
        <SectionHead eyebrow="In good company" title="Our members & supporters">
          The businesses and organizations that help make Oscoda County go.
        </SectionHead>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {memberDirectory.map((group) => (
            <Card key={group.category} look="small">
              <Title as="h3" look="ruledSmall" color="greenInk">{group.category}</Title>
              <ul className="space-y-2.5">
                {group.members.map((m) => (
                  <li key={m.name} className="flex items-start gap-2.5 text-ash">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sky" />
                    <span className="leading-snug">
                      {m.url ? <TextLink look="member" href={m.url}>{m.name}</TextLink> : m.name}
                      {m.note && <span className="text-sm text-stone"> · {m.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-stone">
          This directory is always growing. Don&apos;t see your business, or need a listing
          updated? <TextLink look="inText" href={chamber.phoneHref}>Give us a call</TextLink> or <TextLink look="inText" href={chamber.emailHref}>email {chamber.email}</TextLink> and we&apos;ll get you added.
        </p>
      </Section>

      <Section width="text" paper>
        <SectionHead eyebrow="It's simple" title="Becoming a member" />
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.step} className="text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-green-soft font-heading text-2xl font-extrabold text-green-deep">{i + 1}</div>
              <Title as="h3" look="card">{s.step}</Title>
              <p className="text-sm leading-relaxed text-ash">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section width="narrow">
        <Title as="h2" look="bandWithText">Ready to join?</Title>
        <p className="mb-8 text-lg text-ash">
          Membership is handled personally. Get in
          touch and we&apos;ll take it from there.
        </p>
        <Card look="join">
          <ButtonRow look="center">
            <Button href={contactHref('member')}>Send us a message</Button>
            <Button look="outline" href={chamber.phoneHref}>Call {chamber.phone}</Button>
          </ButtonRow>
          <TextLink look="marked" href={chamber.emailHref}>
            <Icon name="mail" size={16} />
            {chamber.email}
          </TextLink>
          <TextLink look="marked" href={chamber.facebook}>
            <Icon name="facebook" size={16} />
            Message us on Facebook
          </TextLink>
        </Card>
      </Section>
    </>
  );
}
