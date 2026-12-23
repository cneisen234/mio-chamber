// Receives the contact form (components/ContactForm.tsx): drop bots, check the
// fields, check reCAPTCHA, then email the chamber. Anything that goes wrong
// answers "not sent", and the form tells the visitor to call or email instead.

import { checkContact, findReason, readContact } from '@/lib/contact';
import { buildContactEmail } from '@/lib/contactEmail';
import { verifyRecaptcha } from '@/lib/recaptcha';
import { sendToChamber } from '@/lib/sendgrid';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object') throw new Error('not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Hidden field people never see. Bots that fill it in are told it worked.
  if (typeof body.company === 'string' && body.company.trim()) {
    return Response.json({ ok: true });
  }

  const values = readContact(body);
  const errors = checkContact(values);
  const reason = findReason(values.reason);
  if (!reason || Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  try {
    const token = typeof body.token === 'string' ? body.token : '';
    if (!(await verifyRecaptcha(token, 'contact'))) {
      console.error('Contact form: reCAPTCHA said no, or its key is missing');
      return Response.json({ ok: false }, { status: 403 });
    }
    await sendToChamber({
      ...buildContactEmail(reason, values),
      replyTo: { email: values.email, name: values.name },
    });
  } catch (err) {
    console.error('Contact form: message not sent.', err);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
