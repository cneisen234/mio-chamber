// Google reCAPTCHA v3 in the browser. It loads once for the whole site (app/layout.tsx), and lib/recaptcha.ts checks its
// token on the server.

import { SECOND } from "@/lib/dates";

/** Runs on every page once this key is set (.env.local). */
export const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export function getRecaptchaToken(action: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const recaptcha = window.grecaptcha;
    if (!recaptcha || !RECAPTCHA_SITE_KEY) return reject(new Error("reCAPTCHA is not loaded"));
    setTimeout(() => reject(new Error("reCAPTCHA took too long")), 10 * SECOND);
    recaptcha.ready(() => {
      recaptcha.execute(RECAPTCHA_SITE_KEY, { action }).then(resolve, reject);
    });
  });
}
