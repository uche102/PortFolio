export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website: string; // honeypot — must stay empty
  startedAt: number;
  turnstileToken?: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "message" | "form", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_FILL_MS = 2000;

export function validateContact(input: Partial<ContactPayload> | null | undefined): ContactErrors {
  if (!input || typeof input !== "object") {
    return { form: "Invalid request body." };
  }

  const errors: ContactErrors = {};
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (name.length < 2 || name.length > 80) {
    errors.name = "Enter your name (2–80 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    errors.email = "Enter a valid email address.";
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = "Write a message between 10 and 2,000 characters.";
  }
  if (typeof input.startedAt !== "number" || Date.now() - input.startedAt < MIN_FILL_MS) {
    errors.form = "Please take a moment before sending your message.";
  }

  return errors;
}

export function isHoneypotTriggered(input: Partial<ContactPayload>): boolean {
  return typeof input.website === "string" && input.website.trim().length > 0;
}
