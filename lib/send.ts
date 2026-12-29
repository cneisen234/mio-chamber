// How a form is sent: with Google's robot check, and always with an answer to show.

import { SECOND } from "@/lib/dates";
import { getRecaptchaToken } from "@/lib/recaptcha-client";

export type Problems = Partial<Record<string, string>>;
/** `problems`: what's wrong, by box. Without any, it couldn't be sent. */
export type Answer = { ok: true } | { ok: false; problems?: Problems };

/** Longer than the server's own limits together, so its answer always comes first. */
const LONGEST_WAIT = 30 * SECOND;

export async function sendForm(to: string, action: string, body: object): Promise<Answer> {
  try {
    const token = await getRecaptchaToken(action);
    const res = await fetch(to, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, token }),
      signal: AbortSignal.timeout(LONGEST_WAIT),
    });
    return await res.json();
  } catch (err) {
    console.error("[send] It wasn't sent:", err);
    return { ok: false };
  }
}
