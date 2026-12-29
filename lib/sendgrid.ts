import "server-only";
import { chamber } from "@/lib/chamber";
import { SECOND } from "@/lib/dates";

type Email = { subject: string; text: string; html: string; replyTo: { email: string; name: string } };

/** Emails the chamber's inbox. Throws when it can't, so a message is never quietly lost. */
export async function sendToChamber(message: Email) {
  const key = process.env.SENDGRID_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) throw new Error("SendGrid settings are missing (see .env.example)");

  const res = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: from, name: chamber.name },
      reply_to: message.replyTo,
      subject: message.subject,
      content: [
        { type: "text/plain", value: message.text },
        { type: "text/html", value: message.html },
      ],
    }),
    signal: AbortSignal.timeout(10 * SECOND),
  });
  if (!res.ok) throw new Error(`SendGrid ${res.status}: ${await res.text()}`);
}
