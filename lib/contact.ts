// The contact form's reasons, confirmations and checks. The form and the server
// both read from here, so they always agree.

export type ReasonId = "member" | "volunteer" | "visit" | "other";

export type Reason = {
  id: ReasonId;
  label: string;
  /** What the visitor sees once their message is sent. */
  thanks: string;
  next: string;
};

// Reasons, order and tailored confirmations: Chris, 2026-12-21.
export const reasons: Reason[] = [
  {
    id: "member",
    label: "I want to be a member",
    thanks: "Thanks for your interest in joining the Chamber!",
    next: "We'll reach out soon with the next steps.",
  },
  {
    id: "volunteer",
    label: "I want to volunteer",
    thanks: "Thanks for offering to help!",
    next: "We'll be in touch soon.",
  },
  {
    id: "visit",
    label: "I'm planning a visit",
    thanks: "Thanks for reaching out!",
    next: "We'll get back to you soon to help with your trip.",
  },
  {
    id: "other",
    label: "Something else",
    thanks: "Thanks for your message!",
    next: "We'll get back to you soon.",
  },
];

export function findReason(id: string | null | undefined): Reason | undefined {
  return reasons.find((r) => r.id === id);
}

/** Opens the contact form with a reason already picked. */
export function contactHref(reason: ReasonId) {
  return `/contact?reason=${reason}#message`;
}

// In the order they appear on the form, so the first problem gets the focus.
export const contactFields = ["reason", "name", "email", "phone", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const maxLengths = { name: 100, email: 254, phone: 40, message: 5000 };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims whatever was sent and keeps only the fields we ask for. Only the message can have line breaks. */
export function readContact(input: Record<string, unknown>): ContactValues {
  const text = (key: ContactField) => {
    const value = input[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const line = (key: ContactField) => text(key).replace(/\s+/g, " ");
  return {
    reason: line("reason"),
    name: line("name"),
    email: line("email"),
    phone: line("phone"),
    message: text("message"),
  };
}

export function checkContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (!findReason(v.reason)) errors.reason = "Please pick one.";

  if (!v.name) errors.name = "Please enter your name.";
  else if (v.name.length > maxLengths.name) errors.name = "Please shorten your name.";

  if (!v.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(v.email) || v.email.length > maxLengths.email)
    errors.email = "Please check your email. It should look like name@email.com.";

  // Optional. Seven digits is a local number without the area code.
  if (v.phone && (v.phone.replace(/\D/g, "").length < 7 || v.phone.length > maxLengths.phone))
    errors.phone = "Please check your phone number, or leave it blank.";

  if (!v.message) errors.message = "Please write a message.";
  else if (v.message.length > maxLengths.message) errors.message = "Please shorten your message.";

  return errors;
}
