import { checkContact, findReason, readContact } from '@/lib/contact';
import { buildContactEmail } from '@/lib/contactEmail';
import { verifyRecaptcha } from '@/lib/recaptcha';
import type { Answer } from '@/lib/send';
import { sendToChamber } from '@/lib/sendgrid';

const refuse = (status: number, problems?: Record<string, string>) =>
  Response.json({ ok: false, problems } satisfies Answer, { status });

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return refuse(400);
  const { company, token, ...typed } = body as Record<string, unknown>;

  // Only a bot fills in the box people can't see: it's told it worked, and nothing is sent.
  if (typeof company === 'string' && company.trim()) return Response.json({ ok: true });

  const contact = readContact(typed);
  const problems = checkContact(contact);
  const reason = findReason(contact.reason);
  if (!reason || Object.keys(problems).length > 0) return refuse(400, problems);

  try {
    if (!(await verifyRecaptcha(typeof token === 'string' ? token : '', 'contact'))) {
      console.error('[contact] reCAPTCHA refused it, or its key is missing');
      return refuse(403);
    }
    await sendToChamber({
      ...buildContactEmail(reason, contact),
      replyTo: { email: contact.email, name: contact.name },
    });
  } catch (err) {
    console.error('[contact] The message was not sent:', err);
    return refuse(502);
  }

  return Response.json({ ok: true });
}
