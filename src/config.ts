/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────
 *  CONTACT_EMAIL — the inbox where contact-form messages are delivered.
 *
 *  HOW IT WORKS:
 *  1. Put Alok's real email address below (e.g. "you@gmail.com").
 *  2. The form then delivers every submission to that inbox via
 *     FormSubmit (free, no account or backend needed).
 *  3. The very first submission triggers ONE confirmation email from
 *     FormSubmit — click its activation link once, and every message
 *     after that arrives directly in the inbox (check spam the first
 *     time, just in case).
 *  4. Leave it empty and the form falls back to opening the visitor's
 *     own mail app with the message pre-composed.
 *
 *  PRIVACY TIP: after activation, FormSubmit emails you a random
 *  alias endpoint — you can paste that alias here instead of the raw
 *  email address so it never appears in the page source.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const CONTACT_EMAIL = "";

export const FORMSUBMIT_ENDPOINT = CONTACT_EMAIL
  ? `https://formsubmit.co/ajax/${CONTACT_EMAIL}`
  : "";
