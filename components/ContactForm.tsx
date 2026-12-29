'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { chamber } from '@/lib/chamber';
import { checkContact, type Contact, findReason, type Reason, reasons } from '@/lib/contact';
import { sendForm } from '@/lib/send';
import { TextLink } from './Button';
import { BotBox, ChoiceBox, Form, FormFoot, LongBox, Sent, TextBox, useForm } from './form';
import { useKept } from './use-kept';

const START: Contact = { reason: '', name: '', email: '', phone: '', message: '' };

/** Reads ?reason= from the link, so Join and Volunteer open with theirs picked. */
export function ContactFormFromLink() {
  return <ContactForm startWith={findReason(useSearchParams().get('reason'))} />;
}

export function ContactForm({ startWith }: { startWith?: Reason }) {
  const start = { ...START, reason: startWith?.id ?? '' };
  const [contact, change] = useKept('contact', start);
  const [company, setCompany] = useState('');
  const [sent, setSent] = useState<Reason>();
  const [again, setAgain] = useState(false);

  // What was typed before is still there; the link's reason counts over the one picked then
  useEffect(() => {
    if (startWith) change({ reason: startWith.id });
  }, [startWith, change]);

  const form = useForm(checkContact(contact), async () => {
    const answer = await sendForm('/api/contact', 'contact', { ...contact, company });
    if (answer.ok) {
      setSent(findReason(contact.reason));
      change(start);
    }
    return answer;
  });

  if (sent) {
    return (
      <Sent
        title={sent.thanks}
        again="Send another message"
        onAgain={() => {
          setAgain(true);
          setSent(undefined);
        }}
      >
        {sent.next}
      </Sent>
    );
  }

  return (
    <Form form={form} title="Send us a message" focused={again}>
      <div className="mb-6">
        <ChoiceBox label="What is this about?" name="reason" options={reasons} value={contact.reason} onChange={(reason) => change({ reason })} />
      </div>
      <div className="mb-6 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <TextBox label="Name" name="name" required autoComplete="name" value={contact.name} onChange={(name) => change({ name })} />
        </div>
        <TextBox label="Email" name="email" kind="email" required value={contact.email} onChange={(email) => change({ email })} />
        <TextBox label="Phone" name="phone" kind="phone" value={contact.phone} onChange={(phone) => change({ phone })} />
        <div className="sm:col-span-2">
          <LongBox label="Message" name="message" required rows={5} value={contact.message} onChange={(message) => change({ message })} />
        </div>
      </div>
      <BotBox value={company} onChange={setCompany} />
      <FormFoot
        form={form}
        failed={
          <>
            Sorry, your message didn&apos;t send. Please try again, call us at{' '}
            <TextLink look="whole" href={chamber.phoneHref}>{chamber.phone}</TextLink>, or email{' '}
            <TextLink look="breaks" href={chamber.emailHref}>{chamber.email}</TextLink>.
          </>
        }
      >
        Send message
      </FormFoot>
    </Form>
  );
}
