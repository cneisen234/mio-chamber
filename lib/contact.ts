// The contact form's reasons, confirmations and checks: the same rules at the box and on the server.

export type ReasonId = "member" | "volunteer" | "visit" | "other";

export type Reason = {
  id: ReasonId;
  label: string;
  /** What the visitor sees once their message is sent. */
  thanks: string;
  next: string;
};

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

export type Contact = { reason: string; name: string; email: string; phone: string; message: string };

const MOST = { name: 100, email: 254, phone: 40, message: 5000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Trims whatever was sent and keeps only the fields we ask for. Only the message can have line breaks. */
export function readContact(input: Record<string, unknown>): Contact {
  const text = (key: keyof Contact) => {
    const value = input[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const line = (key: keyof Contact) => text(key).replace(/\s+/g, " ");
  return {
    reason: line("reason"),
    name: line("name"),
    email: line("email"),
    phone: line("phone"),
    message: text("message"),
  };
}

export function checkContact(v: Contact): Record<string, string> {
  const problems: Record<string, string> = {};

  if (!findReason(v.reason)) problems.reason = "Please pick one.";

  if (!v.name) problems.name = "Please enter your name.";
  else if (v.name.length > MOST.name) problems.name = "Please shorten your name.";

  if (!v.email) problems.email = "Please enter your email.";
  else if (!EMAIL.test(v.email) || v.email.length > MOST.email)
    problems.email = "Please check your email. It should look like name@email.com.";

  // Optional. Seven digits is a local number without the area code.
  if (v.phone && (v.phone.replace(/\D/g, "").length < 7 || v.phone.length > MOST.phone))
    problems.phone = "Please check your phone number, or leave it blank.";

  if (!v.message) problems.message = "Please write a message.";
  else if (v.message.length > MOST.message) problems.message = "Please shorten your message.";

  return problems;
}
