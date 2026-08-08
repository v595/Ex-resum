// Real syntactic validation — not a mailbox-existence/deliverability check
// (that would need an SMTP probe or a paid verification API). This catches
// malformed addresses and Gmail addresses that violate Google's own username
// rules, which is the "is this a genuine-looking email" check we can do
// without any external service.

const GENERAL_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const GMAIL_DOMAINS = ["gmail.com", "googlemail.com"];

export function validateEmail(email: string): { valid: boolean; reason?: string } {
  const trimmed = email.trim();

  if (!GENERAL_EMAIL_REGEX.test(trimmed)) {
    return { valid: false, reason: "Enter a valid email address." };
  }

  const atIndex = trimmed.lastIndexOf("@");
  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1).toLowerCase();

  if (GMAIL_DOMAINS.includes(domain)) {
    const localWithoutTag = local.split("+")[0];

    if (localWithoutTag.length < 6 || localWithoutTag.length > 30) {
      return { valid: false, reason: "Gmail addresses must be 6-30 characters before the @." };
    }
    if (!/^[a-zA-Z0-9.]+$/.test(localWithoutTag)) {
      return { valid: false, reason: "Gmail addresses can only contain letters, numbers, and dots." };
    }
    if (localWithoutTag.startsWith(".") || localWithoutTag.endsWith(".") || localWithoutTag.includes("..")) {
      return { valid: false, reason: "That doesn't look like a real Gmail address — check for stray or repeated dots." };
    }
  }

  return { valid: true };
}
