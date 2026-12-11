export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the form (instant feedback) and the API route (server check). */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Enter your name (at least 2 characters).";
  else if (name.length > 80) errors.name = "Keep your name under 80 characters.";

  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address, like name@example.com.";
  else if (email.length > 120) errors.email = "That email address is too long.";

  if (message.length < 10) errors.message = "Write at least 10 characters so I know how to help.";
  else if (message.length > 2000) errors.message = "Keep your message under 2000 characters.";

  return errors;
}
