import "server-only";
import { SECOND } from "@/lib/dates";

/** Google scores from 0 (a robot) to 1. */
const LIKELY_A_PERSON = 0.5;

/** Google reCAPTCHA v3 on the server: a real token, for this action, from someone who scores like a person. */
export async function verifyRecaptcha(token: string, action: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret || !token) return false;

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(10 * SECOND),
  });
  const data = (await res.json()) as { success: boolean; score?: number; action?: string };
  const minScore = Number(process.env.RECAPTCHA_MIN_SCORE || LIKELY_A_PERSON);
  return data.success && data.action === action && (data.score ?? 0) >= minScore;
}
