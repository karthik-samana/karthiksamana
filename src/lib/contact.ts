// Shared by the contact form (browser) and the Worker (/api/contact). Keep it free of DOM and Node APIs.

export const CONTACT_LIMITS = { name: 100, email: 254, message: 5000, messageMin: 10 } as const;

export type ContactField = "name" | "email" | "message";
export type ContactInput = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// eslint-disable-next-line no-control-regex
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

export function normalizeContact(raw: Partial<Record<ContactField, unknown>>): ContactInput {
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  return {
    name: text(raw.name).replace(/\s+/g, " ").trim(),
    email: text(raw.email).trim(),
    message: text(raw.message).replace(/\r\n/g, "\n").trim(),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (!input.name) errors.name = "Enter your name.";
  else if (input.name.length > CONTACT_LIMITS.name)
    errors.name = `Keep your name under ${CONTACT_LIMITS.name} characters.`;
  else if (CONTROL_CHARS.test(input.name)) errors.name = "Remove special control characters from your name.";

  if (!input.email) errors.email = "Enter your email so I can reply.";
  else if (input.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(input.email))
    errors.email = "Enter a valid email address, like name@example.com.";

  if (!input.message) errors.message = "Write a message.";
  else if (input.message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Add a little more detail (at least ${CONTACT_LIMITS.messageMin} characters).`;
  else if (input.message.length > CONTACT_LIMITS.message)
    errors.message = `Keep it under ${CONTACT_LIMITS.message} characters.`;

  return errors;
}
